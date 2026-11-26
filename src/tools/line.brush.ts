import { Line, type FabricObject } from 'fabric';
import { BaseShapeBrush } from './base-shape.brush.js';

export class LineBrush extends BaseShapeBrush {
  protected createShape(origin: { x: number; y: number }): FabricObject {
    return new Line([origin.x, origin.y, origin.x, origin.y], {
      hasControls: true,
      hasBorders: true,
      selectable: true,
      stroke: this.color || '#000000',
      strokeWidth: this.width || 3,
      originX: 'center',
      originY: 'center',
      objectCaching: false
    });
  }

  protected updateShape(
    shape: FabricObject,
    _origin: { x: number; y: number },
    current: { x: number; y: number }
  ): void {
    const line = shape as Line;
    line.set({
      x2: current.x,
      y2: current.y
    });
  }
}

