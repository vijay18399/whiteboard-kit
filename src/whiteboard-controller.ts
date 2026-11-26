import { Point, FabricImage, ActiveSelection } from 'fabric';
import { HistoryCanvas } from './core/history-canvas.js';
import { CURSOR_MAP, getEraserCursorForWidth } from './core/cursor.config.js';
import { applyRichSelectorTheme, applyCanvasSelectionTheme, type SelectorConfig } from './core/selector.config.js';
import type { BaseBrush } from 'fabric';
import type { ToolType, WhiteboardConfig } from './types.js';
import {
  RectangleBrush,
  CircleBrush,
  LineBrush,
  ArrowBrush,
  TriangleBrush,
  DiamondBrush,
  StarBrush,
  PerfectFreehandBrush,
  TextCreatorBrush,
  PanZoomBrush,
  MagicEraserBrush,
  LaserPointerBrush,
  type BaseShapeBrush
} from './tools/index.js';
import { EraserBrush } from '@erase2d/fabric';
export interface BrushStyle {
  color: string;
  fill: string;
  width: number;
}

export type BrushFactory = (canvas: HistoryCanvas) => BaseBrush;

export class WhiteboardController {
  private canvas: HistoryCanvas;
  private activeTool: ToolType = 'selection';
  private style: BrushStyle = {
    color: '#1e1e1e',
    fill: 'transparent',
    width: 5
  };

  public readonly minZoom = 0.1;
  public readonly maxZoom = 5.0;

  private toolRegistry: Map<string, BrushFactory> = new Map();
  private enableLocalStorage = true;
  private localStorageKey = 'whiteboard-canvas-data';
  private saveTimeout: any = null;
  private finite = false;
  private onChangeCallback?: (dataUrl: string) => void;

  constructor(config: WhiteboardConfig) {
    this.canvas = new HistoryCanvas(config.container, {
      width: config.width || 800,
      height: config.height || 600,
      backgroundColor: config.backgroundColor || '#ffffff',
      selection: true,
      preserveObjectStacking: true
    });

    (this.canvas as any).__controller = this;

    if (config.finite !== undefined) {
      this.finite = config.finite;
    }

    if (config.onChange) {
      this.onChangeCallback = config.onChange;
    }

    // Apply rich object controls and custom selection box theme
    applyRichSelectorTheme();
    applyCanvasSelectionTheme(this.canvas);

    this.registerDefaultBrushes();

    if (config.defaultTool) {
      this.activeTool = config.defaultTool;
    }

    if (config.enableLocalStorage !== undefined) {
      this.enableLocalStorage = config.enableLocalStorage;
    }

    if (config.localStorageKey) {
      this.localStorageKey = config.localStorageKey;
    }

    this.initLocalStoragePersistence();

    if (config.backgroundImage) {
      this.setBackgroundImage(config.backgroundImage);
    }

    // Fire onChange callback on history change
    this.canvas.on('history:change' as any, () => {
      this.notifyChange();
    });

    this.applyTool(this.activeTool);
  }

  public setOnChange(cb?: (dataUrl: string) => void): void {
    this.onChangeCallback = cb;
  }

  private notifyChange(): void {
    if (!this.onChangeCallback) return;
    try {
      const dataUrl = this.canvas.toDataURL({ format: 'png', multiplier: 1 });
      this.onChangeCallback(dataUrl);
    } catch (e) {
      console.warn('Error generating image preview in onChange:', e);
    }
  }

  /**
   * Sets a fixed background image on the canvas. Fits to canvas bounds while preserving aspect ratio.
   */
  public async setBackgroundImage(source: string | File | Blob): Promise<FabricImage | undefined> {
    const processImage = async (dataUrl: string): Promise<FabricImage> => {
      const img = await FabricImage.fromURL(dataUrl, { crossOrigin: 'anonymous' });
      const canvasWidth = this.canvas.getWidth() || 800;
      const canvasHeight = this.canvas.getHeight() || 600;

      // Fit inside canvas bounds cleanly
      const scaleX = canvasWidth / img.width;
      const scaleY = canvasHeight / img.height;
      const scale = Math.min(scaleX, scaleY);

      img.set({
        scaleX: scale,
        scaleY: scale,
        originX: 'center',
        originY: 'center',
        left: canvasWidth / 2,
        top: canvasHeight / 2
      });

      this.canvas.backgroundImage = img;
      this.canvas.requestRenderAll();
      this.canvas.saveHistory();
      this.notifyChange();
      return img;
    };

    if (typeof source === 'string') {
      return processImage(source);
    }

    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = async () => {
        try {
          const result = await processImage(reader.result as string);
          resolve(result);
        } catch (err) {
          reject(err);
        }
      };
      reader.onerror = (err) => reject(err);
      reader.readAsDataURL(source);
    });
  }

  private initLocalStoragePersistence(): void {
    if (!this.enableLocalStorage) return;

    // Load persisted state if exists
    this.loadFromLocalStorage();

    // Listen to history changes to persist state (debounced)
    this.canvas.on('history:change' as any, () => {
      this.debouncedSaveToLocalStorage();
    });
  }

  private debouncedSaveToLocalStorage(): void {
    if (!this.enableLocalStorage) return;
    if (this.saveTimeout) {
      clearTimeout(this.saveTimeout);
    }
    this.saveTimeout = setTimeout(() => {
      try {
        const json = this.canvas.toDatalessJSON(this.canvas.extraProps as any);
        localStorage.setItem(this.localStorageKey, JSON.stringify(json));
      } catch (err) {
        console.warn('Failed to save canvas state to localStorage:', err);
      }
    }, 300);
  }

  private async loadFromLocalStorage(): Promise<void> {
    try {
      const saved = localStorage.getItem(this.localStorageKey);
      if (saved) {
        const parsed = JSON.parse(saved);
        await this.canvas.loadFromJSON(parsed);
        this.canvas.renderAll();
        this.applyTool(this.activeTool);
      }
    } catch (err) {
      console.warn('Failed to restore canvas state from localStorage:', err);
    }
  }

  public setFinite(finite: boolean): void {
    this.finite = finite;
    if (this.canvas.freeDrawingBrush instanceof PanZoomBrush) {
      this.canvas.freeDrawingBrush.finite = finite;
    }
    if (finite) {
      this.clampViewportBounds();
      this.canvas.requestRenderAll();
    }
  }

  public getFinite(): boolean {
    return this.finite;
  }

  public clampViewportBounds(): void {
    if (!this.finite) return;

    const vpt = this.canvas.viewportTransform;
    if (!vpt) return;

    const zoom = this.canvas.getZoom();
    const width = this.canvas.getWidth() || 800;
    const height = this.canvas.getHeight() || 600;

    const minX = width - width * zoom;
    const minY = height - height * zoom;

    if (zoom >= 1) {
      vpt[4] = Math.min(0, Math.max(minX, vpt[4]));
      vpt[5] = Math.min(0, Math.max(minY, vpt[5]));
    } else {
      vpt[4] = Math.max(0, Math.min(minX, vpt[4]));
      vpt[5] = Math.max(0, Math.min(minY, vpt[5]));
    }
  }

  public setEnableLocalStorage(enable: boolean): void {
    this.enableLocalStorage = enable;
  }

  public getEnableLocalStorage(): boolean {
    return this.enableLocalStorage;
  }

  public clearLocalStorage(): void {
    try {
      localStorage.removeItem(this.localStorageKey);
    } catch (err) {
      console.warn('Failed to remove canvas state from localStorage:', err);
    }
  }



  private registerDefaultBrushes(): void {
    this.registerBrush('freedraw', (c) => new PerfectFreehandBrush(c));
    this.registerBrush('eraser', (c) => new EraserBrush(c));
    this.registerBrush('magic-eraser', (c) => new MagicEraserBrush(c));
    this.registerBrush('laser', (c) => new LaserPointerBrush(c));
    this.registerBrush('panzoom', (c) => new PanZoomBrush(c, this.minZoom, this.maxZoom, this.finite));
    this.registerBrush('text', (c) => new TextCreatorBrush(c));

    this.registerBrush('rectangle', (c) => new RectangleBrush(c));
    this.registerBrush('circle', (c) => new CircleBrush(c));
    this.registerBrush('ellipse', (c) => new CircleBrush(c));
    this.registerBrush('line', (c) => new LineBrush(c));
    this.registerBrush('arrow', (c) => new ArrowBrush(c));
    this.registerBrush('triangle', (c) => new TriangleBrush(c));
    this.registerBrush('diamond', (c) => new DiamondBrush(c));
    this.registerBrush('star', (c) => new StarBrush(c));
  }

  public registerBrush(toolName: string, factory: BrushFactory): void {
    this.toolRegistry.set(toolName, factory);
  }

  public getCanvas(): HistoryCanvas {
    return this.canvas;
  }

  public setTool(newTool: ToolType): void {
    if (this.activeTool === newTool) return;
    this.activeTool = newTool;
    this.applyTool(newTool);
  }

  public getTool(): ToolType {
    return this.activeTool;
  }

  public setStyle(newStyle: Partial<BrushStyle>): void {
    this.style = { ...this.style, ...newStyle };
    this.syncBrushStyle(this.canvas.freeDrawingBrush);

    // If eraser tool is currently active and width changed, update dynamic cursor
    if (this.activeTool === 'eraser' && newStyle.width !== undefined) {
      const dynamicEraser = getEraserCursorForWidth(this.style.width);
      this.canvas.defaultCursor = dynamicEraser;
      this.canvas.hoverCursor = dynamicEraser;
      this.canvas.freeDrawingCursor = dynamicEraser;
      this.canvas.setCursor(dynamicEraser);
    }
  }

  public getStyle(): BrushStyle {
    return { ...this.style };
  }

  public setDimensions(width: number, height: number): void {
    this.canvas.setDimensions({ width, height });
    this.canvas.renderAll();
  }

  public setSelectorTheme(config: SelectorConfig): void {
    applyRichSelectorTheme(config);
    applyCanvasSelectionTheme(this.canvas, config);
    this.canvas.requestRenderAll();
  }

  private clipboard: any = null;

  /**
   * Copies the given object or currently selected objects to an internal clipboard.
   * Fabric 7: ActiveSelection requires cloning without losing child object integrity.
   */
  public async copy(target?: any): Promise<void> {
    const obj = target || this.canvas.getActiveObject();
    if (!obj) return;

    try {
      if (obj instanceof ActiveSelection) {
        // Clone with activeSelection to preserve individual items
        this.clipboard = await obj.clone();
      } else {
        this.clipboard = await obj.clone();
      }
    } catch (err) {
      console.error('Failed to copy object:', err);
    }
  }

  /**
   * Pastes the copied clipboard object onto the canvas with an offset.
   * In Fabric 7, pasting an ActiveSelection requires adding the cloned objects to canvas
   * and repacking them into a fresh ActiveSelection instance.
   */
  public async paste(): Promise<any> {
    if (!this.clipboard) return;

    try {
      const historyCanvas = this.canvas as any;
      const wasProcessing = historyCanvas.historyProcessing;
      historyCanvas.historyProcessing = true;

      const cloned: any = await this.clipboard.clone();
      this.canvas.discardActiveObject();

      cloned.set({
        left: (cloned.left || 0) + 24,
        top: (cloned.top || 0) + 24,
        evented: true,
      });

      // Shift clipboard reference so consecutive pastes cascade smoothly
      this.clipboard.left = (this.clipboard.left || 0) + 24;
      this.clipboard.top = (this.clipboard.top || 0) + 24;

      if (cloned instanceof ActiveSelection) {
        cloned.canvas = this.canvas;
        cloned.forEachObject((o: any) => {
          this.canvas.add(o);
        });
        cloned.setCoords();
        this.canvas.setActiveObject(cloned);
      } else {
        this.canvas.add(cloned);
        this.canvas.setActiveObject(cloned);
      }

      historyCanvas.historyProcessing = wasProcessing;
      this.canvas.requestRenderAll();
      historyCanvas.saveHistory?.();
      return cloned;
    } catch (err) {
      console.error('Failed to paste object:', err);
    }
  }

  /**
   * Duplicates single or multi-selected objects onto the canvas.
   * Official Fabric 7 pattern for ActiveSelection:
   * clone the selection, offset its bounds, add each inner object to canvas,
   * then set active object to the cloned selection.
   */
  public async duplicateObject(target?: any): Promise<any> {
    const obj = target || this.canvas.getActiveObject();
    if (!obj) return;

    try {
      const historyCanvas = this.canvas as any;
      const wasProcessing = historyCanvas.historyProcessing;
      historyCanvas.historyProcessing = true; // Prevent per-item partial history firing

      const cloned: any = await obj.clone();
      this.canvas.discardActiveObject();

      cloned.set({
        left: (cloned.left || 0) + 24,
        top: (cloned.top || 0) + 24,
        evented: true,
      });

      if (cloned instanceof ActiveSelection) {
        cloned.canvas = this.canvas;
        cloned.forEachObject((o: any) => {
          this.canvas.add(o);
        });
        cloned.setCoords();
        this.canvas.setActiveObject(cloned);
      } else {
        this.canvas.add(cloned);
        this.canvas.setActiveObject(cloned);
      }

      historyCanvas.historyProcessing = wasProcessing;
      this.canvas.requestRenderAll();
      historyCanvas.saveHistory?.();
      return cloned;
    } catch (err) {
      console.error('Failed to duplicate object:', err);
    }
  }

  /**
   * Deletes the given object or currently selected objects from the canvas.
   * Atomic operation: suppresses intermediate per-object 'object:removed' events
   * so deleting N objects records exactly ONE undo/redo step.
   */
  public deleteObject(target?: any): void {
    const obj = target || this.canvas.getActiveObject();
    if (!obj) return;

    const historyCanvas = this.canvas as any;
    const wasProcessing = historyCanvas.historyProcessing;
    historyCanvas.historyProcessing = true; // Suppress per-item history events

    try {
      const isGroupOrActiveSelection =
        obj.type === 'activeSelection' ||
        obj.type === 'group' ||
        typeof obj.getObjects === 'function';

      if (isGroupOrActiveSelection && typeof obj.getObjects === 'function') {
        const objects = [...obj.getObjects()];
        this.canvas.discardActiveObject();
        objects.forEach((o: any) => {
          this.canvas.remove(o);
        });
        // Also remove the container/group if it was added as a group object to canvas
        this.canvas.remove(obj);
      } else {
        this.canvas.remove(obj);
        this.canvas.discardActiveObject();
      }
    } finally {
      historyCanvas.historyProcessing = wasProcessing;
    }

    this.canvas.requestRenderAll();
    this.canvas.saveHistory();
  }



  /**
   * Captures the full snapshot of the whiteboard canvas into an image and triggers a download.
   * Preserves full uncropped image bounds even if user is currently zoomed in or panned.
   * Guarantees a solid white background layer behind drawings so exported PNGs are never transparent.
   */
  public snapCanvas(filename?: string, multiplier = 2): string {
    const currentBg = this.canvas.backgroundColor;
    // Save current viewport transform so we can reset to 1:1 for export and restore afterward
    const currentVpt = this.canvas.viewportTransform ? [...this.canvas.viewportTransform] : [1, 0, 0, 1, 0, 0];

    // Temporarily reset viewport to 100% zoom and (0,0) offset for full-canvas snapshot
    this.canvas.setViewportTransform([1, 0, 0, 1, 0, 0]);
    if (!currentBg || currentBg === 'transparent') {
      this.canvas.backgroundColor = '#FFFFFF';
    }
    this.canvas.renderAll();

    let dataUrl: string;
    try {
      dataUrl = this.canvas.toDataURL({
        format: 'png',
        multiplier
      });
    } finally {
      // Restore original viewport transform and background color
      this.canvas.setViewportTransform(currentVpt as any);
      this.canvas.backgroundColor = currentBg;
      this.canvas.renderAll();
    }

    const link = document.createElement('a');
    link.download = filename || `whiteboard-snap-${Date.now()}.png`;
    link.href = dataUrl;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    return dataUrl;
  }

  /**
   * Exports the current canvas state as a JSON string and triggers download.
   */
  public exportCanvas(filename?: string): string {
    const jsonStr = JSON.stringify(this.canvas.toDatalessJSON(this.canvas.extraProps as any), null, 2);
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.download = filename || `whiteboard-export-${Date.now()}.json`;
    link.href = url;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    return jsonStr;
  }

  /**
   * Prompts the user to select a JSON file or loads a provided JSON string / object into canvas.
   * Resets undo/redo history so the newly imported canvas becomes the clean initial baseline state.
   */
  public async importCanvas(source?: string | Record<string, any>): Promise<void> {
    const historyCanvas = this.canvas as any;
    if (source) {
      const data = typeof source === 'string' ? JSON.parse(source) : source;
      historyCanvas.historyProcessing = true;
      try {
        await this.canvas.loadFromJSON(data);
        this.canvas.renderAll();
      } finally {
        historyCanvas.historyProcessing = false;
      }
      if (typeof historyCanvas.clearHistory === 'function') {
        historyCanvas.clearHistory();
      }
      return;
    }

    // Open file picker dialog
    return new Promise((resolve, reject) => {
      const input = document.createElement('input');
      input.type = 'file';
      input.accept = '.json,application/json';
      input.style.display = 'none';

      input.onchange = async () => {
        const file = input.files?.[0];
        if (!file) {
          resolve();
          return;
        }

        try {
          const text = await file.text();
          const data = JSON.parse(text);
          historyCanvas.historyProcessing = true;
          try {
            await this.canvas.loadFromJSON(data);
            this.canvas.renderAll();
          } finally {
            historyCanvas.historyProcessing = false;
          }
          if (typeof historyCanvas.clearHistory === 'function') {
            historyCanvas.clearHistory();
          }
          resolve();
        } catch (err) {
          console.error('Failed to parse or load canvas JSON:', err);
          reject(err);
        } finally {
          document.body.removeChild(input);
        }
      };

      input.onerror = (err) => {
        document.body.removeChild(input);
        reject(err);
      };

      document.body.appendChild(input);
      input.click();
    });
  }

  /**
   * Prompts the user to pick an image file or loads from an Image/URL,
   * adds it to the canvas as a selectable object, and switches tool to 'selection'.
   */
  public async addImage(source?: string | File | Blob): Promise<FabricImage | undefined> {
    const loadImageElement = (src: string): Promise<HTMLImageElement> => {
      return new Promise((resolve, reject) => {
        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.onload = () => resolve(img);
        img.onerror = (err) => reject(err);
        img.src = src;
      });
    };

    const processAndAdd = async (dataUrlOrSrc: string): Promise<FabricImage> => {
      const imgEl = await loadImageElement(dataUrlOrSrc);
      const fabricImg = new FabricImage(imgEl);

      const canvasWidth = this.canvas.getWidth() || 800;
      const canvasHeight = this.canvas.getHeight() || 600;

      // Scale down image proportionally if larger than 60% of canvas
      const maxWidth = canvasWidth * 0.6;
      const maxHeight = canvasHeight * 0.6;
      let scale = 1;
      if (fabricImg.width! > maxWidth || fabricImg.height! > maxHeight) {
        scale = Math.min(maxWidth / fabricImg.width!, maxHeight / fabricImg.height!);
      }

      fabricImg.set({
        scaleX: scale,
        scaleY: scale,
        left: (canvasWidth - (fabricImg.width! * scale)) / 2,
        top: (canvasHeight - (fabricImg.height! * scale)) / 2,
        selectable: true,
        evented: true
      });

      this.canvas.add(fabricImg);
      this.canvas.setActiveObject(fabricImg);
      this.setTool('selection');
      this.canvas.requestRenderAll();
      this.canvas.saveHistory();

      return fabricImg;
    };

    if (source) {
      if (typeof source === 'string') {
        return processAndAdd(source);
      }
      return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = async () => {
          try {
            const result = await processAndAdd(reader.result as string);
            resolve(result);
          } catch (err) {
            reject(err);
          }
        };
        reader.onerror = (err) => reject(err);
        reader.readAsDataURL(source);
      });
    }

    // Open file picker dialog
    return new Promise((resolve, reject) => {
      const input = document.createElement('input');
      input.type = 'file';
      input.accept = 'image/*';
      input.style.display = 'none';

      input.onchange = async () => {
        const file = input.files?.[0];
        if (!file) {
          resolve(undefined);
          return;
        }

        try {
          const reader = new FileReader();
          reader.onload = async () => {
            try {
              const result = await processAndAdd(reader.result as string);
              resolve(result);
            } catch (err) {
              reject(err);
            }
          };
          reader.readAsDataURL(file);
        } catch (err) {
          reject(err);
        } finally {
          document.body.removeChild(input);
        }
      };

      input.onerror = (err) => {
        document.body.removeChild(input);
        reject(err);
      };

      document.body.appendChild(input);
      input.click();
    });
  }

  /**
   * Clears all canvas elements and saves history.
   */
  public clearCanvas(): void {
    this.canvas.clear();
    const historyCanvas = this.canvas as any;
    if (typeof historyCanvas.clearHistory === 'function') {
      historyCanvas.clearHistory();
    }
    this.clearLocalStorage();
  }

  public applyTool(tool: ToolType): void {
    // If previous tool was panzoom, detach window listeners cleanly
    if (this.canvas.freeDrawingBrush instanceof PanZoomBrush) {
      this.canvas.freeDrawingBrush.detachListeners();
    }
    if ((this.canvas.freeDrawingBrush as any)?.detachListeners) {
      (this.canvas.freeDrawingBrush as any).detachListeners();
    }

    // If an IText object is currently being edited, exit editing mode cleanly
    const activeObj = this.canvas.getActiveObject() as any;
    if (activeObj && typeof activeObj.exitEditing === 'function' && activeObj.isEditing) {
      activeObj.exitEditing();
    }

    if (tool === 'selection') {
      this.canvas.isDrawingMode = false;
      this.canvas.selection = true;
      this.setObjectsSelectable(true);
      this.canvas.defaultCursor = CURSOR_MAP.default;
      this.canvas.hoverCursor = CURSOR_MAP.move;
      this.canvas.freeDrawingCursor = CURSOR_MAP.default;
      this.canvas.setCursor(CURSOR_MAP.default);
      this.canvas.renderAll();
      return;
    }

    const factory = this.toolRegistry.get(tool);

    if (factory) {
      this.canvas.isDrawingMode = true;
      this.canvas.selection = false;
      this.canvas.discardActiveObject();
      this.setObjectsSelectable(false);

      const brush = factory(this.canvas);
      if (brush instanceof PanZoomBrush) {
        brush.finite = this.finite;
      }
      this.syncBrushStyle(brush);
      this.canvas.freeDrawingBrush = brush;

      if (tool === 'eraser') {
        const customBrush = brush as any;
        if (typeof customBrush.on === 'function') {
          customBrush.on('end', async (_e: any) => {
            this.canvas.saveHistory();
          });
        }
      }

      if (tool === 'panzoom') {
        this.canvas.defaultCursor = CURSOR_MAP.grab;
        this.canvas.hoverCursor = CURSOR_MAP.grab;
        this.canvas.freeDrawingCursor = CURSOR_MAP.grab;
      } else if (tool === 'freedraw') {
        this.canvas.defaultCursor = CURSOR_MAP.pencil;
        this.canvas.hoverCursor = CURSOR_MAP.pencil;
        this.canvas.freeDrawingCursor = CURSOR_MAP.pencil;
      } else if (tool === 'magic-eraser') {
        const c = CURSOR_MAP.magicEraser || CURSOR_MAP.eraser;
        this.canvas.defaultCursor = c;
        this.canvas.hoverCursor = c;
        this.canvas.freeDrawingCursor = c;
      } else if (tool === 'eraser') {
        const dynamicEraser = getEraserCursorForWidth(this.style.width);
        this.canvas.defaultCursor = dynamicEraser;
        this.canvas.hoverCursor = dynamicEraser;
        this.canvas.freeDrawingCursor = dynamicEraser;
        this.canvas.setCursor(dynamicEraser);
      } else if (tool === 'text') {
        this.canvas.defaultCursor = CURSOR_MAP.text;
        this.canvas.hoverCursor = CURSOR_MAP.text;
        this.canvas.freeDrawingCursor = CURSOR_MAP.text;
      } else {
        // Geometric shapes (rect, circle, arrow, line, diamond, triangle, star)
        this.canvas.defaultCursor = CURSOR_MAP.shape;
        this.canvas.hoverCursor = CURSOR_MAP.shape;
        this.canvas.freeDrawingCursor = CURSOR_MAP.shape;
      }
    } else {
      // Fallback to selection
      this.canvas.isDrawingMode = false;
      this.canvas.selection = true;
      this.setObjectsSelectable(true);
      this.canvas.defaultCursor = CURSOR_MAP.default;
      this.canvas.hoverCursor = CURSOR_MAP.move;
    }

    this.canvas.renderAll();
  }

  // --- History (Undo / Redo) APIs ---

  public undo(): Promise<void> {
    return this.canvas.undo();
  }

  public redo(): Promise<void> {
    return this.canvas.redo();
  }

  public canUndo(): boolean {
    return this.canvas.canUndo();
  }

  public canRedo(): boolean {
    return this.canvas.canRedo();
  }

  // --- Zoom APIs ---

  public zoomIn(factor = 1.2): void {
    const current = this.canvas.getZoom();
    const newZoom = Math.min(this.maxZoom, current * factor);
    const center = new Point(
      (this.canvas.getWidth() || 800) / 2,
      (this.canvas.getHeight() || 600) / 2
    );
    this.canvas.zoomToPoint(center, newZoom);
    if (this.finite) {
      this.clampViewportBounds();
    }
    this.canvas.fire('zoom:change' as any, { zoom: newZoom });
  }

  public zoomOut(factor = 0.8): void {
    const current = this.canvas.getZoom();
    const effectiveMinZoom = this.finite ? Math.max(1.0, this.minZoom) : this.minZoom;
    const newZoom = Math.max(effectiveMinZoom, current * factor);
    const center = new Point(
      (this.canvas.getWidth() || 800) / 2,
      (this.canvas.getHeight() || 600) / 2
    );
    this.canvas.zoomToPoint(center, newZoom);
    if (this.finite) {
      this.clampViewportBounds();
    }
    this.canvas.fire('zoom:change' as any, { zoom: newZoom });
  }

  public resetZoom(): void {
    this.canvas.setViewportTransform([1, 0, 0, 1, 0, 0]);
    this.canvas.renderAll();
    this.canvas.fire('zoom:change' as any, { zoom: 1 });
  }

  public getZoom(): number {
    return this.canvas.getZoom();
  }

  private syncBrushStyle(brush?: BaseBrush | null): void {
    if (!brush) return;
    brush.color = this.style.color;
    brush.width = this.style.width;

    if ('fill' in brush) {
      (brush as BaseShapeBrush).fill = this.style.fill;
    }
  }

  private setObjectsSelectable(selectable: boolean): void {
    this.canvas.forEachObject((obj) => {
      obj.selectable = selectable;
      obj.evented = selectable;
    });
  }

  public destroy(): void {
    if (this.saveTimeout) {
      clearTimeout(this.saveTimeout);
    }
    this.canvas._historyDispose();
    this.canvas.dispose();
  }
}
