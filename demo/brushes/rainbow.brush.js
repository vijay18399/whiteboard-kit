/**
 * Rainbow Ribbon Brush Plugin for WhiteboardKit / Fabric.js v7
 * Continuously cycles through the rainbow spectrum and smoothly evaporates/disappears
 * behind the pointer like magic fairy dust.
 */
(function (global) {
  const fabricRef = global.fabric;
  if (!fabricRef) return;

  function dist(p1, p2) {
    return Math.hypot(p2.x - p1.x, p2.y - p1.y);
  }

  class RainbowBrush extends fabricRef.BaseBrush {
    constructor(canvas, options = {}) {
      super(canvas);
      this.width = options.width || 12;
      this.trailDuration = options.trailDuration || 900; // Milliseconds trail remains visible
      this.maxPoints = options.maxPoints || 60;
      this.hue = 0;

      this.trail = []; // Array of { x, y, time, hue }
      this.isDrawing = false;
      this.currentPos = null;
      this.animId = null;

      this.tick = this.tick.bind(this);
    }

    onMouseDown(pointer) {
      this.isDrawing = true;
      this.currentPos = { x: pointer.x, y: pointer.y };
      this.hue = (this.hue + 12) % 360;
      this.trail = [{ x: pointer.x, y: pointer.y, time: performance.now(), hue: this.hue }];
      this.startAnimation();
    }

    onMouseMove(pointer) {
      this.currentPos = { x: pointer.x, y: pointer.y };
      const now = performance.now();

      if (this.isDrawing) {
        const last = this.trail[this.trail.length - 1];
        if (!last || dist(last, pointer) >= 4) {
          this.hue = (this.hue + 8) % 360;
          this.trail.push({ x: pointer.x, y: pointer.y, time: now, hue: this.hue });
          if (this.trail.length > this.maxPoints) {
            this.trail.shift();
          }
        }
      }
      this.startAnimation();
    }

    onMouseUp() {
      this.isDrawing = false;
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

      // Prune expired trail points
      this.trail = this.trail.filter(pt => now - pt.time < this.trailDuration);

      // Draw rainbow evaporating segments
      if (this.trail.length > 1) {
        for (let i = 1; i < this.trail.length; i++) {
          const p1 = this.trail[i - 1];
          const p2 = this.trail[i];
          const age = now - p2.time;
          const lifeRatio = 1 - Math.min(1, age / this.trailDuration); // 1 = fresh, 0 = expired

          if (lifeRatio <= 0) continue;

          ctx.save();
          const color = `hsl(${p2.hue}, 95%, 55%)`;
          ctx.strokeStyle = color;
          // Ribbon tapers towards the tail
          ctx.lineWidth = Math.max(2, this.width * lifeRatio);
          ctx.lineCap = 'round';
          ctx.lineJoin = 'round';
          ctx.globalAlpha = Math.pow(lifeRatio, 1.2);
          ctx.shadowColor = color;
          ctx.shadowBlur = 10 * lifeRatio;

          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.stroke();

          // Sparkle white core
          ctx.strokeStyle = '#FFFFFF';
          ctx.lineWidth = Math.max(1, (this.width * 0.3) * lifeRatio);
          ctx.globalAlpha = Math.pow(lifeRatio, 2);
          ctx.stroke();

          ctx.restore();
        }
      }

      // Draw current glowing rainbow brush tip
      if (this.isDrawing && this.currentPos) {
        const { x, y } = this.currentPos;
        const tipColor = `hsl(${this.hue}, 95%, 55%)`;

        ctx.save();
        ctx.fillStyle = tipColor;
        ctx.shadowColor = tipColor;
        ctx.shadowBlur = 16;
        ctx.beginPath();
        ctx.arc(x, y, (this.width * 0.5) + 2, 0, Math.PI * 2);
        ctx.fill();

        // Inner sparkle
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(x, y, this.width * 0.25, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Loop while mouse is held or trailing particles are still fading away
      if (this.isDrawing || this.trail.length > 0) {
        this.animId = requestAnimationFrame(this.tick);
      } else {
        this.animId = null;
        this.canvas.clearContext(ctx);
      }
    }

    _render() {}
  }

  global.RainbowBrush = RainbowBrush;
})(typeof window !== 'undefined' ? window : this);
