import { LitElement, html, css } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { TOOL_ICONS } from './tool-icons.js';

export interface ToolbarItem {
  id: string;
  label: string;
  shortcut?: string;
  icon: string;
}

export const DEFAULT_SHAPE_IDS = ['rectangle', 'diamond', 'circle', 'triangle', 'star'];

export const DEFAULT_TOOLBAR_ITEMS: ToolbarItem[] = [
  { id: 'panzoom', label: 'Pan / Zoom canvas', shortcut: 'H', icon: 'panzoom' },
  { id: 'selection', label: 'Selection', shortcut: 'V', icon: 'selection' },
  { id: 'rectangle', label: 'Rectangle', shortcut: 'R', icon: 'rectangle' },
  { id: 'diamond', label: 'Diamond', shortcut: 'D', icon: 'diamond' },
  { id: 'circle', label: 'Circle', shortcut: 'O', icon: 'circle' },
  { id: 'triangle', label: 'Triangle', shortcut: 'G', icon: 'triangle' },
  { id: 'star', label: 'Star', shortcut: 'S', icon: 'star' },
  { id: 'arrow', label: 'Arrow', shortcut: 'A', icon: 'arrow' },
  { id: 'line', label: 'Line', shortcut: 'L', icon: 'line' },
  { id: 'freedraw', label: 'Smooth Pen', shortcut: 'P', icon: 'freedraw' },
  { id: 'text', label: 'Text', shortcut: 'T', icon: 'text' },
  { id: 'eraser', label: 'Pixel Eraser', shortcut: 'E', icon: 'eraser' },
  { id: 'magic-eraser', label: 'Magic Eraser (Object Deletion)', shortcut: 'M', icon: 'magic-eraser' },
  { id: 'image', label: 'Insert Image', shortcut: 'I', icon: 'image' }
];

@customElement('whiteboard-toolbar')
export class WhiteboardToolbar extends LitElement {
  static styles = css`
    :host {
      display: inline-flex;
      align-items: center;
      transition: opacity 0.2s ease, transform 0.2s ease;
      max-width: 95vw;
      box-sizing: border-box;
      position: relative;
      z-index: 100;
    }

    :host([hidden]),
    :host([hide]) {
      display: none !important;
    }

    .toolbar-container {
      display: inline-flex;
      align-items: center;
      gap: 2px;
      padding: 4px;
      background: var(--wb-toolbar-bg, #ffffff);
      border: 1px solid var(--wb-toolbar-border, #e2e8f0);
      border-radius: 10px;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08), 0 1px 3px rgba(0, 0, 0, 0.05);
      user-select: none;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
      overflow-x: auto;
      scrollbar-width: none;
      -webkit-overflow-scrolling: touch;
      max-width: 100%;
      box-sizing: border-box;
    }

    .toolbar-container::-webkit-scrollbar {
      display: none;
    }

    .tool-btn {
      position: relative;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 36px;
      height: 36px;
      flex-shrink: 0;
      border: none;
      background: transparent;
      border-radius: 8px;
      color: var(--wb-tool-color, #495057);
      cursor: pointer;
      transition: all 0.15s ease;
      padding: 0;
      touch-action: manipulation;
    }

    .tool-btn:hover {
      background-color: var(--wb-tool-hover-bg, #f1f3f5);
      color: #1a1a1a;
    }

    .tool-btn.active {
      background-color: var(--wb-tool-active-bg, #e0e7ff);
      color: var(--wb-tool-active-color, #4338ca);
    }

    .shortcut-badge {
      position: absolute;
      bottom: 2px;
      right: 3px;
      font-size: 8px;
      font-weight: 600;
      opacity: 0.6;
      line-height: 1;
    }

    .divider {
      width: 1px;
      height: 22px;
      background-color: #e5e7eb;
      margin: 0 4px;
      flex-shrink: 0;
    }

    /* Shapes dropdown wrapper & popover */
    .shapes-flyout-wrapper {
      position: relative;
      display: inline-flex;
      align-items: center;
      justify-content: center;
    }

    .shape-caret {
      position: absolute;
      bottom: 1px;
      right: 1px;
      width: 7px;
      height: 7px;
      color: currentColor;
      opacity: 0.7;
      pointer-events: none;
    }

    .shapes-popover {
      position: absolute;
      top: calc(100% + 8px);
      left: 50%;
      transform: translateX(-50%);
      background: var(--wb-toolbar-bg, #ffffff);
      border: 1px solid var(--wb-toolbar-border, #e2e8f0);
      border-radius: 10px;
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15), 0 2px 6px rgba(0, 0, 0, 0.05);
      padding: 5px;
      display: flex;
      align-items: center;
      gap: 4px;
      z-index: 250;
      animation: popShapes 0.16s cubic-bezier(0.16, 1, 0.3, 1);
    }

    @keyframes popShapes {
      from {
        opacity: 0;
        transform: translate(-50%, -6px) scale(0.96);
      }
      to {
        opacity: 1;
        transform: translate(-50%, 0) scale(1);
      }
    }

    .shapes-popover .tool-btn {
      width: 34px;
      height: 34px;
    }

    /* Mobile view: compact responsive layout */
    @media (max-width: 768px) {
      :host {
        display: flex;
        width: 100%;
        max-width: 100%;
        padding: 0;
        justify-content: center;
        box-sizing: border-box;
      }

      .toolbar-container {
        width: 100%;
        max-width: 100%;
        display: flex;
        justify-content: space-between;
        padding: 4px 6px;
        gap: 0;
        border-radius: 12px;
        overflow-x: visible;
        box-sizing: border-box;
      }

      .tool-btn {
        width: 32px;
        height: 32px;
        flex: 1 1 0px;
        min-width: 28px;
        max-width: 36px;
        border-radius: 6px;
      }

      .tool-btn svg {
        width: 16px;
        height: 16px;
      }

      /* Hide individual shape tools on mobile — handled via .shapes-flyout-wrapper */
      .desktop-only-shape {
        display: none !important;
      }

      .mobile-shapes-trigger {
        display: inline-flex !important;
      }

      .shortcut-badge {
        display: none;
      }

      .shapes-popover {
        position: fixed;
        bottom: 108px;
        top: auto;
        left: 50%;
        transform: translateX(-50%);
        box-shadow: 0 10px 28px rgba(0, 0, 0, 0.2);
      }
    }

    @media (min-width: 769px) {
      .mobile-shapes-trigger {
        display: none !important;
      }
    }
  `;

  @property({ type: Boolean, reflect: true }) hide = false;
  @property({ type: String }) activeTool = 'selection';
  @property({ type: Array }) tools: ToolbarItem[] = DEFAULT_TOOLBAR_ITEMS;
  @property({ type: Boolean, attribute: 'enable-shortcuts' }) enableShortcuts = true;
  @property({ type: String }) activeShape = 'rectangle';

  @state() private shapesMenuOpen = false;

  connectedCallback() {
    super.connectedCallback();
    window.addEventListener('keydown', this.handleKeyDown);
    window.addEventListener('click', this.handleOutsideClick);
    window.addEventListener('tool-change', this.onExternalToolChange as EventListener);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    window.removeEventListener('keydown', this.handleKeyDown);
    window.removeEventListener('click', this.handleOutsideClick);
    window.removeEventListener('tool-change', this.onExternalToolChange as EventListener);
  }

  private handleOutsideClick = (e: MouseEvent) => {
    const path = e.composedPath();
    if (!path.includes(this)) {
      this.shapesMenuOpen = false;
    }
  };

  private onExternalToolChange = (e: CustomEvent<{ tool: string }>) => {
    if (e.detail?.tool) {
      this.activeTool = e.detail.tool;
      if (DEFAULT_SHAPE_IDS.includes(e.detail.tool)) {
        this.activeShape = e.detail.tool;
      }
    }
  };

  private handleKeyDown = (e: KeyboardEvent) => {
    if (!this.enableShortcuts || this.hide) return;

    // Do not intercept if user is typing in form controls or contentEditable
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

    // Do not intercept modifier key combos (Ctrl, Meta, Alt)
    if (e.ctrlKey || e.metaKey || e.altKey) return;

    const key = e.key.toLowerCase();

    // Match dynamically against this.tools configuration provided by the user
    const matchedTool = this.tools.find(
      (t) => t.shortcut && t.shortcut.toLowerCase() === key
    );

    if (matchedTool) {
      e.preventDefault();
      this.handleToolClick(matchedTool);
    }
  };

  private handleToolClick(tool: ToolbarItem) {
    this.activeTool = tool.id;
    if (DEFAULT_SHAPE_IDS.includes(tool.id)) {
      this.activeShape = tool.id;
    }
    this.shapesMenuOpen = false;
    this.dispatchEvent(
      new CustomEvent('tool-select', {
        detail: {
          tool: tool.id
        },
        bubbles: true,
        composed: true
      })
    );
  }

  private toggleShapesMenu(e: MouseEvent) {
    e.stopPropagation();
    this.shapesMenuOpen = !this.shapesMenuOpen;
  }

  render() {
    if (this.hide) {
      return html``;
    }

    const shapeTools = this.tools.filter((t) => DEFAULT_SHAPE_IDS.includes(t.id));
    const isShapeActive = DEFAULT_SHAPE_IDS.includes(this.activeTool);
    const shapesIconFn = TOOL_ICONS.shapes;

    return html`
      <div class="toolbar-container" role="toolbar" aria-label="Whiteboard tools">
        ${this.tools.map((tool) => {
          const isShape = DEFAULT_SHAPE_IDS.includes(tool.id);

          // If this is the first shape in tools list, render the mobile shapes trigger button
          const isFirstShape = isShape && shapeTools.length > 0 && shapeTools[0].id === tool.id;

          const isActive = this.activeTool === tool.id;
          const iconFn = TOOL_ICONS[tool.icon] || TOOL_ICONS.selection;

          return html`
            ${isFirstShape
              ? html`
                  <div class="shapes-flyout-wrapper mobile-shapes-trigger">
                    <button
                      type="button"
                      class="tool-btn ${isShapeActive ? 'active' : ''}"
                      title="Shapes Menu"
                      aria-label="Shapes Menu"
                      aria-haspopup="true"
                      aria-expanded="${this.shapesMenuOpen}"
                      @click=${(e: MouseEvent) => this.toggleShapesMenu(e)}
                    >
                      ${shapesIconFn ? shapesIconFn() : (TOOL_ICONS.rectangle ? TOOL_ICONS.rectangle() : '')}
                    </button>

                    ${this.shapesMenuOpen
                      ? html`
                          <div class="shapes-popover" role="menu">
                            ${shapeTools.map((st) => {
                              const isStActive = this.activeTool === st.id;
                              const stIconFn = TOOL_ICONS[st.icon] || TOOL_ICONS.rectangle;
                              return html`
                                <button
                                  type="button"
                                  class="tool-btn ${isStActive ? 'active' : ''}"
                                  title="${st.label}"
                                  @click=${() => this.handleToolClick(st)}
                                >
                                  ${stIconFn ? stIconFn() : ''}
                                </button>
                              `;
                            })}
                          </div>
                        `
                      : ''}
                  </div>
                `
              : ''}

            <button
              type="button"
              class="tool-btn ${isShape ? 'desktop-only-shape' : ''} ${isActive ? 'active' : ''}"
              title="${tool.label}${tool.shortcut ? ` — ${tool.shortcut}` : ''}"
              aria-pressed="${isActive}"
              @click=${() => this.handleToolClick(tool)}
            >
              ${iconFn ? iconFn() : ''}
              ${tool.shortcut
                ? html`<span class="shortcut-badge">${tool.shortcut}</span>`
                : ''}
            </button>
          `;
        })}
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'whiteboard-toolbar': WhiteboardToolbar;
  }
}
