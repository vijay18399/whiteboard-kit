import { BaseBrush, Path, type Canvas, type Point } from 'fabric';
import { getStroke } from 'perfect-freehand';

/**
 * Modern PerfectFreehandBrush for Fabric 7.
 * Produces pressure-sensitive, smooth vector ink strokes.
 */
export class PerfectFreehandBrush extends BaseBrush {
  public declare canvas: Canvas;
  private points: Array<{ x: number; y: number; pressure?: number }> = [];

  constructor(canvas: Canvas) {
    super(canvas);
  }

  public onMouseDown(pointer: Point): void {
    this.points = [{ x: pointer.x, y: pointer.y }];
    this.renderStrokePreview();
  }

  public onMouseMove(pointer: Point): void {
    this.points.push({ x: pointer.x, y: pointer.y });
    this.renderStrokePreview();
  }

  public onMouseUp(): boolean {
    if (this.points.length < 2) {
      this.points = [];
      const ctx = this.canvas.contextTop;
      this.canvas.clearContext(ctx);
      return false;
    }

    const pathData = this.getSvgPathData(this.points, this.width || 3);
    const ctx = this.canvas.contextTop;
    this.canvas.clearContext(ctx);

    if (pathData) {
      const pathObj = new Path(pathData, {
        fill: this.color || '#000000',
        stroke: undefined,
        strokeWidth: 0,
        selectable: true
      });
      (pathObj as any).erasable = true;
      this.canvas.add(pathObj);
      this.canvas.renderAll();
    }

    this.points = [];
    return false;
  }

  public _render(): void { }

  private renderStrokePreview(): void {
    const ctx = this.canvas.contextTop;
    this.canvas.clearContext(ctx);

    if (this.points.length === 0) return;

    const zoom = this.canvas.getZoom();
    const vt = this.canvas.viewportTransform || [1, 0, 0, 1, 0, 0];
    const transformed = this.points.map((p) => ({
      x: p.x * zoom + vt[4],
      y: p.y * zoom + vt[5]
    }));

    const pathData = this.getSvgPathData(transformed, (this.width || 3) * zoom);
    if (!pathData) return;

    ctx.save();
    ctx.fillStyle = this.color || '#000000';
    const p2d = new Path2D(pathData);
    ctx.fill(p2d);
    ctx.restore();
  }

  private getSvgPathData(
    pts: Array<{ x: number; y: number; pressure?: number }>,
    size: number
  ): string {
    if (!pts.length) return '';
    const stroke = getStroke(pts, {
      size: Math.max(1, size),
      thinning: 0.5,
      smoothing: 0.5,
      streamline: 0.5
    });

    if (!stroke || stroke.length === 0) return '';

    const d = stroke.reduce(
      (acc: string[], [x0, y0]: number[], i: number, arr: number[][]) => {
        const [x1, y1] = arr[(i + 1) % arr.length];
        acc.push(`${x0}`, `${y0}`, `${(x0 + x1) / 2}`, `${(y0 + y1) / 2}`);
        return acc;
      },
      ['M', `${stroke[0][0]}`, `${stroke[0][1]}`, 'Q']
    );

    d.push('Z');
    return d.join(' ');
  }
}
