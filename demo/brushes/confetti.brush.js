/**
 * Pure Ephemeral FX Confetti Brush for WhiteboardKit
 * Works like the Laser Pointer:
 * - Pure celebratory visual effect rendered entirely on the top scratch layer (contextTop).
 * - ZERO canvas object pollution or history clutter — particles burst, tumble with gravity, and fade away cleanly!
 */
(function (global) {
  'use strict';

  const FabricBaseBrush = (global.fabric && global.fabric.BaseBrush) || Object;

  const CONFETTI_COLORS = [
    '#26ccff', '#a25afd', '#ff5e7e', '#88ff5a', '#fcff42',
    '#ffa62d', '#ff36ff', '#e02424', '#059669', '#2563eb'
  ];

  class ConfettiBrush extends FabricBaseBrush {
    constructor(canvas) {
      super(canvas);
      this.canvas = canvas;
      this.particles = [];
      this.animId = null;
      this.isDown = false;
      this.lastSpawn = 0;
      this.tick = this.tick.bind(this);
    }

    onMouseDown(pointer) {
      this.isDown = true;
      this.lastSpawn = performance.now();
      this.fireBurst(pointer.x, pointer.y, 28);

      if (global.BrushSounds && global.BrushSounds.playConfetti) {
        global.BrushSounds.playConfetti();
      }

      this.startLoop();
    }

    onMouseMove(pointer) {
      if (!this.isDown) return;
      const now = performance.now();
      // Throttle continuous drag stream
      if (now - this.lastSpawn > 40) {
        this.fireBurst(pointer.x, pointer.y, 9);
        this.lastSpawn = now;
      }
    }

    fireBurst(originX, originY, count = 20) {
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 4 + Math.random() * 8.5;
        // Upward bias gives the feeling of being shot out from a party popper
        const vx = Math.cos(angle) * speed;
        const vy = Math.sin(angle) * speed - (2.0 + Math.random() * 3.5);

        const color = CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)];
        const shape = Math.random() > 0.4 ? 'rect' : (Math.random() > 0.5 ? 'ribbon' : 'circle');
        const size = 6 + Math.random() * 8;

        this.particles.push({
          x: originX,
          y: originY,
          vx,
          vy,
          drag: 0.94 + Math.random() * 0.02,
          gravity: 0.26 + Math.random() * 0.1,
          color,
          shape,
          w: shape === 'ribbon' ? size * 0.55 : size,
          h: shape === 'ribbon' ? size * 2.4 : (shape === 'rect' ? size * 0.65 : size),
          rotation: Math.random() * Math.PI * 2,
          rotationSpeed: (Math.random() - 0.5) * 0.3,
          flip: Math.random() * Math.PI,
          flipSpeed: 0.12 + Math.random() * 0.16,
          life: 0,
          maxLife: 55 + Math.floor(Math.random() * 40)
        });
      }
    }

    startLoop() {
      if (this.animId) return;
      this.animId = requestAnimationFrame(this.tick);
    }

    tick() {
      const ctx = this.canvas.contextTop;
      if (!ctx) return;
      this.canvas.clearContext(ctx);

      const remaining = [];

      for (let i = 0; i < this.particles.length; i++) {
        const p = this.particles[i];
        p.life++;

        // Physics motion
        p.vx *= p.drag;
        p.vy *= p.drag;
        p.vy += p.gravity;
        p.x += p.vx;
        p.y += p.vy;
        p.rotation += p.rotationSpeed;
        p.flip += p.flipSpeed;

        // Fade out smoothly towards the end of lifespan
        const lifeRatio = p.life / p.maxLife;
        const alpha = lifeRatio > 0.7 ? Math.max(0, 1 - (lifeRatio - 0.7) / 0.3) : 1;

        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);

        // 3D paper flutter tumbling
        const scaleY = Math.cos(p.flip);
        ctx.scale(1, scaleY);
        ctx.fillStyle = p.color;

        if (p.shape === 'circle') {
          ctx.beginPath();
          ctx.arc(0, 0, p.w / 2, 0, Math.PI * 2);
          ctx.fill();
        } else if (p.shape === 'ribbon') {
          ctx.beginPath();
          ctx.moveTo(-p.w / 2, -p.h / 2);
          ctx.quadraticCurveTo(p.w / 2, -p.h / 4, -p.w / 4, 0);
          ctx.quadraticCurveTo(p.w / 2, p.h / 4, 0, p.h / 2);
          ctx.lineWidth = p.w;
          ctx.strokeStyle = p.color;
          ctx.lineCap = 'round';
          ctx.stroke();
        } else {
          ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        }
        ctx.restore();

        if (p.life < p.maxLife) {
          remaining.push(p);
        }
      }

      this.particles = remaining;

      if (this.particles.length > 0 || this.isDown) {
        this.animId = requestAnimationFrame(this.tick);
      } else {
        this.animId = null;
        this.canvas.clearContext(ctx);
      }
    }

    onMouseUp() {
      this.isDown = false;
      // Do NOT add anything to the canvas.
      // Particles will naturally complete their flutter and vanish from contextTop.
      return false;
    }

    _render() {}
  }

  global.ConfettiBrush = ConfettiBrush;
})(typeof window !== 'undefined' ? window : this);
