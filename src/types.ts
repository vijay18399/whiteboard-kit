export type ToolType =
  | 'selection'
  | 'panzoom'
  | 'freedraw'
  | 'rectangle'
  | 'diamond'
  | 'circle'
  | 'triangle'
  | 'star'
  | 'arrow'
  | 'line'
  | 'text'
  | 'eraser'
  | 'magic-eraser'
  | 'laser'
  | string;

export interface WhiteboardConfig {
  container: HTMLCanvasElement;
  width?: number;
  height?: number;
  backgroundColor?: string;
  defaultTool?: ToolType;
  /**
   * Restrict canvas to current width and height (disables zooming and panning).
   * User works strictly inside fixed canvas boundaries.
   * Defaults to false.
   */
  finite?: boolean;
  /**
   * Automatically persist canvas state to localStorage.
   * Defaults to true.
   */
  enableLocalStorage?: boolean;
  /**
   * Custom key used for localStorage persistence.
   * Defaults to 'whiteboard-canvas-data'.
   */
  localStorageKey?: string;
  /**
   * Optional background image URL or data URI to load as a locked background.
   */
  backgroundImage?: string;
  /**
   * Callback fired whenever the canvas changes (history add, object modified, brush stroke).
   * Ideal for image annotator modes to automatically retrieve the exported snapshot.
   */
  onChange?: (dataUrl: string) => void;
}
