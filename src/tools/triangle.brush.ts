import { Triangle, type FabricObject } from 'fabric';
import { BaseShapeBrush } from './base-shape.brush.js';

export class TriangleBrush extends BaseShapeBrush {
  protected createShape(origin: { x: number; y: number }): FabricObject {
    return new Triangle({
      left: origin.x,
      top: origin.y,
      originX: 'center',
      originY: 'center',
      stroke: this.color || '#000000',
      strokeWidth: this.width || 3,
      fill: this.fill || 'transparent',
      selectable: true,
      width: 1,
      height: 1,
      objectCaching: false
    });
  }

  protected updateShape(
    shape: FabricObject,
    origin: { x: number; y: number },
    current: { x: number; y: number }
  ): void {
    const tri = shape as Triangle;
    const width = Math.abs(origin.x - current.x);
    const height = Math.abs(origin.y - current.y);

    tri.set({
      width: Math.max(2, width * 2),
      height: Math.max(2, height * 2)
    });

    if (current.x < origin.x) {
      tri.set({ left: current.x });
    }
    if (current.y < origin.y) {
      tri.set({ top: current.y });
    }
  }
}

