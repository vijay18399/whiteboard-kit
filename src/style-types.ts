export interface FontOption {
  name: string;
  family: string;
}

/**
 * Google Material Design 800/900 Stroke Quick-Picks (Default):
 * Optimal dark contrast, authoritative Material shades.
 */
export const MATERIAL_STROKE_COLORS: string[] = [
  '#212121', // Grey 900 (Deep Charcoal)
  '#c62828', // Red 800
  '#2e7d32', // Green 800
  '#1565c0', // Blue 800
  '#ef6c00', // Orange 800
  '#6a1b9a', // Purple 800
  '#00838f', // Cyan 800
  '#455a64', // Blue Grey 700
];

/**
 * Extended Material Design Stroke Palette (Full 500, 700, 800, 900 spectrum):
 */
export const FULL_MATERIAL_STROKE_PALETTE: string[] = [
  '#212121', '#424242', '#616161', '#757575', '#9e9e9e', '#ffffff',
  '#b71c1c', '#c62828', '#d32f2f', '#f44336', '#e57373', '#ef5350',
  '#4a148c', '#6a1b9a', '#7b1fa2', '#9c27b0', '#ba68c8', '#ab47bc',
  '#311b92', '#4527a0', '#512da8', '#673ab7', '#9575cd', '#7e57c2',
  '#0d47a1', '#1565c0', '#1976d2', '#2196f3', '#64b5f6', '#42a5f5',
  '#006064', '#00838f', '#0097a7', '#00bcd4', '#4dd0e1', '#26c6da',
  '#004d40', '#00695c', '#00796b', '#009688', '#4db6ac', '#26a69a',
  '#1b5e20', '#2e7d32', '#388e3c', '#4caf50', '#81c784', '#66bb6a',
  '#e65100', '#ef6c00', '#f57c00', '#ff9800', '#ffb74d', '#ffa726',
  '#bf360c', '#d84315', '#e64a19', '#ff5722', '#ff8a65', '#ff7043'
];

/**
 * Google Material Design 50/100 Background Fills (Default):
 * Soft, elegant pastel tints allowing strokes & text to remain perfectly legible.
 */
export const MATERIAL_BACKGROUND_COLORS: string[] = [
  'transparent', // Transparent Default
  '#ffebee',     // Red 50
  '#e8f5e9',     // Green 50
  '#e3f2fd',     // Blue 50
  '#fff8e1',     // Amber 50
  '#fff3e0',     // Orange 50
  '#f3e5f5',     // Purple 50
  '#f5f5f5',     // Grey 100
];

/**
 * Extended Material Design Background Palette (50 and 100 soft pastel tints):
 */
export const FULL_MATERIAL_BACKGROUND_PALETTE: string[] = [
  'transparent', '#ffffff', '#fafafa', '#f5f5f5', '#eeeeee', '#e0e0e0',
  '#ffebee', '#ffcdd2', '#fce4ec', '#f8bbd0', '#f3e5f5', '#e1bee7',
  '#ede7f6', '#d1c4e9', '#e8eaf6', '#c5cae9', '#e3f2fd', '#bbdefb',
  '#e0f7fa', '#b2ebf2', '#e0f2f1', '#b2dfdb', '#e8f5e9', '#c8e6c9',
  '#f1f8e9', '#dcedc8', '#f9fbe7', '#f0f4c3', '#fffde7', '#fff9c4',
  '#fff8e1', '#ffecb3', '#fff3e0', '#ffe0b2', '#fbe9e7', '#ffccbc'
];

/**
 * Sketch (Open Color) Preset for Theme Switching:
 */
export const SKETCH_STROKE_COLORS: string[] = [
  '#1e1e1e', '#e03131', '#2f9e44', '#1971c2', '#f08c00', '#9c36b5', '#0c8599', '#868e96'
];

export const SKETCH_BACKGROUND_COLORS: string[] = [
  'transparent', '#ffc9c9', '#b2f2bb', '#a5d8ff', '#ffec99', '#ffd8a8', '#eebefa', '#ced4da'
];

export const FULL_SKETCH_STROKE_PALETTE: string[] = [
  '#1e1e1e', '#343a40', '#495057', '#868e96', '#ced4da', '#ffffff',
  '#c92a2a', '#e03131', '#ff6b6b', '#a61e4d', '#c2255c', '#f06595',
  '#862e9c', '#9c36b5', '#cc5de8', '#5f3dc4', '#6741d9', '#845ef7',
  '#364fc7', '#3b5bdb', '#5c7cfa', '#1864ab', '#1971c2', '#339af0',
  '#0b7285', '#0c8599', '#22b8cf', '#087f5b', '#099268', '#20c997',
  '#2b8a3e', '#2f9e44', '#51cf66', '#5c940d', '#82c91e', '#94d82d',
  '#e67700', '#f08c00', '#ffd43b', '#d9480f', '#f76707', '#ff922b'
];

export const FULL_SKETCH_BACKGROUND_PALETTE: string[] = [
  'transparent', '#f8f9fa', '#e9ecef', '#dee2e6', '#ced4da', '#ffffff',
  '#ffe3e3', '#ffc9c9', '#ffa8a8', '#ffdeeb', '#fcc2d7', '#faa2c1',
  '#f3d9fa', '#eebefa', '#e599f7', '#e5dbff', '#d0bfff', '#b197fc',
  '#dbe4ff', '#bac8ff', '#91a7ff', '#d0ebff', '#a5d8ff', '#74c0fc',
  '#c5f6fa', '#99e9f2', '#66d9e8', '#c3fae8', '#96f2d7', '#63e6be',
  '#d3f9d8', '#b2f2bb', '#8ce99a', '#e9fac8', '#d8f5a2', '#c0eb75',
  '#fff3bf', '#ffec99', '#ffe066', '#ffe8cc', '#ffd8a8', '#ffc078'
];

// Default presets exported for convenience
export const STROKE_COLORS = MATERIAL_STROKE_COLORS;
export const BACKGROUND_COLORS = MATERIAL_BACKGROUND_COLORS;
export const FULL_STROKE_PALETTE = FULL_MATERIAL_STROKE_PALETTE;
export const FULL_BACKGROUND_PALETTE = FULL_MATERIAL_BACKGROUND_PALETTE;
export const DEFAULT_STYLE_PALETTE = MATERIAL_STROKE_COLORS;

export const DEFAULT_FONTS: FontOption[] = [
  { name: 'Sans', family: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif' },
  { name: 'Handdrawn', family: '"Comic Sans MS", "Caveat", cursive, sans-serif' },
  { name: 'Serif', family: 'Georgia, Cambria, "Times New Roman", serif' },
  { name: 'Mono', family: 'ui-monospace, "Cascadia Code", Menlo, monospace' }
];

export interface StrokeStyleChangeEventDetail {
  color: string;
  fill?: string;
  strokeWidth: number;
  fontFamily: string;
}
