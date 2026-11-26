import { BaseBrush, Point, type Canvas } from 'fabric';
import { CURSOR_MAP } from '../core/cursor.config.js';

/**
 * Complete PanZoomBrush ported and upgraded from the original library for Fabric 7.
 * Features:
 * - Single-finger / mouse panning with global window listener fallback (panning doesn't break if pointer leaves canvas)
 * - Touch screen pinch-to-zoom gesture support (`touch:gesture`)
 * - Symmetrical 2-finger trackpad & mouse wheel zoom with exponential easing and viewport bounds clamping
 * - Preserves & restores original selectable state of canvas objects
 * - Native grabbing / grab cursor feedback
 */
export class PanZoomBrush extends BaseBrush {
  public declare canvas: Canvas;
  private isDragging = false;
  private lastPosX = 0;
  private lastPosY = 0;
  private originalSelectableState: boolean[] = [];
  public minZoom: number;
  public maxZoom: number;
  public finite = false;
  private isTwoFingerPinching = false;
  private touchStartDistance = 0;
  private touchStartZoom = 1;
  private touchMidX = 0;
  private touchMidY = 0;

  constructor(canvas: Canvas, minZoom = 0.1, maxZoom = 5.0, finite = false) {
    super(canvas);
    this.minZoom = minZoom;
    this.maxZoom = maxZoom;
    this.finite = finite;
    this.initPanZoom();
  }

  public _render(): void { }

  private initPanZoom(): void {
    this.originalSelectableState = [];
    this.canvas.getObjects().forEach((obj) => {
      this.originalSelectableState.push(obj.selectable);
      obj.set({ selectable: false });
    });

    this.canvas.defaultCursor = CURSOR_MAP.grab;
    this.canvas.hoverCursor = CURSOR_MAP.grab;
    this.canvas.freeDrawingCursor = CURSOR_MAP.grab;
    this.canvas.renderAll();

    this.attachListeners();
  }

  private attachListeners(): void {
    this.canvas.on('mouse:wheel', this.onMouseWheel);

    const upperEl = (this.canvas as any).upperCanvasEl as HTMLElement;
    if (upperEl) {
      upperEl.addEventListener('touchstart', this.onCanvasTouchStart, { passive: false });
      upperEl.addEventListener('touchmove', this.onCanvasTouchMove, { passive: false });
      upperEl.addEventListener('touchend', this.onCanvasTouchEnd, { passive: false });
      upperEl.addEventListener('touchcancel', this.onCanvasTouchEnd, { passive: false });
    }

    window.addEventListener('mousemove', this.onWindowMouseMove, { passive: false });
    window.addEventListener('mouseup', this.onWindowMouseUp);
    window.addEventListener('touchmove', this.onWindowTouchMove, { passive: false });
    window.addEventListener('touchend', this.onWindowMouseUp);
    window.addEventListener('touchcancel', this.onWindowMouseUp);
  }

  public detachListeners(): void {
    this.canvas.getObjects().forEach((obj, index) => {
      obj.set({ selectable: this.originalSelectableState[index] ?? true });
    });

    this.canvas.off('mouse:wheel', this.onMouseWheel);

    const upperEl = (this.canvas as any).upperCanvasEl as HTMLElement;
    if (upperEl) {
      upperEl.removeEventListener('touchstart', this.onCanvasTouchStart);
      upperEl.removeEventListener('touchmove', this.onCanvasTouchMove);
      upperEl.removeEventListener('touchend', this.onCanvasTouchEnd);
      upperEl.removeEventListener('touchcancel', this.onCanvasTouchEnd);
    }

    window.removeEventListener('mousemove', this.onWindowMouseMove);
    window.removeEventListener('mouseup', this.onWindowMouseUp);
    window.removeEventListener('touchmove', this.onWindowTouchMove);
    window.removeEventListener('touchend', this.onWindowMouseUp);
    window.removeEventListener('touchcancel', this.onWindowMouseUp);

    this.canvas.defaultCursor = 'default';
    this.canvas.hoverCursor = 'move';
    this.canvas.renderAll();
  }

  // --- 2-Finger Touch Pinch-To-Zoom & Pan on Canvas ---
  private onCanvasTouchStart = (e: TouchEvent): void => {
    if (e.touches.length >= 2) {
      this.isTwoFingerPinching = true;
      this.isDragging = false;
      e.preventDefault();

      const t1 = e.touches[0];
      const t2 = e.touches[1];
      this.touchMidX = (t1.clientX + t2.clientX) / 2;
      this.touchMidY = (t1.clientY + t2.clientY) / 2;
      this.touchStartDistance = Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY);
      this.touchStartZoom = this.canvas.getZoom();
    }
  };

  private onCanvasTouchMove = (e: TouchEvent): void => {
    if (this.isTwoFingerPinching && e.touches.length >= 2) {
      e.preventDefault();
      const t1 = e.touches[0];
      const t2 = e.touches[1];

      const midX = (t1.clientX + t2.clientX) / 2;
      const midY = (t1.clientY + t2.clientY) / 2;
      const currentDistance = Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY);

      const dx = midX - this.touchMidX;
      const dy = midY - this.touchMidY;

      if (this.touchStartDistance > 0) {
        const scale = currentDistance / this.touchStartDistance;
        let newZoom = this.touchStartZoom * scale;
        const effectiveMinZoom = this.finite ? Math.max(1.0, this.minZoom) : this.minZoom;
        newZoom = Math.min(this.maxZoom, Math.max(effectiveMinZoom, newZoom));

        const rect = (this.canvas as any).upperCanvasEl.getBoundingClientRect();
        const centerPoint = new Point(midX - rect.left, midY - rect.top);
        this.canvas.zoomToPoint(centerPoint, newZoom);
        if (this.finite) {
          this.clampViewportBounds();
        }
      }

      const vpt = this.canvas.viewportTransform;
      if (vpt) {
        vpt[4] += dx;
        vpt[5] += dy;
        if (this.finite) {
          this.clampViewportBounds();
        }
        this.canvas.requestRenderAll();
      }

      this.touchMidX = midX;
      this.touchMidY = midY;
      this.canvas.fire('zoom:change' as any, { zoom: this.canvas.getZoom() });
    }
  };

  private onCanvasTouchEnd = (e: TouchEvent): void => {
    if (e.touches.length < 2 && this.isTwoFingerPinching) {
      this.isTwoFingerPinching = false;
      this.touchStartDistance = 0;
    }
  };

  private getClientCoords(e: any): { x: number; y: number } | null {
    if (e.touches && e.touches.length > 0) {
      return { x: e.touches[0].clientX, y: e.touches[0].clientY };
    }
    if (e.changedTouches && e.changedTouches.length > 0) {
      return { x: e.changedTouches[0].clientX, y: e.changedTouches[0].clientY };
    }
    if (typeof e.clientX === 'number' && typeof e.clientY === 'number') {
      return { x: e.clientX, y: e.clientY };
    }
    return null;
  }

  /**
   * Clamps the viewport transform so the user cannot pan outside the original canvas boundaries.
   * At zoom >= 1, min pan is (canvasWidth - canvasWidth * zoom) and max pan is 0.
   */
  public clampViewportBounds(): void {
    if (!this.finite) return;

    const vpt = this.canvas.viewportTransform;
    if (!vpt) return;

    const zoom = this.canvas.getZoom();
    const width = this.canvas.getWidth() || 800;
    const height = this.canvas.getHeight() || 600;

    const minX = width - width * zoom;
    const minY = height - height * zoom;

    // When zoom >= 1, viewport panning is bounded between [minX, 0] and [minY, 0]
    // When zoom < 1 (zoomed out), keep centered / clamped to positive offset
    if (zoom >= 1) {
      vpt[4] = Math.min(0, Math.max(minX, vpt[4]));
      vpt[5] = Math.min(0, Math.max(minY, vpt[5]));
    } else {
      vpt[4] = Math.max(0, Math.min(minX, vpt[4]));
      vpt[5] = Math.max(0, Math.min(minY, vpt[5]));
    }
  }

  private handleDragMove(clientX: number, clientY: number): void {
    if (!this.isDragging) return;

    const dx = clientX - this.lastPosX;
    const dy = clientY - this.lastPosY;

    const vpt = this.canvas.viewportTransform;
    if (vpt) {
      vpt[4] += dx;
      vpt[5] += dy;
      if (this.finite) {
        this.clampViewportBounds();
      }
      this.canvas.requestRenderAll();
    }

    this.lastPosX = clientX;
    this.lastPosY = clientY;
  }

  // --- BaseBrush lifecycle handlers ---

  public onMouseDown(_pointer: Point, ev?: any): void {
    const coords = this.getClientCoords(ev?.e || ev);
    if (!coords) return;

    this.isDragging = true;
    this.lastPosX = coords.x;
    this.lastPosY = coords.y;
    this.canvas.selection = false;
    this.canvas.defaultCursor = CURSOR_MAP.grabbing;
    this.canvas.freeDrawingCursor = CURSOR_MAP.grabbing;
    this.canvas.renderAll();
  }

  public onMouseMove(_pointer: Point, ev?: any): void {
    if (this.isDragging) {
      const coords = this.getClientCoords(ev?.e || ev);
      if (coords) {
        this.handleDragMove(coords.x, coords.y);
      }
    } else {
      this.canvas.defaultCursor = CURSOR_MAP.grab;
      this.canvas.freeDrawingCursor = CURSOR_MAP.grab;
    }
  }

  public onMouseUp(): boolean {
    if (this.isDragging) {
      this.isDragging = false;
      this.canvas.selection = false;
      this.canvas.defaultCursor = CURSOR_MAP.grab;
      this.canvas.freeDrawingCursor = CURSOR_MAP.grab;
      this.canvas.renderAll();
    }
    return false;
  }

  // --- Global Window Drag Fallbacks ---

  private onWindowMouseMove = (e: MouseEvent): void => {
    if (this.isDragging) {
      this.handleDragMove(e.clientX, e.clientY);
    }
  };

  private onWindowTouchMove = (e: TouchEvent): void => {
    if (this.isDragging && e.touches.length === 1) {
      e.preventDefault();
      this.handleDragMove(e.touches[0].clientX, e.touches[0].clientY);
    }
  };

  private onWindowMouseUp = (): void => {
    if (this.isDragging) {
      this.isDragging = false;
      this.canvas.selection = false;
      this.canvas.defaultCursor = CURSOR_MAP.grab;
      this.canvas.freeDrawingCursor = CURSOR_MAP.grab;
      this.canvas.renderAll();
    }
  };

  // --- Wheel & Trackpad Zoom ---

  private onMouseWheel = (event: any): void => {
    const evt = event.e as WheelEvent;

    let delta = -evt.deltaY;
    if (evt.deltaMode === 1) {
      delta *= 18; // Firefox DOM_DELTA_LINE
    } else if (evt.deltaMode === 2) {
      delta *= 40; // DOM_DELTA_PAGE
    }

    const zoomFactor = Math.pow(1.003, delta);
    let newZoom = this.canvas.getZoom() * zoomFactor;

    // In finite mode, cannot zoom out past 1.0 (original dimensions)
    const effectiveMinZoom = this.finite ? Math.max(1.0, this.minZoom) : this.minZoom;

    if (newZoom > this.maxZoom) newZoom = this.maxZoom;
    if (newZoom < effectiveMinZoom) newZoom = effectiveMinZoom;

    const point = new Point(evt.offsetX, evt.offsetY);
    this.canvas.zoomToPoint(point, newZoom);
    if (this.finite) {
      this.clampViewportBounds();
    }
    this.canvas.fire('zoom:change' as any, { zoom: newZoom });

    evt.preventDefault();
    evt.stopPropagation();
  };

  public resetZoom(): void {
    this.canvas.setViewportTransform([1, 0, 0, 1, 0, 0]);
    this.canvas.renderAll();
    this.canvas.fire('zoom:change' as any, { zoom: 1 });
  }

  public zoomTo(scale: number): void {
    const effectiveMinZoom = this.finite ? Math.max(1.0, this.minZoom) : this.minZoom;
    const targetZoom = Math.max(effectiveMinZoom, Math.min(this.maxZoom, scale));
    const center = new Point(
      (this.canvas.getWidth() || 800) / 2,
      (this.canvas.getHeight() || 600) / 2
    );
    this.canvas.zoomToPoint(center, targetZoom);
    if (this.finite) {
      this.clampViewportBounds();
    }
    this.canvas.fire('zoom:change' as any, { zoom: targetZoom });
  }
}

export default PanZoomBrush;
