import { LitElement, html, css } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import type { Canvas } from 'fabric';
import { WhiteboardController } from './whiteboard-controller.js';
import type { ToolType } from './types.js';
import './whiteboard-context-menu.js';
import type { WhiteboardContextMenu, ContextMenuItem } from './whiteboard-context-menu.js';

@customElement('whiteboard-element')
export class WhiteboardElement extends LitElement {
  static styles = css`
    :host {
      display: block;
      width: 100%;
      height: 100%;
      position: relative;
      background-color: transparent;
      overflow: hidden;
    }

    .canvas-wrapper {
      width: 100%;
      height: 100%;
      position: relative;
    }

    canvas {
      display: block;
    }
  `;

  @property({ type: Number }) width = 800;
  @property({ type: Number }) height = 600;

  /**
   * Current active tool.
   */
  @property({ type: String, attribute: 'active-tool' }) activeTool: ToolType = 'selection';

  /**
   * Enable or disable right-click context menu
   */
  @property({ type: Boolean, attribute: 'enable-context-menu' }) enableContextMenu = true;

  /**
   * Enable or disable global keyboard shortcuts (tool keys, Undo/Redo, Copy, Delete)
   */
  @property({ type: Boolean, attribute: 'enable-shortcuts' }) enableShortcuts = true;

  /**
   * Automatically persist canvas state to localStorage.
   */
  @property({ type: Boolean, attribute: 'enable-local-storage' }) enableLocalStorage = true;

  /**
   * Custom key for localStorage persistence.
   */
  @property({ type: String, attribute: 'local-storage-key' }) localStorageKey = 'whiteboard-canvas-data';

  /**
   * Restrict canvas to fixed boundaries without panning or zooming.
   */
  @property({ type: Boolean, attribute: 'finite' }) finite = false;

  /**
   * Optional background image URL.
   */
  @property({ type: String, attribute: 'background-image' }) backgroundImage = '';

  private controller?: WhiteboardController;
  private resizeObserver?: ResizeObserver;
  private contextMenuEl?: WhiteboardContextMenu;

  private onToolSelectBound = (e: Event) => {
    const customEvt = e as CustomEvent<{ tool: ToolType }>;
    if (customEvt.detail?.tool) {
      if (customEvt.detail.tool === 'image') {
        this.addImage();
      } else {
        this.setTool(customEvt.detail.tool);
      }
    }
  };

  /**
   * Triggers file picker or loads given image onto canvas, sets it selectable and switches to 'selection' tool.
   */
  public async addImage(source?: string | File | Blob) {
    if (!this.controller) return;
    const img = await this.controller.addImage(source);
    if (img) {
      this.setTool('selection');
      this.dispatchEvent(
        new CustomEvent('tool-change', {
          detail: { tool: 'selection' },
          bubbles: true,
          composed: true
        })
      );
    }
    return img;
  }

  connectedCallback() {
    super.connectedCallback();
    this.addEventListener('tool-select', this.onToolSelectBound);
    window.addEventListener('keydown', this.handleKeyDown);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this.removeEventListener('tool-select', this.onToolSelectBound);
    window.removeEventListener('keydown', this.handleKeyDown);
    this.resizeObserver?.disconnect();
    this.controller?.destroy();
  }

  firstUpdated() {
    const canvasEl = this.renderRoot.querySelector('canvas') as HTMLCanvasElement;
    if (!canvasEl) return;

    const rect = this.getBoundingClientRect();
    const w = rect.width || this.width;
    const h = rect.height || this.height;

    // Initialize controller using WhiteboardConfig
    this.controller = new WhiteboardController({
      container: canvasEl,
      width: w,
      height: h,
      defaultTool: this.activeTool,
      enableLocalStorage: this.enableLocalStorage,
      localStorageKey: this.localStorageKey,
      finite: this.finite,
      backgroundImage: this.backgroundImage || undefined,
      onChange: (dataUrl) => {
        this.dispatchEvent(
          new CustomEvent('canvas-change', {
            detail: { dataUrl },
            bubbles: true,
            composed: true
          })
        );
      }
    });

    // Forward canvas history events as standard DOM CustomEvents for custom toolbars & UIs
    const fabricCanvas = this.controller.getCanvas() as any;
    fabricCanvas.on('history:change', (opt: any) => {
      this.dispatchEvent(
        new CustomEvent('history-change', {
          detail: {
            canUndo: opt?.canUndo ?? this.controller?.canUndo() ?? false,
            canRedo: opt?.canRedo ?? this.controller?.canRedo() ?? false
          },
          bubbles: true,
          composed: true
        })
      );
    });

    this.resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const { width, height } = entry.contentRect;
        // Only auto-resize if explicit width/height style is not set or custom sizing isn't requested
        if (width > 0 && height > 0 && this.controller) {
          const currentW = this.controller.getCanvas()?.getWidth();
          const currentH = this.controller.getCanvas()?.getHeight();
          if (currentW !== Math.round(width) || currentH !== Math.round(height)) {
            this.controller.setDimensions(Math.round(width), Math.round(height));
          }
        }
      }
    });

    this.resizeObserver.observe(this);

    // Setup Context Menu Handler
    this.contextMenuEl = this.renderRoot.querySelector('whiteboard-context-menu') as WhiteboardContextMenu;
    fabricCanvas.on('contextmenu', (opt: any) => {
      if (!this.enableContextMenu) return;
      const e = opt.e as MouseEvent;
      if (!e) return;
      e.preventDefault();
      e.stopPropagation();

      // Context menu is only allowed when 'selection' tool is active
      const currentTool = this.getTool();
      if (currentTool !== 'selection') {
        return;
      }

      // If user right-clicked an object that wasn't selected (and not clicking inside active selection)
      const currentActive = fabricCanvas.getActiveObject() as any;
      const isInsideSelection =
        currentActive &&
        (currentActive === opt.target ||
          (currentActive.type === 'activeSelection' &&
            typeof currentActive.contains === 'function' &&
            currentActive.contains(opt.target)));

      if (opt.target && opt.target.selectable !== false && !isInsideSelection) {
        fabricCanvas.setActiveObject(opt.target);
        fabricCanvas.requestRenderAll();
      }

      const activeObject = fabricCanvas.getActiveObject();
      const menuItems = this.buildContextMenuItems(activeObject);
      if (menuItems.length > 0) {
        this.contextMenuEl?.show(e.clientX, e.clientY, menuItems);
      }
    });
  }

  private buildContextMenuItems(activeObject: any): ContextMenuItem[] {
    if (!this.controller) return [];

    const canvasItems: ContextMenuItem[] = [
      {
        id: 'snap',
        label: 'Snap',
        icon: 'snap',
        action: () => {
          this.controller?.snapCanvas();
        }
      },
      {
        id: 'export-canvas',
        label: 'Export Canvas',
        icon: 'export',
        action: () => {
          this.controller?.exportCanvas();
        }
      },
      {
        id: 'import-canvas',
        label: 'Import Canvas',
        icon: 'import',
        action: () => {
          this.controller?.importCanvas();
        }
      },
      {
        id: 'divider-canvas',
        label: '',
        divider: true
      },
      {
        id: 'clear-canvas',
        label: 'Clear Canvas',
        icon: 'clear',
        danger: true,
        action: () => {
          this.controller?.clearCanvas();
        }
      }
    ];

    if (activeObject) {
      return [
        {
          id: 'copy',
          label: 'Copy',
          icon: 'copy',
          shortcut: 'Ctrl+C',
          action: () => {
            this.controller?.duplicateObject(activeObject);
          }
        },
        {
          id: 'delete',
          label: 'Delete',
          icon: 'delete',
          shortcut: 'Del',
          danger: true,
          action: () => {
            this.controller?.deleteObject(activeObject);
          }
        },
        {
          id: 'divider-selection',
          label: '',
          divider: true
        },
        ...canvasItems
      ];
    }

    return canvasItems;
  }

  private handleKeyDown = (e: KeyboardEvent) => {
    if (!this.enableShortcuts || !this.controller) return;

    // Ignore keyboard shortcuts if the user is typing into an HTML input or text editing in canvas
    const activeEl = document.activeElement as HTMLElement;
    const path = e.composedPath();
    const isTyping = path.some((el) => {
      const node = el as HTMLElement;
      return (
        node.tagName === 'INPUT' ||
        node.tagName === 'TEXTAREA' ||
        node.isContentEditable ||
        (node.shadowRoot && node.shadowRoot.activeElement?.tagName === 'INPUT')
      );
    }) || (activeEl && (activeEl.tagName === 'INPUT' || activeEl.tagName === 'TEXTAREA' || activeEl.isContentEditable));

    if (isTyping) {
      return;
    }

    const canvas = this.controller.getCanvas();
    const activeObj = canvas.getActiveObject() as any;
    if (activeObj && activeObj.isEditing) {
      return;
    }

    const isCtrlOrCmd = e.ctrlKey || e.metaKey;
    const key = e.key.toLowerCase();

    // 1. Undo / Redo Shortcuts (Ctrl+Z, Ctrl+Y, Ctrl+Shift+Z)
    if (isCtrlOrCmd) {
      if (key === 'z') {
        e.preventDefault();
        if (e.shiftKey) {
          this.controller.redo();
        } else {
          this.controller.undo();
        }
        return;
      } else if (key === 'y') {
        e.preventDefault();
        this.controller.redo();
        return;
      } else if (key === 'c') {
        // Ctrl+C: Copy active object(s)
        if (activeObj) {
          e.preventDefault();
          this.controller.copy(activeObj);
        }
        return;
      } else if (key === 'v') {
        // Ctrl+V: Paste copied object(s)
        e.preventDefault();
        this.controller.paste();
        return;
      } else if (key === 'd') {
        // Ctrl+D: Duplicate active object(s)
        if (activeObj) {
          e.preventDefault();
          this.controller.duplicateObject(activeObj);
        }
        return;
      }
    }

    // 2. Delete / Backspace Shortcut
    if (e.key === 'Delete' || e.key === 'Backspace') {
      if (activeObj) {
        e.preventDefault();
        this.controller.deleteObject(activeObj);
      }
      return;
    }
  };

  updated(changedProperties: Map<string, any>) {
    if (changedProperties.has('activeTool') && this.controller) {
      if (this.controller.getTool() !== this.activeTool) {
        this.controller.setTool(this.activeTool);
      }
    }
    if (changedProperties.has('enableLocalStorage') && this.controller) {
      this.controller.setEnableLocalStorage(this.enableLocalStorage);
    }
    if (changedProperties.has('finite') && this.controller) {
      this.controller.setFinite(this.finite);
    }
    if (changedProperties.has('backgroundImage') && this.controller && this.backgroundImage) {
      this.controller.setBackgroundImage(this.backgroundImage);
    }
  }

  /**
   * Directly sets the tool on the controller instance
   */
  public setTool(newTool: ToolType): void {
    if (this.activeTool === newTool) return;
    this.activeTool = newTool;

    if (this.controller) {
      this.controller.setTool(newTool);
    }
  }

  /**
   * Queries the controller directly
   */
  public getTool(): ToolType {
    return this.controller ? this.controller.getTool() : this.activeTool;
  }

  /**
   * Access the controller instance directly
   */
  /**
   * Directly sets the canvas dimensions (width and height).
   */
  public setDimensions(width: number, height: number): void {
    if (this.controller) {
      this.controller.setDimensions(width, height);
    }
  }

  public getController(): WhiteboardController | undefined {
    return this.controller;
  }

  /**
   * Access the Fabric canvas directly via the controller
   */
  public getCanvas(): Canvas | undefined {
    return this.controller?.getCanvas();
  }

  render() {
    return html`
      <div class="canvas-wrapper">
        <canvas></canvas>
        <whiteboard-context-menu></whiteboard-context-menu>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'whiteboard-element': WhiteboardElement;
  }
}
