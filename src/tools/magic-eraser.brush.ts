import { BaseBrush, type Canvas, type Point, type FabricObject } from 'fabric';

interface TrailPoint {
  x: number;
  y: number;
  time: number;
}

interface PendingObjectState {
  object: FabricObject;
  originalOpacity: number;
}

/**
 * MagicEraserBrush:
 * Accurately accounts for canvas.getZoom() and canvas.viewportTransform (panning and scaling).
 *
 * 1. Trail Rendering:
 *    - Transforms scene points (pointer.x, pointer.y) into screen viewport coordinates:
 *      screenX = p.x * zoom + vt[4], screenY = p.y * zoom + vt[5]
 *      matching PerfectFreehandBrush's preview pipeline.
 *    - The snake trail appears directly under the user's cursor at any zoom level or pan offset.
 *
 * 2. Hit-Testing:
 *    - Uses Fabric's target search in scene coordinates with hitRadius adjusted for zoom level:
 *      effectiveHitRadius = hitRadius / zoom, ensuring predictable eraser hit tolerance whether
 *      zoomed in at 500% or zoomed out at 20%.
 *
 * 3. Ghost Gray-Out & Clean Undo:
 *    - Objects marked for deletion are visually grayed out on the canvas.
 *    - On onMouseUp, original opacity is restored immediately before removal so HistoryCanvas
 *      captures the pristine original state upon undo.
 */
export class MagicEraserBrush extends BaseBrush {
  public declare canvas: Canvas;
  private isErasing = false;

  // Track objects marked for deletion along with their original opacity
  private pendingDeletions = new Map<FabricObject, PendingObjectState>();

  // Snake trail parameters
  private trail: TrailPoint[] = [];
  private animId: number | null = null;
  private readonly trailDuration = 240; // ms trail persistence
  private readonly maxTrailPoints = 35;

  // Gray-blue snake trail colors
  private readonly trailStroke = 'rgba(71, 85, 105, 0.85)'; // Slate 600
  private readonly trailGlow = 'rgba(148, 163, 184, 0.35)'; // Slate 400 glow
  private readonly grayOutOpacity = 0.22; // Distinct gray-out ghost effect

  constructor(canvas: Canvas) {
    super(canvas);
    this.tick = this.tick.bind(this);
  }

  public _render(): void {
    // Rendered on contextTop via requestAnimationFrame in tick()
  }

  public onMouseDown(pointer: Point): void {
    this.isErasing = true;
    this.pendingDeletions.clear();

    const now = performance.now();
    this.trail = [{ x: pointer.x, y: pointer.y, time: now }];
    this.startAnimation();

    this.checkHitAtPointer(pointer);
  }

  public onMouseMove(pointer: Point): void {
    if (!this.isErasing) return;

    const now = performance.now();
    this.trail.push({ x: pointer.x, y: pointer.y, time: now });
    if (this.trail.length > this.maxTrailPoints) {
      this.trail.shift();
    }
    this.startAnimation();

    this.checkHitAtPointer(pointer);
  }

  public onMouseUp(): boolean {
    if (!this.isErasing) return false;
    this.isErasing = false;

    // Remove all marked objects atomically while preserving clean history
    if (this.pendingDeletions.size > 0) {
      const historyCanvas = this.canvas as any;
      const wasProcessing = historyCanvas.historyProcessing;
      historyCanvas.historyProcessing = true; // Prevent premature history snapshots

      this.pendingDeletions.forEach(({ object, originalOpacity }) => {
        // Restore original opacity before removal so HistoryCanvas serializes original state!
        object.set('opacity', originalOpacity);
        this.canvas.remove(object);
      });

      this.pendingDeletions.clear();
      historyCanvas.historyProcessing = wasProcessing;

      this.canvas.requestRenderAll();
      historyCanvas.saveHistory?.();
    }

    return false;
  }

  private startAnimation(): void {
    if (!this.animId) {
      this.animId = requestAnimationFrame(this.tick);
    }
  }

  private tick(): void {
    const now = performance.now();
    const ctx = (this.canvas as any).contextTop as CanvasRenderingContext2D;

    if (!ctx) {
      this.animId = null;
      return;
    }

    // Filter points within lifetime
    this.trail = this.trail.filter((pt) => now - pt.time < this.trailDuration);

    this.canvas.clearContext(ctx);

    // Draw Smooth Gray-Blue Snake Trail
    if (this.trail.length > 1) {
      const zoom = this.canvas.getZoom() || 1;
      const vt = this.canvas.viewportTransform || [1, 0, 0, 1, 0, 0];

      // Convert scene coordinates to screen/viewport coordinates (same transform as PerfectFreehandBrush)
      const screenPoints = this.trail.map((p) => ({
        x: p.x * zoom + vt[4],
        y: p.y * zoom + vt[5],
        time: p.time,
      }));

      const baseWidth = Math.max(10, (this.width || 8) * 1.4);
      const count = screenPoints.length;

      for (let i = 1; i < count; i++) {
        const p1 = screenPoints[i - 1];
        const p2 = screenPoints[i];
        const age = now - p2.time;
        const progress = i / count; // 0 at tail, 1 at cursor head
        const lifeRatio = Math.max(0, 1 - age / this.trailDuration);

        if (lifeRatio <= 0) continue;

        const currentThickness = Math.max(2, baseWidth * progress * lifeRatio);

        ctx.save();
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';

        // Outer soft gray-blue glow
        ctx.lineWidth = currentThickness + 4;
        ctx.strokeStyle = this.trailGlow;
        ctx.globalAlpha = lifeRatio * 0.6;
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.stroke();

        // Main core ribbon
        ctx.lineWidth = currentThickness;
        ctx.strokeStyle = this.trailStroke;
        ctx.globalAlpha = Math.min(1, lifeRatio * progress * 1.1);
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.stroke();

        ctx.restore();
      }

      // Rounded tip indicator at cursor head
      const head = screenPoints[count - 1];
      ctx.save();
      ctx.beginPath();
      ctx.arc(head.x, head.y, Math.max(3.5, baseWidth * 0.4), 0, Math.PI * 2);
      ctx.fillStyle = '#FFFFFF';
      ctx.shadowColor = 'rgba(15, 23, 42, 0.4)';
      ctx.shadowBlur = 4;
      ctx.fill();

      ctx.lineWidth = 1.5;
      ctx.strokeStyle = this.trailStroke;
      ctx.stroke();
      ctx.restore();
    }

    // Keep animating while erasing or while trail points remain
    if (this.isErasing || this.trail.length > 0) {
      this.animId = requestAnimationFrame(this.tick);
    } else {
      this.canvas.clearContext(ctx);
      this.animId = null;
    }
  }

  /**
   * Finds target object under pointer taking zoom scaling and viewportTransform into account
   */
  private checkHitAtPointer(pointer: Point): void {
    if (!this.canvas) return;

    const zoom = this.canvas.getZoom() || 1;
    // Generous hit radius in screen pixels converted to scene coordinates
    const screenRadius = Math.max(16, (this.width || 8) * 1.2);
    const hitRadius = screenRadius / zoom;

    const targets = this.canvas.getObjects().slice().reverse();

    for (const obj of targets) {
      if ((obj as any).erasable === false) continue;
      if (this.pendingDeletions.has(obj)) continue;

      let hit = false;
      // 1. Direct containsPoint check
      if (typeof (obj as any).containsPoint === 'function') {
        hit = (obj as any).containsPoint(pointer);
      }

      // 2. Bounding box tolerance check
      if (!hit && typeof obj.getBoundingRect === 'function') {
        // getBoundingRect(false) gets the un-viewport-transformed scene bounds
        const bbox = typeof (obj as any).getBoundingRect === 'function'
          ? (obj as any).getBoundingRect(false)
          : obj.getBoundingRect();

        const expandedBox = {
          left: bbox.left - hitRadius,
          top: bbox.top - hitRadius,
          width: bbox.width + hitRadius * 2,
          height: bbox.height + hitRadius * 2,
        };

        if (
          pointer.x >= expandedBox.left &&
          pointer.x <= expandedBox.left + expandedBox.width &&
          pointer.y >= expandedBox.top &&
          pointer.y <= expandedBox.top + expandedBox.height
        ) {
          hit = true;
        }
      }

      if (hit) {
        // Discard active selection on this object if needed
        if (this.canvas.getActiveObject() === obj) {
          this.canvas.discardActiveObject();
        }

        // Store original opacity and apply the grayed-out ghost opacity
        const originalOpacity = obj.opacity ?? 1;
        this.pendingDeletions.set(obj, { object: obj, originalOpacity });

        // Visually gray-out the object
        obj.set('opacity', this.grayOutOpacity);
        this.canvas.requestRenderAll();
        break; // Mark one top-most object per pointer step
      }
    }
  }
}
