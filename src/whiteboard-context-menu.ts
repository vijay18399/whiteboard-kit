import { LitElement, html, css } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';

export interface ContextMenuItem {
  id: string;
  label: string;
  icon?: string;
  shortcut?: string;
  danger?: boolean;
  divider?: boolean;
  action?: () => void;
}

@customElement('whiteboard-context-menu')
export class WhiteboardContextMenu extends LitElement {
  static styles = css`
    :host {
      display: block;
      position: absolute;
      z-index: 1000;
      pointer-events: none;
    }

    :host([open]) {
      pointer-events: auto;
    }

    .menu-container {
      position: fixed;
      min-width: 190px;
      padding: 5px;
      background: rgba(255, 255, 255, 0.95);
      backdrop-filter: blur(16px);
      -webkit-backdrop-filter: blur(16px);
      border: 1px solid rgba(0, 0, 0, 0.1);
      border-radius: 10px;
      box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.15), 0 4px 10px -2px rgba(0, 0, 0, 0.08);
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
      font-size: 13px;
      user-select: none;
      animation: menuPop 0.12s cubic-bezier(0.16, 1, 0.3, 1);
    }

    @keyframes menuPop {
      0% {
        opacity: 0;
        transform: scale(0.96) translateY(-4px);
      }
      100% {
        opacity: 1;
        transform: scale(1) translateY(0);
      }
    }

    .menu-item {
      display: flex;
      align-items: center;
      justify-content: space-between;
      width: 100%;
      box-sizing: border-box;
      padding: 6px 10px;
      border: none;
      background: transparent;
      border-radius: 6px;
      color: #1e1e1e;
      cursor: pointer;
      text-align: left;
      transition: background 0.1s ease, color 0.1s ease;
    }

    .menu-item:hover {
      background: #2563eb;
      color: #ffffff;
    }

    .menu-item:hover .item-shortcut {
      color: rgba(255, 255, 255, 0.8);
    }

    .menu-item.danger {
      color: #dc2626;
    }

    .menu-item.danger:hover {
      background: #ef4444;
      color: #ffffff;
    }

    .item-left {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .item-icon {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 15px;
      height: 15px;
      flex-shrink: 0;
    }

    .item-icon svg {
      width: 14px;
      height: 14px;
    }

    .item-label {
      font-weight: 500;
      white-space: nowrap;
    }

    .item-shortcut {
      font-size: 11px;
      color: #8e8e93;
      margin-left: 12px;
    }

    .menu-divider {
      height: 1px;
      background: rgba(0, 0, 0, 0.08);
      margin: 4px 2px;
    }
  `;

  @property({ type: Boolean, reflect: true }) open = false;
  @property({ type: Number }) x = 0;
  @property({ type: Number }) y = 0;
  @property({ type: Array }) items: ContextMenuItem[] = [];

  @state() private menuLeft = 0;
  @state() private menuTop = 0;

  private onGlobalClick = (_e: MouseEvent) => {
    if (this.open) {
      this.close();
    }
  };

  private onGlobalContextMenu = (e: MouseEvent) => {
    // If clicking outside, close
    const rect = this.shadowRoot?.querySelector('.menu-container')?.getBoundingClientRect();
    if (rect) {
      if (
        e.clientX < rect.left ||
        e.clientX > rect.right ||
        e.clientY < rect.top ||
        e.clientY > rect.bottom
      ) {
        this.close();
      }
    }
  };

  connectedCallback() {
    super.connectedCallback();
    window.addEventListener('click', this.onGlobalClick);
    window.addEventListener('contextmenu', this.onGlobalContextMenu);
    window.addEventListener('keydown', this.onKeyDown);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    window.removeEventListener('click', this.onGlobalClick);
    window.removeEventListener('contextmenu', this.onGlobalContextMenu);
    window.removeEventListener('keydown', this.onKeyDown);
  }

  private onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Escape' && this.open) {
      this.close();
    }
  };

  updated(changed: Map<string, any>) {
    if (changed.has('open') || changed.has('x') || changed.has('y')) {
      if (this.open) {
        this.adjustPosition();
      }
    }
  }

  private adjustPosition() {
    const padding = 10;
    const menuWidth = 200;
    const menuHeight = (this.items.length || 5) * 32 + 20;

    let posX = this.x;
    let posY = this.y;

    if (posX + menuWidth > window.innerWidth - padding) {
      posX = Math.max(padding, window.innerWidth - menuWidth - padding);
    }
    if (posY + menuHeight > window.innerHeight - padding) {
      posY = Math.max(padding, window.innerHeight - menuHeight - padding);
    }

    this.menuLeft = posX;
    this.menuTop = posY;
  }

  public show(x: number, y: number, items?: ContextMenuItem[]) {
    this.x = x;
    this.y = y;
    if (items) {
      this.items = items;
    }
    this.open = true;
  }

  public close() {
    this.open = false;
    this.dispatchEvent(new CustomEvent('context-menu-close', { bubbles: true, composed: true }));
  }

  private handleItemClick(item: ContextMenuItem, e: MouseEvent) {
    e.stopPropagation();
    this.close();

    if (item.action) {
      item.action();
    }

    this.dispatchEvent(
      new CustomEvent('context-menu-select', {
        detail: { item },
        bubbles: true,
        composed: true
      })
    );
  }

  render() {
    if (!this.open) {
      return html``;
    }

    return html`
      <div
        class="menu-container"
        style="left: ${this.menuLeft}px; top: ${this.menuTop}px;"
        @click=${(e: MouseEvent) => e.stopPropagation()}
        @contextmenu=${(e: MouseEvent) => {
          e.preventDefault();
          e.stopPropagation();
        }}
      >
        ${this.items.map((item) => {
          if (item.divider) {
            return html`<div class="menu-divider"></div>`;
          }

          return html`
            <button
              class="menu-item ${item.danger ? 'danger' : ''}"
              @click=${(e: MouseEvent) => this.handleItemClick(item, e)}
            >
              <div class="item-left">
                ${item.icon
                  ? html`<span class="item-icon">${this.renderIcon(item.icon)}</span>`
                  : ''}
                <span class="item-label">${item.label}</span>
              </div>
              ${item.shortcut
                ? html`<span class="item-shortcut">${item.shortcut}</span>`
                : ''}
            </button>
          `;
        })}
      </div>
    `;
  }

  private renderIcon(icon: string) {
    switch (icon) {
      case 'copy':
        return html`
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <rect width="13" height="13" x="9" y="9" rx="2" ry="2"/>
            <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
          </svg>
        `;
      case 'paste':
        return html`
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/>
            <rect width="8" height="4" x="8" y="2" rx="1" ry="1"/>
          </svg>
        `;
      case 'duplicate':
        return html`
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <rect x="8" y="8" width="12" height="12" rx="2"/>
            <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>
          </svg>
        `;
      case 'bring-forward':
        return html`
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <polygon points="12 2 2 7 12 12 22 7 12 2"/>
            <polyline points="2 17 12 22 22 17"/>
            <polyline points="2 12 12 17 22 12"/>
          </svg>
        `;
      case 'send-backward':
        return html`
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <polygon points="12 2 2 7 12 12 22 7 12 2"/>
            <polyline points="2 12 12 17 22 12"/>
          </svg>
        `;
      case 'delete':
        return html`
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="3 6 5 6 21 6"/>
            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
          </svg>
        `;
      case 'select-all':
        return html`
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M3 3h4M17 3h4M3 21h4M17 21h4M3 9v6M21 9v6"/>
          </svg>
        `;
      case 'snap':
        return html`
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/>
            <circle cx="12" cy="13" r="4"/>
          </svg>
        `;
      case 'export':
        return html`
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
            <polyline points="7 10 12 15 17 10"/>
            <line x1="12" y1="15" x2="12" y2="3"/>
          </svg>
        `;
      case 'import':
        return html`
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
            <polyline points="17 8 12 3 7 8"/>
            <line x1="12" y1="3" x2="12" y2="15"/>
          </svg>
        `;
      case 'clear':
        return html`
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="12" r="10"/>
            <line x1="4.93" y1="4.93" x2="19.07" y2="19.07"/>
          </svg>
        `;
      default:
        return html``;
    }
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'whiteboard-context-menu': WhiteboardContextMenu;
  }
}

