import { LitElement, html, css } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import {
  STROKE_COLORS,
  BACKGROUND_COLORS,
  FULL_STROKE_PALETTE,
  FULL_BACKGROUND_PALETTE,
  MATERIAL_STROKE_COLORS,
  MATERIAL_BACKGROUND_COLORS,
  FULL_MATERIAL_STROKE_PALETTE,
  FULL_MATERIAL_BACKGROUND_PALETTE,
  SKETCH_STROKE_COLORS,
  SKETCH_BACKGROUND_COLORS,
  FULL_SKETCH_STROKE_PALETTE,
  FULL_SKETCH_BACKGROUND_PALETTE,
  DEFAULT_FONTS,
  type FontOption,
  type StrokeStyleChangeEventDetail
} from './style-types.js';

@customElement('whiteboard-stylebar')
export class WhiteboardStylebar extends LitElement {
  static styles = css`
    :host {
      display: inline-block;
      position: relative;
      font-family: -apple-system, BlinkMacSystemFont, 'SF Pro Text', system-ui, sans-serif;
      -webkit-font-smoothing: antialiased;
      user-select: none;
      z-index: 100;
    }

    /* Cute frosted glass trigger */
    .menu-btn {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 34px;
      height: 34px;
      background: rgba(255, 255, 255, 0.9);
      backdrop-filter: blur(20px) saturate(180%);
      -webkit-backdrop-filter: blur(20px) saturate(180%);
      border: 1px solid rgba(0, 0, 0, 0.08);
      border-radius: 9px;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.06);
      cursor: pointer;
      color: #3a3a3c;
      transition: all 0.16s ease;
      outline: none;
      padding: 0;
    }

    .menu-btn:hover {
      background: #ffffff;
      color: #000000;
      transform: translateY(-0.5px);
      box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);
    }

    .menu-btn.open {
      background: #ffffff;
      color: #007aff;
      border-color: rgba(0, 122, 255, 0.35);
      box-shadow: 0 0 0 2.5px rgba(0, 122, 255, 0.15);
    }

    .hamburger-icon {
      width: 15px;
      height: 15px;
      stroke-width: 2.2;
    }

    /* Cute, petite floating inspector card */
    .style-panel {
      position: absolute;
      top: calc(100% + 6px);
      left: 0;
      width: 220px;
      background: rgba(255, 255, 255, 0.94);
      backdrop-filter: blur(25px) saturate(180%);
      -webkit-backdrop-filter: blur(25px) saturate(180%);
      border: 1px solid rgba(0, 0, 0, 0.08);
      border-radius: 12px;
      box-shadow: 
        0 10px 24px -3px rgba(0, 0, 0, 0.12),
        0 2px 6px rgba(0, 0, 0, 0.04);
      padding: 8px;
      display: flex;
      flex-direction: column;
      gap: 8px;
      animation: popCute 0.18s cubic-bezier(0.16, 1, 0.3, 1);
    }

    @keyframes popCute {
      from {
        opacity: 0;
        transform: translateY(-4px) scale(0.96);
      }
      to {
        opacity: 1;
        transform: translateY(0) scale(1);
      }
    }

    .section-title {
      font-size: 9.5px;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.04em;
      color: #8e8e93;
      margin-bottom: 3px;
    }

    /* 9-item grid: 8 preset swatches + 1 custom popup trigger */
    .swatch-grid {
      display: grid;
      grid-template-columns: repeat(9, 1fr);
      gap: 3px;
    }

    .swatch-btn {
      width: 20px;
      height: 20px;
      border-radius: 4px;
      border: 1px solid rgba(0, 0, 0, 0.15);
      cursor: pointer;
      padding: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all 0.14s ease;
      position: relative;
    }

    .swatch-btn:hover {
      transform: translateY(-1px);
    }

    .swatch-btn.active {
      box-shadow: 0 0 0 2px #FFFFFF, 0 0 0 3.5px #4F46E5;
      z-index: 2;
    }

    .swatch-btn.transparent-swatch {
      background:
        linear-gradient(45deg, #e0e0e0 25%, transparent 25%),
        linear-gradient(-45deg, #e0e0e0 25%, transparent 25%),
        linear-gradient(45deg, transparent 75%, #e0e0e0 75%),
        linear-gradient(-45deg, transparent 75%, #e0e0e0 75%);
      background-size: 6px 6px;
      background-position: 0 0, 0 3px, 3px -3px, -3px 0px;
    }

    .swatch-btn svg {
      display: none;
    }

    /* 9th Custom Palette Trigger Swatch */
    .palette-trigger-btn {
      position: relative;
    }

    .palette-trigger-btn .custom-color-indicator {
      width: 100%;
      height: 100%;
      border-radius: 3px;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    /* Popup Popover for Full Palette */
    .palette-popover {
      position: absolute;
      left: calc(100% + 8px);
      top: 0;
      width: 196px;
      background: #ffffff;
      border: 1px solid rgba(0, 0, 0, 0.12);
      border-radius: 10px;
      box-shadow: 0 12px 28px rgba(0, 0, 0, 0.15), 0 4px 10px rgba(0, 0, 0, 0.06);
      padding: 10px;
      z-index: 200;
      display: flex;
      flex-direction: column;
      gap: 8px;
      animation: popCute 0.15s cubic-bezier(0.16, 1, 0.3, 1);
    }

    .popover-grid {
      display: grid;
      grid-template-columns: repeat(6, 1fr);
      gap: 4px;
    }

    .popover-grid .swatch-btn {
      width: 24px;
      height: 24px;
      border-radius: 4px;
    }

    .popover-hex-row {
      display: flex;
      align-items: center;
      gap: 6px;
      padding-top: 6px;
      border-top: 1px solid #f1f3f5;
    }

    .hex-input-group {
      display: flex;
      align-items: center;
      flex: 1;
      height: 26px;
      background: #f8f9fa;
      border: 1px solid #ced4da;
      border-radius: 6px;
      padding: 0 6px;
      font-size: 11px;
      font-family: ui-monospace, Menlo, monospace;
      color: #343a40;
    }

    .hex-input-group span {
      color: #868e96;
      margin-right: 2px;
    }

    .hex-input-group input {
      border: none;
      background: transparent;
      outline: none;
      width: 100%;
      font-family: inherit;
      font-size: inherit;
      color: inherit;
      text-transform: uppercase;
    }

    .native-color-label {
      position: relative;
      width: 26px;
      height: 26px;
      border-radius: 6px;
      border: 1px solid rgba(0, 0, 0, 0.15);
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      overflow: hidden;
      background: conic-gradient(from 180deg at 50% 50%, #FF0000 0deg, #FFFF00 60deg, #00FF00 120deg, #00FFFF 180deg, #0000FF 240deg, #FF00FF 300deg, #FF0000 360deg);
    }

    .native-color-label input[type='color'] {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      opacity: 0;
      cursor: pointer;
    }

    /* Segmented Control for Stroke Width */
    .segmented-control {
      display: flex;
      background: rgba(118, 118, 128, 0.12);
      border-radius: 7px;
      padding: 2px;
      gap: 2px;
    }

    .segment-btn {
      flex: 1;
      height: 22px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: transparent;
      border: none;
      border-radius: 5px;
      cursor: pointer;
      padding: 0;
      transition: all 0.15s ease;
      color: #636366;
    }

    .segment-btn.active {
      background: #ffffff;
      color: #000000;
      box-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
    }

    .stroke-dot {
      background: currentColor;
      border-radius: 50%;
    }

    /* Cupertino select */
    .select-wrapper {
      position: relative;
    }

    .mac-select {
      width: 100%;
      height: 24px;
      padding: 0 18px 0 6px;
      border: 1px solid rgba(0, 0, 0, 0.1);
      border-radius: 6px;
      background: #ffffff;
      font-size: 11px;
      font-weight: 500;
      color: #1d1d1f;
      cursor: pointer;
      outline: none;
      appearance: none;
      -webkit-appearance: none;
    }

    .select-chevron {
      position: absolute;
      right: 6px;
      top: 50%;
      transform: translateY(-50%);
      pointer-events: none;
      width: 10px;
      height: 10px;
      color: #8e8e93;
    }
    @media (max-width: 768px) {
      .style-panel {
        max-width: calc(100vw - 24px);
        box-sizing: border-box;
      }

      .palette-popover {
        left: 0;
        top: calc(100% + 6px);
        max-width: calc(100vw - 32px);
      }
    }
  `;

  @property({ type: String }) color = '#212121';
  @property({ type: String }) fill = 'transparent';
  @property({ type: Number }) strokeWidth = 5;
  @property({ type: String }) fontFamily = '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
  @property({ type: String, attribute: 'color-theme' }) colorTheme: 'material' | 'sketch' | 'custom' = 'material';
  @property({ type: Array }) palette: string[] = STROKE_COLORS;
  @property({ type: Array }) bgPalette: string[] = BACKGROUND_COLORS;
  @property({ type: Array }) fullPalette: string[] = FULL_STROKE_PALETTE;
  @property({ type: Array }) fullBgPalette: string[] = FULL_BACKGROUND_PALETTE;
  @property({ type: Array }) fonts: FontOption[] = DEFAULT_FONTS;

  @property({ type: Boolean, reflect: true }) isOpen = true;
  @property({ type: Boolean }) strokePopoverOpen = false;
  @property({ type: Boolean }) bgPopoverOpen = false;

  private toggleMenu(e: MouseEvent) {
    e.stopPropagation();
    this.isOpen = !this.isOpen;
    if (!this.isOpen) {
      this.strokePopoverOpen = false;
      this.bgPopoverOpen = false;
    }
  }

  private toggleStrokePopover(e: MouseEvent) {
    e.stopPropagation();
    this.strokePopoverOpen = !this.strokePopoverOpen;
    this.bgPopoverOpen = false;
  }

  private toggleBgPopover(e: MouseEvent) {
    e.stopPropagation();
    this.bgPopoverOpen = !this.bgPopoverOpen;
    this.strokePopoverOpen = false;
  }

  private selectColor(color: string) {
    this.color = color;
    this.strokePopoverOpen = false;
    this.dispatchStyleChange();
  }

  private selectFill(fill: string) {
    this.fill = fill;
    this.bgPopoverOpen = false;
    this.dispatchStyleChange();
  }

  private handleCustomStrokeColor(e: Event) {
    const val = (e.target as HTMLInputElement).value;
    this.color = val;
    this.dispatchStyleChange();
  }

  private handleCustomFillColor(e: Event) {
    const val = (e.target as HTMLInputElement).value;
    this.fill = val;
    this.dispatchStyleChange();
  }

  private handleHexStrokeInput(e: Event) {
    const input = e.target as HTMLInputElement;
    const raw = input.value.trim().replace(/^#/, '');

    // Strictly apply only when exactly 6 valid hex characters are entered
    if (raw.length === 6 && /^[0-9A-Fa-f]{6}$/.test(raw)) {
      this.color = `#${raw}`;
      this.dispatchStyleChange();
    }
  }

  private handleHexFillInput(e: Event) {
    const input = e.target as HTMLInputElement;
    const raw = input.value.trim().replace(/^#/, '');

    // Strictly apply only when exactly 6 valid hex characters are entered
    if (raw.length === 6 && /^[0-9A-Fa-f]{6}$/.test(raw)) {
      this.fill = `#${raw}`;
      this.dispatchStyleChange();
    }
  }

  connectedCallback() {
    super.connectedCallback();
    window.addEventListener('click', this.handleOutsideClick);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    window.removeEventListener('click', this.handleOutsideClick);
  }

  private handleOutsideClick = (e: MouseEvent) => {
    const path = e.composedPath();
    if (!path.includes(this)) {
      this.strokePopoverOpen = false;
      this.bgPopoverOpen = false;
    }
  };

  updated(changedProperties: Map<string, any>) {
    if (changedProperties.has('colorTheme')) {
      this.applyTheme(this.colorTheme);
    }
  }

  public applyTheme(theme: 'material' | 'sketch' | 'custom') {
    if (theme === 'material') {
      this.palette = MATERIAL_STROKE_COLORS;
      this.bgPalette = MATERIAL_BACKGROUND_COLORS;
      this.fullPalette = FULL_MATERIAL_STROKE_PALETTE;
      this.fullBgPalette = FULL_MATERIAL_BACKGROUND_PALETTE;
      if (!this.palette.includes(this.color)) {
        this.color = MATERIAL_STROKE_COLORS[0];
      }
    } else if (theme === 'sketch') {
      this.palette = SKETCH_STROKE_COLORS;
      this.bgPalette = SKETCH_BACKGROUND_COLORS;
      this.fullPalette = FULL_SKETCH_STROKE_PALETTE;
      this.fullBgPalette = FULL_SKETCH_BACKGROUND_PALETTE;
      if (!this.palette.includes(this.color)) {
        this.color = SKETCH_STROKE_COLORS[0];
      }
    }
    this.dispatchStyleChange();
  }

  private handleStrokeChange(val: number) {
    this.strokeWidth = val;
    this.dispatchStyleChange();
  }

  private handleFontChange(e: Event) {
    const font = (e.target as HTMLSelectElement).value;
    this.fontFamily = font;
    this.dispatchStyleChange();
  }

  private dispatchStyleChange() {
    const detail: StrokeStyleChangeEventDetail = {
      color: this.color,
      fill: this.fill,
      strokeWidth: this.strokeWidth,
      fontFamily: this.fontFamily
    };
    this.dispatchEvent(
      new CustomEvent('style-change', {
        detail,
        bubbles: true,
        composed: true
      })
    );
  }

  render() {
    return html`
      <!-- Cute macOS menu button -->
      <button
        class="menu-btn ${this.isOpen ? 'open' : ''}"
        @click=${this.toggleMenu}
        title="Toggle Style Panel"
        aria-expanded="${this.isOpen}"
      >
        <svg class="hamburger-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
          <line x1="4" y1="12" x2="20" y2="12"></line>
          <line x1="4" y1="6.5" x2="20" y2="6.5"></line>
          <line x1="4" y1="17.5" x2="20" y2="17.5"></line>
        </svg>
      </button>

      <!-- Small, cute, compact inspector panel -->
      ${this.isOpen
        ? html`
            <div class="style-panel" @click=${(e: MouseEvent) => e.stopPropagation()}>
              <!-- 8 Official Palette Swatches + 1 Custom Palette Trigger -->
              <div style="position: relative;">
                <div class="section-title">Color</div>
                <div class="swatch-grid">
                  ${this.palette.map((c) => {
          const isActive = c.toLowerCase() === this.color.toLowerCase();
          const isWhite = c.toLowerCase() === '#ffffff';

          return html`
                      <button
                        class="swatch-btn ${isActive ? 'active' : ''}"
                        style="background: ${c};"
                        @click=${() => this.selectColor(c)}
                        title="${c}"
                      >
                        <svg viewBox="0 0 24 24" fill="none" stroke="${isWhite ? '#000000' : '#ffffff'}">
                          <polyline points="20 6 9 17 4 12"/>
                        </svg>
                      </button>
                    `;
        })}
                  <!-- 9th Custom Palette Trigger Square (shows current stroke color) -->
                  <button
                    class="swatch-btn palette-trigger-btn ${!this.palette.some(p => p.toLowerCase() === this.color.toLowerCase()) ? 'active' : ''}"
                    @click=${this.toggleStrokePopover}
                    title="More Colors (${this.color})"
                  >
                    <span
                      class="custom-color-indicator"
                      style="background-color: ${this.color};"
                    >
                      <svg viewBox="0 0 24 24" fill="none" stroke="${this.color.toLowerCase() === '#ffffff' ? '#000000' : '#ffffff'}">
                        <polyline points="20 6 9 17 4 12"/>
                      </svg>
                    </span>
                  </button>
                </div>

                <!-- Extended Stroke Palette Popover -->
                ${this.strokePopoverOpen
            ? html`
                      <div class="palette-popover" @click=${(e: MouseEvent) => e.stopPropagation()}>
                        <div class="popover-grid">
                          ${this.fullPalette.map((c) => {
              const isActive = c.toLowerCase() === this.color.toLowerCase();
              const isWhite = c.toLowerCase() === '#ffffff';
              return html`
                              <button
                                class="swatch-btn ${isActive ? 'active' : ''}"
                                style="background: ${c};"
                                @click=${() => this.selectColor(c)}
                                title="${c}"
                              >
                                <svg viewBox="0 0 24 24" fill="none" stroke="${isWhite ? '#000000' : '#ffffff'}">
                                  <polyline points="20 6 9 17 4 12"/>
                                </svg>
                              </button>
                            `;
            })}
                        </div>
                        <div class="popover-hex-row">
                          <div class="hex-input-group">
                            <span>#</span>
                            <input
                              type="text"
                              maxlength="6"
                              .value="${this.color.replace('#', '')}"
                              @input=${this.handleHexStrokeInput}
                              @change=${this.handleHexStrokeInput}
                              placeholder="1E1E1E"
                            />
                          </div>
                          <label class="native-color-label" title="Custom color picker">
                            <input
                              type="color"
                              .value="${this.color.startsWith('#') && this.color.length === 7 ? this.color : '#1e1e1e'}"
                              @input=${this.handleCustomStrokeColor}
                            />
                          </label>
                        </div>
                      </div>
                    `
            : ''}
              </div>

              <!-- Background / Fill Color (Shapes) -->
              <div style="position: relative;">
                <div class="section-title">Background</div>
                <div class="swatch-grid">
                  ${this.bgPalette.map((bg) => {
              const isActive = bg.toLowerCase() === this.fill.toLowerCase();
              const isTransparent = bg === 'transparent';
              const isLight = isTransparent || bg.toLowerCase() === '#ffffff' || bg.toLowerCase() === '#f8f9fa';

              return html`
                      <button
                        class="swatch-btn ${isActive ? 'active' : ''} ${isTransparent ? 'transparent-swatch' : ''}"
                        style="${isTransparent ? '' : `background: ${bg};`}"
                        @click=${() => this.selectFill(bg)}
                        title="${isTransparent ? 'Transparent' : bg}"
                      >
                        <svg viewBox="0 0 24 24" fill="none" stroke="${isLight ? '#000000' : '#ffffff'}">
                          <polyline points="20 6 9 17 4 12"/>
                        </svg>
                      </button>
                    `;
            })}
                  <!-- 9th Custom Palette Trigger Square (shows current fill color) -->
                  <button
                    class="swatch-btn palette-trigger-btn ${!this.bgPalette.some(p => p.toLowerCase() === this.fill.toLowerCase()) ? 'active' : ''} ${this.fill === 'transparent' ? 'transparent-swatch' : ''}"
                    @click=${this.toggleBgPopover}
                    title="More Colors (${this.fill})"
                  >
                    <span
                      class="custom-color-indicator ${this.fill === 'transparent' ? 'transparent-swatch' : ''}"
                      style="${this.fill === 'transparent' ? '' : `background-color: ${this.fill};`}"
                    >
                      <svg viewBox="0 0 24 24" fill="none" stroke="${this.fill === 'transparent' || this.fill.toLowerCase() === '#ffffff' ? '#000000' : '#ffffff'}">
                        <polyline points="20 6 9 17 4 12"/>
                      </svg>
                    </span>
                  </button>
                </div>

                <!-- Extended Background Palette Popover -->
                ${this.bgPopoverOpen
            ? html`
                      <div class="palette-popover" @click=${(e: MouseEvent) => e.stopPropagation()}>
                        <div class="popover-grid">
                          ${this.fullBgPalette.map((bg) => {
              const isActive = bg.toLowerCase() === this.fill.toLowerCase();
              const isTransparent = bg === 'transparent';
              const isLight = isTransparent || bg.toLowerCase() === '#ffffff' || bg.toLowerCase() === '#f8f9fa';
              return html`
                              <button
                                class="swatch-btn ${isActive ? 'active' : ''} ${isTransparent ? 'transparent-swatch' : ''}"
                                style="${isTransparent ? '' : `background: ${bg};`}"
                                @click=${() => this.selectFill(bg)}
                                title="${isTransparent ? 'Transparent' : bg}"
                              >
                                <svg viewBox="0 0 24 24" fill="none" stroke="${isLight ? '#000000' : '#ffffff'}">
                                  <polyline points="20 6 9 17 4 12"/>
                                </svg>
                              </button>
                            `;
            })}
                        </div>
                        <div class="popover-hex-row">
                          <div class="hex-input-group">
                            <span>#</span>
                            <input
                              type="text"
                              maxlength="6"
                              .value="${this.fill === 'transparent' ? '' : this.fill.replace('#', '')}"
                              @input=${this.handleHexFillInput}
                              @change=${this.handleHexFillInput}
                              placeholder="HEX"
                            />
                          </div>
                          <label class="native-color-label" title="Custom color picker">
                            <input
                              type="color"
                              .value="${this.fill.startsWith('#') && this.fill.length === 7 ? this.fill : '#ffffff'}"
                              @input=${this.handleCustomFillColor}
                            />
                          </label>
                        </div>
                      </div>
                    `
            : ''}
              </div>

              <!-- Stroke Width (Small Segmented Control) -->
              <div>
                <div class="section-title">Stroke</div>
                <div class="segmented-control">
                  ${[
            { size: 5, dot: 4 },
            { size: 10, dot: 6 },
            { size: 15, dot: 8 },
            { size: 20, dot: 10 }
          ].map(
            (p) => html`
                      <button
                        class="segment-btn ${this.strokeWidth === p.size ? 'active' : ''}"
                        @click=${() => this.handleStrokeChange(p.size)}
                        title="${p.size}px"
                      >
                        <span class="stroke-dot" style="width: ${p.dot}px; height: ${p.dot}px;"></span>
                      </button>
                    `
          )}
                </div>
              </div>

              <!-- Font Family -->
              <div>
                <div class="section-title">Font</div>
                <div class="select-wrapper">
                  <select class="mac-select" @change=${this.handleFontChange}>
                    ${this.fonts.map(
            (f) => html`
                        <option
                          value="${f.family}"
                          ?selected=${f.family === this.fontFamily}
                          style="font-family: ${f.family};"
                        >
                          ${f.name}
                        </option>
                      `
          )}
                  </select>
                  <svg class="select-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polyline points="6 9 12 15 18 9"/>
                  </svg>
                </div>
              </div>
            </div>
          `
        : ''}
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'whiteboard-stylebar': WhiteboardStylebar;
  }
}
