import { Rect, type FabricObject } from 'fabric';
import { BaseShapeBrush } from './base-shape.brush.js';

export class RectangleBrush extends BaseShapeBrush {
  protected createShape(origin: { x: number; y: number }): FabricObject {
    return new Rect({
      left: origin.x,
      top: origin.y,
      originX: 'left',
      originY: 'top',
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
    const rect = shape as Rect;
    const newWidth = Math.abs(origin.x - current.x);
    const newHeight = Math.abs(origin.y - current.y);

    if (origin.x > current.x) {
      rect.set({ left: current.x });
    }
    if (origin.y > current.y) {
      rect.set({ top: current.y });
    }

    rect.set({
      width: Math.max(2, newWidth),
      height: Math.max(2, newHeight)
    });
  }
}

