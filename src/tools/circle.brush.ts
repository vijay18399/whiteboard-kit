import { Ellipse, type FabricObject } from 'fabric';
import { BaseShapeBrush } from './base-shape.brush.js';

export class CircleBrush extends BaseShapeBrush {
  protected createShape(origin: { x: number; y: number }): FabricObject {
    return new Ellipse({
      left: origin.x,
      top: origin.y,
      originX: 'center',
      originY: 'center',
      stroke: this.color || '#000000',
      strokeWidth: this.width || 3,
      rx: 1,
      ry: 1,
      fill: this.fill || 'transparent',
      selectable: true,
      hasControls: true,
      hasBorders: true,
      objectCaching: false
    });
  }

  protected updateShape(
    shape: FabricObject,
    origin: { x: number; y: number },
    current: { x: number; y: number }
  ): void {
    const ellipse = shape as Ellipse;
    const rx = Math.abs(origin.x - current.x) / 2;
    const ry = Math.abs(origin.y - current.y) / 2;

    ellipse.set({
      rx: Math.max(1, rx),
      ry: Math.max(1, ry)
    });

    if (origin.x > current.x) {
      ellipse.set({ originX: 'right' });
    } else {
      ellipse.set({ originX: 'left' });
    }

    if (origin.y > current.y) {
      ellipse.set({ originY: 'bottom' });
    } else {
      ellipse.set({ originY: 'top' });
    }
  }
}

