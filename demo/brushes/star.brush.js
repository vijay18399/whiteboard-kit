/**
 * Star Stamp Brush Plugin for WhiteboardKit / Fabric.js v7
 * Renders instantaneously at 60fps on canvas.contextTop, plays twinkle sound,
 * and commits all stars together on mouse up.
 */
(function (global) {
  const fabricRef = global.fabric;
  if (!fabricRef) return;

  function dist(p1, p2) {
    return Math.hypot(p2.x - p1.x, p2.y - p1.y);
  }

  class StarStampBrush extends fabricRef.BaseBrush {
    constructor(canvas, options = {}) {
      super(canvas);
      this.lastPoint = null;
      this.colors = options.colors || ['#FBBF24', '#F472B6', '#60A5FA', '#34D399', '#A78BFA', '#F59E0B'];
      this.collectedStars = [];
    }

    onMouseDown(pointer) {
      this.lastPoint = { x: pointer.x, y: pointer.y };
      this.collectedStars = [];
      this.drawAndQueueStar(pointer.x, pointer.y);
    }

    onMouseMove(pointer) {
      if (!this.lastPoint) return;
      if (dist(this.lastPoint, pointer) >= 22) {
        this.drawAndQueueStar(pointer.x, pointer.y);
        this.lastPoint = { x: pointer.x, y: pointer.y };
      }
    }

    drawAndQueueStar(cx, cy) {
      const spikes = 5;
      const outerRadius = Math.random() * 8 + 10;
      const innerRadius = outerRadius * 0.45;
      const color = this.colors[Math.floor(Math.random() * this.colors.length)];
      const rotation = Math.random() * Math.PI * 2;

      let rot = (Math.PI / 2) * 3 + rotation;
      let x = cx;
      let y = cy;
      const step = Math.PI / spikes;

      // Draw immediately on top context (Zero lag, 60fps)
      const ctx = this.canvas.contextTop;
      ctx.save();
      ctx.fillStyle = color;
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 1.5;
      ctx.shadowColor = color;
      ctx.shadowBlur = 8;

      ctx.beginPath();
      for (let i = 0; i < spikes; i++) {
        x = cx + Math.cos(rot) * outerRadius;
        y = cy + Math.sin(rot) * outerRadius;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
        rot += step;

        x = cx + Math.cos(rot) * innerRadius;
        y = cy + Math.sin(rot) * innerRadius;
        ctx.lineTo(x, y);
        rot += step;
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();

      // Play soft twinkling chime
      if (global.BrushSounds) global.BrushSounds.playChime();

      // Save geometry to commit on mouse up
      rot = (Math.PI / 2) * 3 + rotation;
      const pathArr = [];
      for (let i = 0; i < spikes; i++) {
        x = cx + Math.cos(rot) * outerRadius;
        y = cy + Math.sin(rot) * outerRadius;
        pathArr.push(i === 0 ? `M ${x} ${y}` : `L ${x} ${y}`);
        rot += step;

        x = cx + Math.cos(rot) * innerRadius;
        y = cy + Math.sin(rot) * innerRadius;
        pathArr.push(`L ${x} ${y}`);
        rot += step;
      }
      pathArr.push('Z');

      this.collectedStars.push({
        path: pathArr.join(' '),
        color: color
      });
    }

    onMouseUp() {
      this.canvas.clearContext(this.canvas.contextTop);

      if (this.collectedStars.length > 0) {
        const fabricObjs = this.collectedStars.map(s => {
          return new fabricRef.Path(s.path, {
            fill: s.color,
            stroke: '#FFFFFF',
            strokeWidth: 1.5,
            shadow: new fabricRef.Shadow({ color: s.color, blur: 6 })
          });
        });

        const starGroup = new fabricRef.Group(fabricObjs, {
          selectable: true,
          erasable: true
        });
        starGroup.erasable = true;

        this.canvas.add(starGroup);
        this.canvas.requestRenderAll();
        if (this.canvas.saveHistory) this.canvas.saveHistory();
      }

      this.collectedStars = [];
      this.lastPoint = null;
    }

    _render() {}
  }

  global.StarStampBrush = StarStampBrush;
})(typeof window !== 'undefined' ? window : this);
