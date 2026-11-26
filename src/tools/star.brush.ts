import { Polygon, type Canvas, type FabricObject } from 'fabric';
import { BaseShapeBrush } from './base-shape.brush.js';

export const STAR_PATH =
  'M 0 -20 L 5.88 -6.18 L 19.02 -6.18 L 8.41 2.36 L 12.36 16.18 L 0 8 L -12.36 16.18 L -8.41 2.36 L -19.02 -6.18 L -5.88 -6.18 Z';

/**
 * Calculates the 10 vertices of a 5-pointed star given outer and inner radii.
 */
function calculateStarPoints(outerRadius: number, innerRadius: number): Array<{ x: number; y: number }> {
  const points: Array<{ x: number; y: number }> = [];
  const numPoints = 5;
  const step = Math.PI / numPoints;
  let angle = -Math.PI / 2; // Start pointing straight up

  for (let i = 0; i < numPoints * 2; i++) {
    const r = i % 2 === 0 ? outerRadius : innerRadius;
    points.push({
      x: r * Math.cos(angle),
      y: r * Math.sin(angle),
    });
    angle += step;
  }

  return points;
}

/**
 * StarBrush implemented with standard Fabric.Polygon.
 * Unlike Path which uses scaleX/scaleY and causes clipping matrix distortion with @erase2d/fabric EraserBrush,
 * Polygon maintains true geometric dimensions with scaleX = 1 and scaleY = 1.
 */
export class StarBrush extends BaseShapeBrush {
  constructor(canvas: Canvas) {
    super(canvas);
  }

  protected createShape(origin: { x: number; y: number }): FabricObject {
    const poly = new Polygon(calculateStarPoints(2, 1), {
      left: origin.x,
      top: origin.y,
      originX: 'center',
      originY: 'center',
      stroke: this.color || '#000000',
      strokeWidth: this.width || 3,
      fill: this.fill || 'transparent',
      selectable: true,
      objectCaching: false,
    });
    (poly as any).erasable = true;
    return poly;
  }

  protected updateShape(
    shape: FabricObject,
    origin: { x: number; y: number },
    current: { x: number; y: number }
  ): void {
    const poly = shape as Polygon;

    const outerRadius = Math.max(4, Math.hypot(current.x - origin.x, current.y - origin.y));
    const innerRadius = outerRadius * 0.45; // Golden ratio aesthetic for 5-pointed star

    const newPoints = calculateStarPoints(outerRadius, innerRadius);

    poly.set({
      points: newPoints,
      left: origin.x,
      top: origin.y,
      scaleX: 1,
      scaleY: 1,
      width: outerRadius * 2,
      height: outerRadius * 2,
    });
  }
}
