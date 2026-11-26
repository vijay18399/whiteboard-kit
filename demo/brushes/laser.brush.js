/**
 * Laser Pointer Presentation Brush Plugin for WhiteboardKit / Fabric.js v7
 * Real digital whiteboard laser pointer with glowing white-hot core and evaporating neon tail.
 */
(function (global) {
  const fabricRef = global.fabric;
  if (!fabricRef) return;

  class LaserPointerBrush extends fabricRef.BaseBrush {
    constructor(canvas, options = {}) {
      super(canvas);
      this.trailColor = options.color || '#FF2A55';
      this.coreColor = options.coreColor || '#FFFFFF';
      this.glowColor = options.glowColor || 'rgba(255, 42, 85, 0.9)';
      this.trailDuration = options.trailDuration || 550;
      this.maxPoints = options.maxPoints || 45;
      this.laserRadius = options.laserRadius || 5;

      this.trail = [];
      this.isPointing = false;
      this.currentPos = null;
      this.animId = null;

      this.tick = this.tick.bind(this);
    }

    onMouseDown(pointer) {
      this.isPointing = true;
      this.currentPos = { x: pointer.x, y: pointer.y };
      this.trail = [{ x: pointer.x, y: pointer.y, time: performance.now() }];
      this.startAnimation();
    }

    onMouseMove(pointer) {
      this.currentPos = { x: pointer.x, y: pointer.y };
      const now = performance.now();

      if (this.isPointing) {
        this.trail.push({ x: pointer.x, y: pointer.y, time: now });
        if (this.trail.length > this.maxPoints) {
          this.trail.shift();
        }
      }
      this.startAnimation();
    }

    onMouseUp() {
      this.isPointing = false;
    }

    startAnimation() {
      if (!this.animId) {
        this.animId = requestAnimationFrame(this.tick);
      }
    }

    tick() {
      const now = performance.now();
      const ctx = this.canvas.contextTop;
      this.canvas.clearContext(ctx);

      this.trail = this.trail.filter(pt => now - pt.time < this.trailDuration);

      // 1. Draw glowing evaporating ribbon trail
      if (this.trail.length > 1) {
        for (let i = 1; i < this.trail.length; i++) {
          const p1 = this.trail[i - 1];
          const p2 = this.trail[i];
          const age = now - p2.time;
          const lifeRatio = 1 - Math.min(1, age / this.trailDuration);

          if (lifeRatio <= 0) continue;

          ctx.save();
          ctx.lineWidth = Math.max(1.5, (this.laserRadius * 1.8) * lifeRatio);
          ctx.lineCap = 'round';
          ctx.lineJoin = 'round';
          ctx.strokeStyle = this.trailColor;
          ctx.globalAlpha = Math.pow(lifeRatio, 1.4);
          ctx.shadowColor = this.glowColor;
          ctx.shadowBlur = 12 * lifeRatio;

          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.stroke();

          ctx.lineWidth = Math.max(1, (this.laserRadius * 0.8) * lifeRatio);
          ctx.strokeStyle = this.coreColor;
          ctx.globalAlpha = Math.pow(lifeRatio, 2);
          ctx.stroke();

          ctx.restore();
        }
      }

      // 2. Glowing laser tip
      if (this.currentPos) {
        const { x, y } = this.currentPos;
        ctx.save();
        ctx.shadowColor = this.glowColor;
        ctx.shadowBlur = 18;
        ctx.fillStyle = this.trailColor;
        ctx.beginPath();
        ctx.arc(x, y, this.laserRadius + 2, 0, Math.PI * 2);
        ctx.fill();

        ctx.shadowBlur = 4;
        ctx.shadowColor = '#FFFFFF';
        ctx.fillStyle = this.coreColor;
        ctx.beginPath();
        ctx.arc(x, y, this.laserRadius * 0.6, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      if (this.isPointing || this.trail.length > 0) {
        this.animId = requestAnimationFrame(this.tick);
      } else {
        this.animId = null;
        this.canvas.clearContext(ctx);
      }
    }

    _render() {}
  }

  global.LaserPointerBrush = LaserPointerBrush;
})(typeof window !== 'undefined' ? window : this);
