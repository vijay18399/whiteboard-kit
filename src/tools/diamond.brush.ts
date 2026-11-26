import { Polygon, type Canvas, type FabricObject } from 'fabric';
import { BaseShapeBrush } from './base-shape.brush.js';

export const DIAMOND_PATH = 'M 0 -10 L 10 0 L 0 10 L -10 0 Z';

/**
 * DiamondBrush implemented with standard Fabric.Polygon.
 * Unlike Path which uses scaleX/scaleY and causes clipping matrix distortion with @erase2d/fabric EraserBrush,
 * Polygon maintains true geometric dimensions with scaleX = 1 and scaleY = 1.
 */
export class DiamondBrush extends BaseShapeBrush {
  constructor(canvas: Canvas) {
    super(canvas);
  }

  protected createShape(origin: { x: number; y: number }): FabricObject {
    const poly = new Polygon(
      [
        { x: 0, y: -1 },
        { x: 1, y: 0 },
        { x: 0, y: 1 },
        { x: -1, y: 0 },
      ],
      {
        left: origin.x,
        top: origin.y,
        originX: 'center',
        originY: 'center',
        stroke: this.color || '#000000',
        strokeWidth: this.width || 3,
        fill: this.fill || 'transparent',
        selectable: true,
        objectCaching: false,
      }
    );
    (poly as any).erasable = true;
    return poly;
  }

  protected updateShape(
    shape: FabricObject,
    origin: { x: number; y: number },
    current: { x: number; y: number }
  ): void {
    const poly = shape as Polygon;

    const width = Math.max(2, Math.abs(current.x - origin.x));
    const height = Math.max(2, Math.abs(current.y - origin.y));

    const left = Math.min(origin.x, current.x) + width / 2;
    const top = Math.min(origin.y, current.y) + height / 2;

    const halfW = width / 2;
    const halfH = height / 2;

    // Recalculate true 4 vertices with scaleX = 1, scaleY = 1
    poly.set({
      points: [
        { x: 0, y: -halfH }, // Top
        { x: halfW, y: 0 },  // Right
        { x: 0, y: halfH },  // Bottom
        { x: -halfW, y: 0 }, // Left
      ],
      left,
      top,
      scaleX: 1,
      scaleY: 1,
      width,
      height,
    });
  }
}
