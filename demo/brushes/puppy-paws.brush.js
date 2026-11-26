/**
 * Puppy Paws Brush for WhiteboardKit
 * Uses exact vector path from public/paw.svg:
 * viewBox="0 0 48.839 48.839"
 * Centered around (24.42, 24.42) so rotation and scaling are perfectly centered.
 */
(function (global) {
  'use strict';

  const FabricBaseBrush = (global.fabric && global.fabric.BaseBrush) || Object;

  // Exact path definition from public/paw.svg
  const PAW_SVG_PATH =
    'M39.041,36.843c2.054,3.234,3.022,4.951,3.022,6.742c0,3.537-2.627,5.252-6.166,5.252' +
    'c-1.56,0-2.567-0.002-5.112-1.326c0,0-1.649-1.509-5.508-1.354c-3.895-0.154-5.545,1.373-5.545,1.373' +
    'c-2.545,1.323-3.516,1.309-5.074,1.309c-3.539,0-6.168-1.713-6.168-5.252c0-1.791,0.971-3.506,3.024-6.742' +
    'c0,0,3.881-6.445,7.244-9.477c2.43-2.188,5.973-2.18,5.973-2.18h1.093v-0.001c0,0,3.698-0.009,5.976,2.181' +
    'C35.059,30.51,39.041,36.844,39.041,36.843z M16.631,20.878c3.7,0,6.699-4.674,6.699-10.439S20.331,0,16.631,0' +
    'S9.932,4.674,9.932,10.439S12.931,20.878,16.631,20.878z M10.211,30.988c2.727-1.259,3.349-5.723,1.388-9.971' +
    's-5.761-6.672-8.488-5.414s-3.348,5.723-1.388,9.971C3.684,29.822,7.484,32.245,10.211,30.988z M32.206,20.878' +
    'c3.7,0,6.7-4.674,6.7-10.439S35.906,0,32.206,0s-6.699,4.674-6.699,10.439C25.507,16.204,28.506,20.878,32.206,20.878z' +
    'M45.727,15.602c-2.728-1.259-6.527,1.165-8.488,5.414s-1.339,8.713,1.389,9.972c2.728,1.258,6.527-1.166,8.488-5.414' +
    'S48.455,16.861,45.727,15.602z';

  // SVG viewBox center
  const PAW_VIEWBOX_CX = 24.42;
  const PAW_VIEWBOX_CY = 24.42;

  // Cached Path2D object for 60fps immediate scratch-canvas rendering
  let cachedPath2D = null;
  if (typeof Path2D !== 'undefined') {
    try {
      cachedPath2D = new Path2D(PAW_SVG_PATH);
    } catch (e) {
      cachedPath2D = null;
    }
  }

  class PuppyPawsBrush extends FabricBaseBrush {
    constructor(canvas, options = {}) {
      super(canvas);
      this.canvas = canvas;
      this.width = options.width || 48; // target stamp size in pixels
      this.color = options.color || '#7C3AED';
      this.lastPoint = null;
      this.distanceTraveled = 0;
      this.stepSpacing = options.stepSpacing || 54; // distance between left and right footsteps
      this.isLeftPaw = false;
      this.paws = [];
    }

    setColor(color) {
      this.color = color;
    }

    onMouseDown(pointer) {
      this.lastPoint = pointer;
      this.distanceTraveled = this.stepSpacing * 0.7; // stamp first paw promptly
      this.paws = [];
      this.isLeftPaw = false;
    }

    onMouseMove(pointer) {
      if (!this.lastPoint) return;
      const dx = pointer.x - this.lastPoint.x;
      const dy = pointer.y - this.lastPoint.y;
      const dist = Math.hypot(dx, dy);
      if (dist === 0) return;

      this.distanceTraveled += dist;
      if (this.distanceTraveled >= this.stepSpacing) {
        // Calculate tangent angle of movement
        const angle = Math.atan2(dy, dx);

        // Perpendicular offset for walking stance (left foot vs right foot)
        const lateralOffset = (this.isLeftPaw ? -1 : 1) * (this.width * 0.38);
        const nx = -Math.sin(angle) * lateralOffset;
        const ny = Math.cos(angle) * lateralOffset;

        const pawX = pointer.x + nx;
        const pawY = pointer.y + ny;

        this.stampPaw(pawX, pawY, angle);

        // Toggle paw
        this.isLeftPaw = !this.isLeftPaw;
        this.distanceTraveled = 0;

        if (global.BrushSounds && global.BrushSounds.playStep) {
          global.BrushSounds.playStep();
        }
      }
      this.lastPoint = pointer;
    }

    stampPaw(x, y, angle) {
      // In paw.svg, the toes are at the top (y=0) and the heel is at bottom (y=48).
      // Angle rotation: angle + Math.PI/2 makes toes face movement direction.
      const paw = {
        x,
        y,
        angle: angle + Math.PI / 2,
        scale: this.width / 48.839,
        color: this.color
      };
      this.paws.push(paw);

      const ctx = this.canvas.contextTop;
      if (ctx) {
        this.drawPaw(ctx, paw);
      }
    }

    drawPaw(ctx, p) {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.angle);
      ctx.scale(p.scale, p.scale);
      // Center the 48.839 x 48.839 SVG around origin
      ctx.translate(-PAW_VIEWBOX_CX, -PAW_VIEWBOX_CY);

      ctx.fillStyle = p.color;
      if (cachedPath2D) {
        ctx.fill(cachedPath2D);
      }
      ctx.restore();
    }

    onMouseUp() {
      // Clear scratch layer
      this.canvas.clearContext(this.canvas.contextTop);

      if (!this.paws.length) {
        this.lastPoint = null;
        return;
      }

      // Convert all stamped paws to Fabric objects and add as one single group
      const pawObjects = this.paws.map(p => {
        return new fabric.Path(PAW_SVG_PATH, {
          fill: p.color,
          originX: 'center',
          originY: 'center',
          left: p.x,
          top: p.y,
          scaleX: p.scale,
          scaleY: p.scale,
          angle: (p.angle * 180) / Math.PI,
          selectable: false
        });
      });

      const trackGroup = new fabric.Group(pawObjects, {
        selectable: true,
        evented: true
      });

      this.canvas.add(trackGroup);
      this.canvas.fire('path:created', { path: trackGroup });
      this.canvas.requestRenderAll();
      if (this.canvas.saveHistory) this.canvas.saveHistory();

      this.paws = [];
      this.lastPoint = null;
    }
  }

  global.PuppyPawsBrush = PuppyPawsBrush;
})(typeof window !== 'undefined' ? window : this);
