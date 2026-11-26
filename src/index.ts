// Components
export { WhiteboardElement } from './whiteboard-element.js';
export { WhiteboardToolbar, DEFAULT_TOOLBAR_ITEMS } from './whiteboard-toolbar.js';
export { WhiteboardStylebar } from './whiteboard-stylebar.js';
export { WhiteboardControlPanel } from './whiteboard-control-panel.js';
export { WhiteboardContextMenu, type ContextMenuItem } from './whiteboard-context-menu.js';

// Core Controller, HistoryCanvas, Cursors, Selector Theme & Types
export { HistoryCanvas } from './core/history-canvas.js';
export { CURSOR_MAP } from './core/cursor.config.js';
export type { CursorConfigMap } from './core/cursor.config.js';
export {
  DEFAULT_SELECTOR_CONFIG,
  applyRichSelectorTheme,
  applyCanvasSelectionTheme,
  renderRichCircleHandle,
  renderRichRotateHandle,
  renderRichDeleteHandle,
  renderRichCloneHandle,
  type SelectorConfig,
} from './core/selector.config.js';
export { WhiteboardController } from './whiteboard-controller.js';
export type { BrushStyle, BrushFactory } from './whiteboard-controller.js';
export type { ToolType, WhiteboardConfig } from './types.js';
export type { ToolbarItem } from './whiteboard-toolbar.js';
export { TOOL_ICONS } from './tool-icons.js';
export * from './style-types.js';

// Dedicated Brushes & Tools
export * from './tools/index.js';
