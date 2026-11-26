import { LitElement, html, css } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import type { WhiteboardController } from './whiteboard-controller.js';

@customElement('whiteboard-control-panel')
export class WhiteboardControlPanel extends LitElement {
  static styles = css`
    :host {
      display: inline-flex;
      align-items: center;
      user-select: none;
      font-family: -apple-system, BlinkMacSystemFont, 'SF Pro Text', system-ui, sans-serif;
      -webkit-font-smoothing: antialiased;
      z-index: 100;
    }

    .control-container {
      display: inline-flex;
      align-items: center;
      gap: 3px;
      padding: 3px 5px;
      background: rgba(255, 255, 255, 0.9);
      backdrop-filter: blur(20px) saturate(180%);
      -webkit-backdrop-filter: blur(20px) saturate(180%);
      border: 1px solid rgba(0, 0, 0, 0.08);
      border-radius: 9px;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.06), 0 4px 12px rgba(0, 0, 0, 0.04);
    }

    .ctrl-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-width: 28px;
      height: 28px;
      padding: 0 5px;
      background: transparent;
      border: none;
      border-radius: 6px;
      color: #3a3a3c;
      cursor: pointer;
      font-size: 11.5px;
      font-weight: 500;
      transition: all 0.14s ease;
      outline: none;
    }

    .ctrl-btn:hover:not(:disabled) {
      background: #f1f3f5;
      color: #000000;
    }

    .ctrl-btn:active:not(:disabled) {
      transform: scale(0.96);
    }

    .ctrl-btn:disabled {
      opacity: 0.35;
      cursor: not-allowed;
    }

    .ctrl-icon {
      width: 14px;
      height: 14px;
      stroke-width: 2.2;
    }

    .divider {
      width: 1px;
      height: 16px;
      background: rgba(0, 0, 0, 0.08);
      margin: 0 2px;
    }

    .zoom-indicator {
      font-size: 11px;
      font-weight: 600;
      font-variant-numeric: tabular-nums;
      color: #48484a;
      min-width: 38px;
      text-align: center;
      cursor: pointer;
      padding: 0 4px;
      border-radius: 4px;
      height: 28px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      background: transparent;
      border: none;
    }

    .zoom-indicator:hover {
      background: #f1f3f5;
      color: #000000;
    }
  `;

  @property({ type: Boolean }) canUndo = false;
  @property({ type: Boolean }) canRedo = false;
  @property({ type: Number }) zoom = 1;

  @property({ attribute: false }) controller?: WhiteboardController;

  private onHistoryChange = (e: any) => {
    this.canUndo = e.canUndo;
    this.canRedo = e.canRedo;
  };

  private onZoomChange = (e: any) => {
    this.zoom = e.zoom;
  };

  connectedCallback() {
    super.connectedCallback();
    this.bindController();
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this.unbindController();
  }

  updated(changedProps: Map<string, any>) {
    if (changedProps.has('controller')) {
      this.unbindController();
      this.bindController();
    }
  }

  private bindController() {
    if (!this.controller) return;
    const canvas = this.controller.getCanvas();
    if (!canvas) return;

    this.canUndo = this.controller.canUndo();
    this.canRedo = this.controller.canRedo();
    this.zoom = this.controller.getZoom();

    canvas.on('history:change' as any, this.onHistoryChange);
    canvas.on('zoom:change' as any, this.onZoomChange);
  }

  private unbindController() {
    if (!this.controller) return;
    const canvas = this.controller.getCanvas();
    if (!canvas) return;

    canvas.off('history:change' as any, this.onHistoryChange);
    canvas.off('zoom:change' as any, this.onZoomChange);
  }

  private handleUndo() {
    if (this.controller) {
      this.controller.undo();
    }
    this.dispatchEvent(new CustomEvent('undo', { bubbles: true, composed: true }));
  }

  private handleRedo() {
    if (this.controller) {
      this.controller.redo();
    }
    this.dispatchEvent(new CustomEvent('redo', { bubbles: true, composed: true }));
  }

  private handleZoomOut() {
    if (this.controller) {
      this.controller.zoomOut();
      this.zoom = this.controller.getZoom();
    }
    this.dispatchEvent(new CustomEvent('zoom-out', { detail: { zoom: this.zoom }, bubbles: true, composed: true }));
  }

  private handleZoomIn() {
    if (this.controller) {
      this.controller.zoomIn();
      this.zoom = this.controller.getZoom();
    }
    this.dispatchEvent(new CustomEvent('zoom-in', { detail: { zoom: this.zoom }, bubbles: true, composed: true }));
  }

  private handleResetZoom() {
    if (this.controller) {
      this.controller.resetZoom();
      this.zoom = 1;
    }
    this.dispatchEvent(new CustomEvent('zoom-reset', { bubbles: true, composed: true }));
  }

  render() {
    const zoomPercent = Math.round(this.zoom * 100);

    return html`
      <div class="control-container" role="toolbar" aria-label="Canvas controls">
        <!-- Undo Button -->
        <button
          class="ctrl-btn"
          ?disabled=${!this.canUndo}
          @click=${this.handleUndo}
          title="Undo (Ctrl+Z)"
          aria-label="Undo"
        >
          <svg class="ctrl-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
            <path d="M3 7v6h6"/>
            <path d="M21 17a9 9 0 0 0-9-9 9 9 0 0 0-6 2.3L3 13"/>
          </svg>
        </button>

        <!-- Redo Button -->
        <button
          class="ctrl-btn"
          ?disabled=${!this.canRedo}
          @click=${this.handleRedo}
          title="Redo (Ctrl+Y)"
          aria-label="Redo"
        >
          <svg class="ctrl-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
            <path d="M21 7v6h-6"/>
            <path d="M3 17a9 9 0 0 1 9-9 9 9 0 0 1 6 2.3l3 2.7"/>
          </svg>
        </button>

        <div class="divider"></div>

        <!-- Zoom Out Button -->
        <button
          class="ctrl-btn"
          @click=${this.handleZoomOut}
          title="Zoom Out (-)"
          aria-label="Zoom out"
        >
          <svg class="ctrl-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
            <line x1="5" y1="12" x2="19" y2="12"></line>
          </svg>
        </button>

        <!-- Zoom Percent Display / Reset Button -->
        <button
          class="zoom-indicator"
          @click=${this.handleResetZoom}
          title="Reset Zoom to 100%"
          aria-label="Reset zoom"
        >
          ${zoomPercent}%
        </button>

        <!-- Zoom In Button -->
        <button
          class="ctrl-btn"
          @click=${this.handleZoomIn}
          title="Zoom In (+)"
          aria-label="Zoom in"
        >
          <svg class="ctrl-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
            <line x1="12" y1="5" x2="12" y2="19"></line>
            <line x1="5" y1="12" x2="19" y2="12"></line>
          </svg>
        </button>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'whiteboard-control-panel': WhiteboardControlPanel;
  }
}

