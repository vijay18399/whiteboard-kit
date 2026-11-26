import { Path, type Canvas, type FabricObject } from 'fabric';
import { BaseShapeBrush } from './base-shape.brush.js';

export interface PathShapeConfig {
  /**
   * SVG Path data string (e.g. 'M 0 -10 L 10 0 L 0 10 L -10 0 Z')
   */
  pathData: string;
  /**
   * Base reference width of the path data (default 20)
   */
  baseWidth?: number;
  /**
   * Base reference height of the path data (default 20)
   */
  baseHeight?: number;
  /**
   * How the shape scales during mouse drag:
   *  - 'box': Scales scaleX and scaleY to fit the bounding drag rectangle (good for diamonds, hexagons, speech bubbles).
   *  - 'radial': Scales uniformly based on drag distance from origin (good for stars, regular polygons).
   */
  scalingMode?: 'box' | 'radial';
}

/**
 * PathShapeBrush: Universal brush that turns any SVG path into an interactive whiteboard drawing brush!
 *
 * Developers can instantiate it directly with any SVG path:
 * ```ts
 * const heartBrush = new PathShapeBrush(canvas, {
 *   pathData: 'M 10 30 A 20 20 0 0 1 50 30 A 20 20 0 0 1 90 30 Q 90 60 50 90 Q 10 60 10 30 Z',
 *   scalingMode: 'box'
 * });
 * ```
 */
export class PathShapeBrush extends BaseShapeBrush {
  public pathData: string;
  public baseWidth: number;
  public baseHeight: number;
  public scalingMode: 'box' | 'radial';

  constructor(canvas: Canvas, config: PathShapeConfig) {
    super(canvas);
    this.pathData = config.pathData;
    this.baseWidth = config.baseWidth ?? 20;
    this.baseHeight = config.baseHeight ?? 20;
    this.scalingMode = config.scalingMode ?? 'box';
  }

  protected createShape(origin: { x: number; y: number }): FabricObject {
    return new Path(this.pathData, {
      left: origin.x,
      top: origin.y,
      originX: 'center',
      originY: 'center',
      stroke: this.color || '#000000',
      strokeWidth: this.width || 3,
      fill: this.fill || 'transparent',
      selectable: true,
      scaleX: 0.1,
      scaleY: 0.1,
      strokeUniform: true,
      objectCaching: false
    });
  }

  protected updateShape(
    shape: FabricObject,
    origin: { x: number; y: number },
    current: { x: number; y: number }
  ): void {
    if (this.scalingMode === 'radial') {
      const dist = Math.max(4, Math.hypot(current.x - origin.x, current.y - origin.y));
      const scale = dist / Math.max(this.baseWidth, this.baseHeight);

      shape.set({
        left: origin.x,
        top: origin.y,
        scaleX: scale,
        scaleY: scale
      });
    } else {
      // 'box' mode
      const width = Math.max(2, Math.abs(current.x - origin.x));
      const height = Math.max(2, Math.abs(current.y - origin.y));

      const left = Math.min(origin.x, current.x) + width / 2;
      const top = Math.min(origin.y, current.y) + height / 2;

      shape.set({
        left,
        top,
        scaleX: width / this.baseWidth,
        scaleY: height / this.baseHeight
      });
    }
  }
}

