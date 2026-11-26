import { Line, Triangle, Group, type FabricObject } from 'fabric';
import { BaseShapeBrush } from './base-shape.brush.js';

export class ArrowBrush extends BaseShapeBrush {
  private arrowHead: Triangle | null = null;
  private deltaX = 0;
  private deltaY = 0;

  protected createShape(origin: { x: number; y: number }): FabricObject {
    const arrowLine = new Line([origin.x, origin.y, origin.x, origin.y], {
      hasBorders: false,
      selectable: true,
      stroke: this.color || '#000000',
      strokeWidth: this.width || 3,
      originX: 'center',
      originY: 'center'
    });

    const centerX = (arrowLine.x1! + arrowLine.x2!) / 2;
    const centerY = (arrowLine.y1! + arrowLine.y2!) / 2;
    this.deltaX = (arrowLine.left || 0) - centerX;
    this.deltaY = (arrowLine.top || 0) - centerY;

    const headSize = Math.max(10, (this.width || 3) * 3);
    this.arrowHead = new Triangle({
      left: (arrowLine.x1 || origin.x) + this.deltaX,
      top: (arrowLine.y1 || origin.y) + this.deltaY,
      originX: 'center',
      originY: 'center',
      hasBorders: false,
      selectable: true,
      angle: -45,
      width: headSize,
      height: headSize,
      fill: this.color || '#000000',
      stroke: this.color || '#000000',
      strokeWidth: 1
    });

    (arrowLine as any).skipHistory = true;
    (this.arrowHead as any).skipHistory = true;
    this.canvas.add(this.arrowHead);
    return arrowLine;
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

    if (this.arrowHead) {
      this.arrowHead.set({
        left: current.x + this.deltaX,
        top: current.y + this.deltaY,
        angle: this.calculateArrowAngle(
          line.x1!,
          line.y1!,
          line.x2!,
          line.y2!
        )
      });
    }
  }

  protected finishShape(shape: FabricObject): FabricObject | void {
    const line = shape as Line;
    if (this.arrowHead) {
      const group = new Group([line, this.arrowHead], {
        hasBorders: true,
        selectable: true
      });

      // Keep skipHistory = true so removal during grouping does not trigger history snapshots
      (line as any).skipHistory = true;
      (this.arrowHead as any).skipHistory = true;

      const historyCanvas = this.canvas as any;
      const wasProcessing = historyCanvas?.historyProcessing;
      if (historyCanvas) historyCanvas.historyProcessing = true;
      try {
        this.canvas.remove(line);
        this.canvas.remove(this.arrowHead);
      } finally {
        if (historyCanvas) historyCanvas.historyProcessing = wasProcessing;
      }

      this.arrowHead = null;
      return group;
    }
  }

  private calculateArrowAngle(x1: number, y1: number, x2: number, y2: number): number {
    const angle = Math.atan2(y2 - y1, x2 - x1) * (180 / Math.PI);
    return angle + 90;
  }
}

