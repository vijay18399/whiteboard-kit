import { BaseBrush, type Canvas, type FabricObject, type Point } from 'fabric';

export interface ShapeBrushOptions {
  stroke?: string;
  strokeWidth?: number;
  fill?: string;
}

/**
 * BaseShapeBrush encapsulates the interactive mouse drag lifecycle for all 2D shapes
 * using Fabric 7's BaseBrush architecture.
 *
 * Subclasses only need to implement:
 *  - createShape(origin): FabricObject
 *  - updateShape(shape, origin, current): void
 *  - finishShape?(shape, origin, current): FabricObject | void (optional)
 */
export abstract class BaseShapeBrush extends BaseBrush {
  public declare canvas: Canvas;
  public isDrawing = false;
  public currentShape: FabricObject | null = null;
  public origX = 0;
  public origY = 0;
  public fill = 'transparent';

  constructor(canvas: Canvas) {
    super(canvas);
  }

  public _render(): void {
    // Fabric 7 abstract BaseBrush requirement; shapes render directly to the main canvas
  }

  /**
   * Subclass hook: create the initial shape instance at pointer origin
   */
  protected abstract createShape(origin: { x: number; y: number }): FabricObject;

  /**
   * Subclass hook: update shape geometry as mouse drags
   */
  protected abstract updateShape(
    shape: FabricObject,
    origin: { x: number; y: number },
    current: { x: number; y: number }
  ): void;

  /**
   * Optional subclass hook: finalize or group shape on mouse up
   */
  protected finishShape?(
    shape: FabricObject,
    origin: { x: number; y: number },
    current: { x: number; y: number }
  ): FabricObject | void;

  public onMouseDown(pointer: Point): void {
    this.isDrawing = true;
    this.origX = pointer.x;
    this.origY = pointer.y;

    this.currentShape = this.createShape({ x: this.origX, y: this.origY });

    if (this.currentShape) {
      (this.currentShape as any).erasable = true;
      (this.currentShape as any).skipHistory = true;
      this.canvas.add(this.currentShape);
    }
  }

  public onMouseMove(pointer: Point): void {
    if (!this.isDrawing || !this.currentShape) return;

    this.updateShape(
      this.currentShape,
      { x: this.origX, y: this.origY },
      { x: pointer.x, y: pointer.y }
    );

    this.currentShape.setCoords();
    this.canvas.renderAll();
  }

  public onMouseUp(): boolean {
    if (!this.isDrawing) return false;
    this.isDrawing = false;

    if (this.currentShape) {
      let finalShape = this.currentShape;

      if (this.finishShape) {
        const finished = this.finishShape(
          this.currentShape,
          { x: this.origX, y: this.origY },
          { x: this.currentShape.left || this.origX, y: this.currentShape.top || this.origY }
        );
        if (finished) {
          finalShape = finished;
        }
      }

      if (finalShape !== this.currentShape) {
        // Subclass replaced/grouped preview shapes.
        // Make sure previous shape is removed without triggering history events.
        const historyCanvas = this.canvas as any;
        const wasProcessing = historyCanvas?.historyProcessing;
        if (historyCanvas) historyCanvas.historyProcessing = true;
        try {
          (this.currentShape as any).skipHistory = true;
          this.canvas.remove(this.currentShape);
        } finally {
          if (historyCanvas) historyCanvas.historyProcessing = wasProcessing;
        }

        delete (finalShape as any).skipHistory;
        (finalShape as any).erasable = true;
        this.canvas.add(finalShape);
      } else {
        delete (this.currentShape as any).skipHistory;
        delete (finalShape as any).skipHistory;
        (finalShape as any).erasable = true;
        // Shape was already in canvas with skipHistory; now explicitly save 1 history step
        const historyCanvas = this.canvas as any;
        if (typeof historyCanvas.saveHistory === 'function') {
          historyCanvas.saveHistory();
        } else {
          this.canvas.fire('object:added', { target: finalShape });
        }
      }

      delete (this.currentShape as any).skipHistory;
      delete (finalShape as any).skipHistory;
      finalShape.setCoords();
      this.canvas.renderAll();
    }

    this.currentShape = null;
    return false;
  }
}

