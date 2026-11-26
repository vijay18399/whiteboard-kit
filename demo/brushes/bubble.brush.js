/**
 * Bubble Brush Plugin for WhiteboardKit / Fabric.js v7
 * Instant 60fps translucent soap bubbles with reflective highlights and liquid pop sound.
 */
(function (global) {
  const fabricRef = global.fabric;
  if (!fabricRef) return;

  function dist(p1, p2) {
    return Math.hypot(p2.x - p1.x, p2.y - p1.y);
  }

  class BubbleBrush extends fabricRef.BaseBrush {
    constructor(canvas, options = {}) {
      super(canvas);
      this.lastPoint = null;
      this.tintColors = options.tintColors || [
        'rgba(96, 165, 250, 0.45)', // Sky blue
        'rgba(244, 114, 182, 0.45)', // Pink
        'rgba(52, 211, 153, 0.45)',  // Mint
        'rgba(167, 139, 250, 0.45)'  // Violet
      ];
      this.collectedBubbles = [];
    }

    onMouseDown(pointer) {
      this.lastPoint = { x: pointer.x, y: pointer.y };
      this.collectedBubbles = [];
      this.drawAndQueueBubble(pointer.x, pointer.y);
    }

    onMouseMove(pointer) {
      if (!this.lastPoint) return;
      if (dist(this.lastPoint, pointer) >= 20) {
        this.drawAndQueueBubble(pointer.x, pointer.y);
        this.lastPoint = { x: pointer.x, y: pointer.y };
      }
    }

    drawAndQueueBubble(x, y) {
      const radius = Math.random() * 12 + 10;
      const tint = this.tintColors[Math.floor(Math.random() * this.tintColors.length)];

      // Draw directly on contextTop for instant 60fps fluidity
      const ctx = this.canvas.contextTop;
      ctx.save();
      ctx.fillStyle = tint;
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
      ctx.lineWidth = 2;
      ctx.shadowColor = 'rgba(96, 165, 250, 0.4)';
      ctx.shadowBlur = 8;

      // Bubble sphere
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Shiny spherical gloss highlight
      ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
      ctx.beginPath();
      ctx.arc(x - (radius * 0.35), y - (radius * 0.35), radius * 0.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Play soft bubble pop sound
      if (global.BrushSounds) global.BrushSounds.playBubblePop();

      this.collectedBubbles.push({ x, y, radius, tint });
    }

    onMouseUp() {
      this.canvas.clearContext(this.canvas.contextTop);

      if (this.collectedBubbles.length > 0) {
        const fabricObjs = [];

        this.collectedBubbles.forEach(b => {
          const mainCircle = new fabricRef.Circle({
            radius: b.radius,
            fill: b.tint,
            stroke: 'rgba(255, 255, 255, 0.85)',
            strokeWidth: 2,
            originX: 'center',
            originY: 'center',
            shadow: new fabricRef.Shadow({ color: 'rgba(96, 165, 250, 0.4)', blur: 6 })
          });

          const highlight = new fabricRef.Circle({
            radius: b.radius * 0.3,
            fill: 'rgba(255, 255, 255, 0.9)',
            originX: 'center',
            originY: 'center',
            left: -b.radius * 0.35,
            top: -b.radius * 0.35
          });

          fabricObjs.push(new fabricRef.Group([mainCircle, highlight], {
            left: b.x,
            top: b.y,
            originX: 'center',
            originY: 'center'
          }));
        });

        const bubbleCluster = new fabricRef.Group(fabricObjs, {
          selectable: true,
          erasable: true
        });
        bubbleCluster.erasable = true;

        this.canvas.add(bubbleCluster);
        this.canvas.requestRenderAll();
        if (this.canvas.saveHistory) this.canvas.saveHistory();
      }

      this.collectedBubbles = [];
      this.lastPoint = null;
    }

    _render() {}
  }

  global.BubbleBrush = BubbleBrush;
})(typeof window !== 'undefined' ? window : this);
