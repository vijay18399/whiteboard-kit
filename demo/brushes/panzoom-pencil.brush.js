/**
 * PanZoomPencilBrush
 * Custom brush for image annotator:
 * - 1 finger touch or mouse drag: Smooth vector ink drawing (WhatsApp-style)
 * - 2 finger pinch & drag or mouse wheel: Smoothly pans and zooms the canvas without switching tools!
 * - When in finite mode, automatically clamps viewport within image bounds.
 */
export class PanZoomPencilBrush extends window.fabric.BaseBrush {
  constructor(canvas, minZoom = 1.0, maxZoom = 5.0, finite = true, getImageBounds = null) {
    super(canvas);
    this.minZoom = minZoom;
    this.maxZoom = maxZoom;
    this.finite = finite;
    this.getImageBounds = getImageBounds;

    this.points = [];
    this.isTwoFingerGesture = false;
    this.isOuterPanning = false;
    this.lastTouchMidX = 0;
    this.lastTouchMidY = 0;
    this.initialTouchDistance = 0;
    this.initialZoom = 1;

    this.onWheel = this.onWheel.bind(this);
    this.onTouchStart = this.onTouchStart.bind(this);
    this.onTouchMove = this.onTouchMove.bind(this);
    this.onTouchEnd = this.onTouchEnd.bind(this);

    this.attachListeners();
  }

  isInsidePhoto(pointer) {
    if (!this.getImageBounds) return true;
    const b = typeof this.getImageBounds === 'function' ? this.getImageBounds() : this.getImageBounds;
    if (!b) return true;
    return pointer.x >= b.left && pointer.x <= (b.left + b.width) &&
           pointer.y >= b.top && pointer.y <= (b.top + b.height);
  }

  _render() {}

  attachListeners() {
    this.canvas.on('mouse:wheel', this.onWheel);

    const upperEl = this.canvas.upperCanvasEl;
    if (upperEl) {
      upperEl.addEventListener('touchstart', this.onTouchStart, { passive: false });
      upperEl.addEventListener('touchmove', this.onTouchMove, { passive: false });
      upperEl.addEventListener('touchend', this.onTouchEnd, { passive: false });
      upperEl.addEventListener('touchcancel', this.onTouchEnd, { passive: false });
    }
  }

  detachListeners() {
    this.canvas.off('mouse:wheel', this.onWheel);

    const upperEl = this.canvas.upperCanvasEl;
    if (upperEl) {
      upperEl.removeEventListener('touchstart', this.onTouchStart);
      upperEl.removeEventListener('touchmove', this.onTouchMove);
      upperEl.removeEventListener('touchend', this.onTouchEnd);
      upperEl.removeEventListener('touchcancel', this.onTouchEnd);
    }
  }

  onWheel(event) {
    const evt = event.e;
    if (!evt) return;

    if (evt.ctrlKey || Math.abs(evt.deltaY) > 0) {
      const zoomFactor = Math.pow(1.003, -evt.deltaY);
      let newZoom = this.canvas.getZoom() * zoomFactor;

      const effectiveMinZoom = this.finite ? Math.max(1.0, this.minZoom) : this.minZoom;
      newZoom = Math.min(this.maxZoom, Math.max(effectiveMinZoom, newZoom));

      const point = new window.fabric.Point(evt.offsetX, evt.offsetY);
      this.canvas.zoomToPoint(point, newZoom);
      if (this.finite) {
        this.clampBounds();
      }
      this.canvas.fire('zoom:change', { zoom: newZoom });

      evt.preventDefault();
      evt.stopPropagation();
    }
  }

  onTouchStart(e) {
    if (e.touches.length >= 2) {
      this.isTwoFingerGesture = true;
      e.preventDefault();

      // Clear any pending single-finger stroke
      this.points = [];
      const ctx = this.canvas.contextTop;
      this.canvas.clearContext(ctx);

      const t1 = e.touches[0];
      const t2 = e.touches[1];
      this.lastTouchMidX = (t1.clientX + t2.clientX) / 2;
      this.lastTouchMidY = (t1.clientY + t2.clientY) / 2;
      this.initialTouchDistance = Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY);
      this.initialZoom = this.canvas.getZoom();
    }
  }

  onTouchMove(e) {
    if (this.isTwoFingerGesture && e.touches.length >= 2) {
      e.preventDefault();
      const t1 = e.touches[0];
      const t2 = e.touches[1];

      const midX = (t1.clientX + t2.clientX) / 2;
      const midY = (t1.clientY + t2.clientY) / 2;
      const currentDistance = Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY);

      const dx = midX - this.lastTouchMidX;
      const dy = midY - this.lastTouchMidY;

      if (this.initialTouchDistance > 0) {
        const scale = currentDistance / this.initialTouchDistance;
        let newZoom = this.initialZoom * scale;
        const effectiveMinZoom = this.finite ? Math.max(1.0, this.minZoom) : this.minZoom;
        newZoom = Math.min(this.maxZoom, Math.max(effectiveMinZoom, newZoom));

        const rect = this.canvas.upperCanvasEl.getBoundingClientRect();
        const centerPoint = new window.fabric.Point(midX - rect.left, midY - rect.top);
        this.canvas.zoomToPoint(centerPoint, newZoom);
        if (this.finite) {
          this.clampBounds();
        }
      }

      const vpt = this.canvas.viewportTransform;
      if (vpt) {
        vpt[4] += dx;
        vpt[5] += dy;
        if (this.finite) {
          this.clampBounds();
        }
        this.canvas.requestRenderAll();
      }

      this.lastTouchMidX = midX;
      this.lastTouchMidY = midY;
      this.canvas.fire('zoom:change', { zoom: this.canvas.getZoom() });
    }
  }

  onTouchEnd(e) {
    if (e.touches.length < 2 && this.isTwoFingerGesture) {
      this.isTwoFingerGesture = false;
      this.initialTouchDistance = 0;
      this.points = [];
      const ctx = this.canvas.contextTop;
      this.canvas.clearContext(ctx);
    }
  }

  clampBounds() {
    if (!this.finite) return;
    const vpt = this.canvas.viewportTransform;
    if (!vpt) return;

    const zoom = this.canvas.getZoom();
    const width = this.canvas.getWidth() || 800;
    const height = this.canvas.getHeight() || 600;

    const minX = width - width * zoom;
    const minY = height - height * zoom;

    // When zoom >= 1, viewport panning is bounded between [minX, 0] and [minY, 0]
    // Exactly at zoom = 1 (100%), minX = 0 and minY = 0, so vpt[4] = 0 and vpt[5] = 0 (perfect snap back to original position!)
    if (zoom >= 1) {
      vpt[4] = Math.min(0, Math.max(minX, vpt[4]));
      vpt[5] = Math.min(0, Math.max(minY, vpt[5]));
    } else {
      vpt[4] = Math.max(0, Math.min(minX, vpt[4]));
      vpt[5] = Math.max(0, Math.min(minY, vpt[5]));
    }
  }

  // Single-finger or mouse drawing
  onMouseDown(pointer, ev) {
    if (this.isTwoFingerGesture) return;

    // Check if pointer is inside the image bounds
    if (!this.isInsidePhoto(pointer)) {
      // Outside image: act as single-finger / mouse panning tool!
      this.isOuterPanning = true;
      const clientX = ev?.e?.clientX ?? (ev?.clientX || 0);
      const clientY = ev?.e?.clientY ?? (ev?.clientY || 0);
      this.lastTouchMidX = clientX;
      this.lastTouchMidY = clientY;
      this.points = [];
      return;
    }

    this.isOuterPanning = false;
    this.points = [{ x: pointer.x, y: pointer.y }];
    this.renderStrokePreview();
  }

  onMouseMove(pointer, ev) {
    if (this.isTwoFingerGesture) return;

    if (this.isOuterPanning) {
      // Perform 1-finger outer viewport pan
      const clientX = ev?.e?.clientX ?? (ev?.clientX || 0);
      const clientY = ev?.e?.clientY ?? (ev?.clientY || 0);
      const dx = clientX - this.lastTouchMidX;
      const dy = clientY - this.lastTouchMidY;

      const vpt = this.canvas.viewportTransform;
      if (vpt && (dx !== 0 || dy !== 0)) {
        vpt[4] += dx;
        vpt[5] += dy;
        if (this.finite) {
          this.clampBounds();
        }
        this.canvas.requestRenderAll();
        this.canvas.fire('zoom:change', { zoom: this.canvas.getZoom() });
      }

      this.lastTouchMidX = clientX;
      this.lastTouchMidY = clientY;
      return;
    }

    if (this.points.length > 0) {
      this.points.push({ x: pointer.x, y: pointer.y });
      this.renderStrokePreview();
    }
  }

  onMouseUp() {
    if (this.isTwoFingerGesture) {
      this.points = [];
      return false;
    }

    if (this.isOuterPanning) {
      this.isOuterPanning = false;
      this.points = [];
      return false;
    }

    if (this.points.length < 2) {
      this.points = [];
      const ctx = this.canvas.contextTop;
      this.canvas.clearContext(ctx);
      return false;
    }

    // Build smooth quadratic bezier path
    let svgPath = `M ${this.points[0].x} ${this.points[0].y}`;
    for (let i = 1; i < this.points.length; i++) {
      const p0 = this.points[i - 1];
      const p1 = this.points[i];
      const midX = (p0.x + p1.x) / 2;
      const midY = (p0.y + p1.y) / 2;
      svgPath += ` Q ${p0.x} ${p0.y}, ${midX} ${midY}`;
    }
    const last = this.points[this.points.length - 1];
    svgPath += ` L ${last.x} ${last.y}`;

    const ctx = this.canvas.contextTop;
    this.canvas.clearContext(ctx);

    const pathObj = new window.fabric.Path(svgPath, {
      fill: null,
      stroke: this.color || '#00a884',
      strokeWidth: this.width || 8,
      strokeLineCap: 'round',
      strokeLineJoin: 'round',
      selectable: true
    });

    // Apply clipPath so drawings are clipped strictly to image bounds
    if (this.getImageBounds) {
      const b = typeof this.getImageBounds === 'function' ? this.getImageBounds() : this.getImageBounds;
      if (b && window.fabric.Rect) {
        pathObj.clipPath = new window.fabric.Rect({
          left: b.left,
          top: b.top,
          width: b.width,
          height: b.height,
          originX: 'left',
          originY: 'top',
          absolutePositioned: true
        });
      }
    }

    pathObj.erasable = true;
    this.canvas.add(pathObj);
    this.canvas.renderAll();

    this.points = [];
    return false;
  }

  renderStrokePreview() {
    const ctx = this.canvas.contextTop;
    this.canvas.clearContext(ctx);

    if (this.points.length < 2) return;

    const zoom = this.canvas.getZoom();
    const vt = this.canvas.viewportTransform || [1, 0, 0, 1, 0, 0];

    ctx.save();
    ctx.strokeStyle = this.color || '#00a884';
    ctx.lineWidth = (this.width || 8) * zoom;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();

    const startX = this.points[0].x * zoom + vt[4];
    const startY = this.points[0].y * zoom + vt[5];
    ctx.moveTo(startX, startY);

    for (let i = 1; i < this.points.length; i++) {
      const p0 = this.points[i - 1];
      const p1 = this.points[i];
      const p0X = p0.x * zoom + vt[4];
      const p0Y = p0.y * zoom + vt[5];
      const p1X = p1.x * zoom + vt[4];
      const p1Y = p1.y * zoom + vt[5];
      const midX = (p0X + p1X) / 2;
      const midY = (p0Y + p1Y) / 2;
      ctx.quadraticCurveTo(p0X, p0Y, midX, midY);
    }

    ctx.stroke();
    ctx.restore();
  }
}
