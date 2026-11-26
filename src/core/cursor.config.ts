/**
 * MINIMALIST PRECISION VECTOR CURSORS
 * Solid pure black (#000000) with subtle white halo (#FFFFFF) for 100% contrast on any canvas.
 */

const svgToCursor = (svg: string, hotspotX: number, hotspotY: number, fallback = 'auto'): string => {
  const encoded = encodeURIComponent(svg.trim())
    .replace(/'/g, '%27')
    .replace(/"/g, '%22');
  return `url('data:image/svg+xml,${encoded}') ${hotspotX} ${hotspotY}, ${fallback}`;
};

/**
 * 1. Precision Drawing Crosshair with Center Target Dot (hotspot: 8, 8)
 */
const PENCIL_SVG = `
<svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 17 17" fill="none">
  <circle cx="8.5" cy="8.5" r="2" stroke="#FFFFFF" stroke-width="2"/>
  <line x1="8.5" y1="1" x2="8.5" y2="5" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round"/>
  <line x1="8.5" y1="12" x2="8.5" y2="16" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round"/>
  <line x1="1" y1="8.5" x2="5" y2="8.5" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round"/>
  <line x1="12" y1="8.5" x2="16" y2="8.5" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round"/>
  <line x1="8.5" y1="1.5" x2="8.5" y2="5.5" stroke="#000000" stroke-width="1.2" stroke-linecap="round"/>
  <line x1="8.5" y1="11.5" x2="8.5" y2="15.5" stroke="#000000" stroke-width="1.2" stroke-linecap="round"/>
  <line x1="1.5" y1="8.5" x2="5.5" y2="8.5" stroke="#000000" stroke-width="1.2" stroke-linecap="round"/>
  <line x1="11.5" y1="8.5" x2="15.5" y2="8.5" stroke="#000000" stroke-width="1.2" stroke-linecap="round"/>
  <circle cx="8.5" cy="8.5" r="1.3" fill="#000000"/>
</svg>
`;

/**
 * 2. Eraser & Magic Eraser Dot (hotspot: 6, 6)
 * Clean, minimalist solid white circle with subtle dark border and shadow for 100% visibility.
 */
const ERASER_CIRCLE_SVG = `
<svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 13 13" fill="none">
  <circle cx="6.5" cy="6.5" r="4.5" fill="#FFFFFF" stroke="#0F172A" stroke-width="1.2"/>
</svg>
`;

/**
 * Generates an SVG eraser cursor scaled to the active stroke width (clamped 12px..64px).
 * Features a high-contrast white ring with a dark slate outline and subtle center target point.
 */
export function getEraserCursorForWidth(width = 16): string {
  const size = Math.max(12, Math.min(Math.round(width), 64));
  const center = size / 2;
  const radius = Math.max(2, center - 1.2);

  const svg = `
<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" fill="none">
  <circle cx="${center}" cy="${center}" r="${radius}" fill="#FFFFFF" stroke="#0F172A" stroke-width="1.2"/>
</svg>
  `;
  return svgToCursor(svg, center, center, 'default');
}

/**
 * 3. Select / Default Pointer Arrow (hotspot: 2, 2)
 */
const SELECT_SVG = `
<svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 17 17" fill="none">
  <path d="M2 2L7.5 15L9.8 9.8L15 7.5L2 2Z" stroke="#FFFFFF" stroke-width="2.6" stroke-linejoin="round"/>
  <path d="M2 2L7.5 15L9.8 9.8L15 7.5L2 2Z" fill="#000000" stroke="#000000" stroke-width="1" stroke-linejoin="round"/>
</svg>
`;

/**
 * 4. Pan & Zoom - Grab Open Palm (hotspot: 10, 8)
 */
const GRAB_SVG = `
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 32 32">
  <path fill="#000000" d="M16.146 30c-4.84 0-9.67-5.75-11.21-9.85-.79-2.11-.68-3.71.31-4.49.64-.51 1.38-.68 2.13-.5.74.17 1.43.68 2.02 1.29l-1.68-9.38a3.12 3.12 0 0 1 2.53-3.63c.83-.15 1.66.04 2.35.53.23.16.44.36.61.57v-.09c-.05-.76.22-1.51.74-2.07a2.76 2.76 0 0 1 2.02-.87c1.48 0 2.7 1.16 2.77 2.64l.02.42c.45-.35.99-.52 1.56-.47 1.22.08 2.15 1.1 2.13 2.32l-.03 1.71h.02c.53-.36 1.19-.48 1.81-.33a2.3 2.3 0 0 1 1.75 2.38l-.42 6.11c.58 5.23 0 8.68-1.84 10.84-1.5 1.77-3.81 2.68-7.26 2.86h-.32l-.01.01Zm-9.33-13.4c-.22 0-.42.08-.64.25-.31.25-.46 1.12.17 2.78 1.41 3.76 6.02 9.09 10.05 8.87 3.01-.16 4.98-.9 6.2-2.34 1.56-1.84 2.03-4.94 1.49-9.77v-.14l.43-6.18a.79.79 0 0 0-.6-.82.745.745 0 0 0-.63.11.78.78 0 0 0-.35.53l-.6 3.66c-.06.39-.41.66-.81.62a.752.752 0 0 1-.68-.76l.12-7.03c0-.42-.32-.77-.73-.8a.766.766 0 0 0-.58.2.78.78 0 0 0-.26.56l-.23 6.18a.75.75 0 0 1-.75.72c-.4 0-.73-.31-.75-.71l-.4-8.32c-.03-.68-.59-1.21-1.27-1.21-.35 0-.68.14-.93.4-.24.26-.36.59-.34.95l.65 10.55a.745.745 0 0 1-1.48.17l-1.47-8.82a1.6 1.6 0 0 0-.67-1.06c-.36-.25-.79-.35-1.22-.27-.43.08-.8.31-1.05.67-.25.36-.34.79-.27 1.22l2.3 12.83c.07.37-.15.73-.51.85a.75.75 0 0 1-.91-.39c-.58-1.2-1.92-3.21-3.04-3.47a.908.908 0 0 0-.23-.03h-.01Z"/>
  <path fill="#ffffff" d="M6.816 16.6c-.22 0-.42.08-.64.25-.31.25-.46 1.12.17 2.78 1.41 3.76 6.02 9.09 10.05 8.87 3.01-.16 4.98-.9 6.2-2.34 1.56-1.84 2.03-4.94 1.49-9.77v-.14l.43-6.18a.79.79 0 0 0-.6-.82.745.745 0 0 0-.63.11.78.78 0 0 0-.35.53l-.6 3.66c-.06.39-.41.66-.81.62a.752.752 0 0 1-.68-.76l.12-7.03c0-.42-.32-.77-.73-.8a.766.766 0 0 0-.58.2.78.78 0 0 0-.26.56l-.23 6.18a.75.75 0 0 1-.75.72c-.4 0-.73-.31-.75-.71l-.4-8.32c-.03-.68-.59-1.21-1.27-1.21-.35 0-.68.14-.93.4-.24.26-.36.59-.34.95l.65 10.55a.745.745 0 0 1-1.48.17l-1.47-8.82a1.6 1.6 0 0 0-.67-1.06c-.36-.25-.79-.35-1.22-.27-.43.08-.8.31-1.05.67-.25.36-.34.79-.27 1.22l2.3 12.83c.07.37-.15.73-.51.85a.75.75 0 0 1-.91-.39c-.58-1.2-1.92-3.21-3.04-3.47a.908.908 0 0 0-.23-.03h-.01Z"/>
</svg>
`;

/**
 * 5. Pan & Zoom - Grabbing Closed Fist (hotspot: 10, 8)
 */
const GRABBING_SVG = `
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 32 32">
  <path fill="#000000" d="M16.36 30c-4.05 0-7.45-3.65-8.94-7.14-1.16-2.72-1.09-5.05.19-6.24.64-.61 1.31-1.17 1.96-1.31-.19-1.11-.4-2.23-.56-3.14-.15-.83.03-1.66.51-2.34.48-.69 1.2-1.15 2.02-1.29.83-.15 1.66.04 2.35.52.14.1.27.2.38.32l.15-.18a2.8 2.8 0 0 1 2.02-.87c1.23 0 2.27.8 2.63 1.91.42-.27.91-.4 1.41-.37 1.04.07 1.87.82 2.08 1.8.29-.03.58.03.84.1 1.38.34 1.74 1.45 1.88 2.25l.49 2.11s.01.06.01.09c.59 5.27 0 8.74-1.84 10.91-1.5 1.77-3.81 2.68-7.26 2.86h-.36l.04.01ZM9.75 16.84c-.17.09-.52.31-1.11.88-.76.71-.7 2.54.16 4.56 1.37 3.22 4.51 6.39 7.84 6.22 3.01-.16 4.98-.9 6.2-2.34 1.55-1.83 2.03-4.92 1.5-9.73l-.49-2.1c-.16-.89-.42-1.01-.77-1.1-.07-.02-.12-.03-.16-.04 0 .04-.02.08-.03.14l.18.86c.08.41-.18.8-.58.89-.4.08-.8-.18-.89-.58l-.21-1v-.03l-.24-1.13a.875.875 0 0 1-.02-.16c0-.42-.32-.77-.74-.8a.823.823 0 0 0-.58.2.78.78 0 0 0-.26.56l-.17 1.67c-.04.39-.36.7-.76.68-.39 0-.71-.31-.73-.7l-.17-2.73a1.268 1.268 0 0 0-2.19-.82c-.24.26-.36.59-.34.95l.42 3.69v.09c0 .38-.28.7-.67.74a.746.746 0 0 1-.83-.66l-.42-3.73c-.07-.39-.3-.77-.66-1.02-.36-.25-.79-.35-1.22-.27-.43.08-.8.31-1.05.67-.25.36-.34.79-.27 1.22.13.7 1.27 6.89 1.27 7.87 0 .36-.26.67-.62.74a.758.758 0 0 1-.84-.48c-.25-.67-.33-1.43-.4-2.1-.04-.35-.09-.84-.16-1.1l.01-.01Z"/>
  <path fill="#ffffff" d="M9.75 16.84c-.17.09-.52.31-1.11.88-.76.71-.7 2.54.16 4.56 1.37 3.22 4.51 6.39 7.84 6.22 3.01-.16 4.98-.9 6.2-2.34 1.55-1.83 2.03-4.92 1.5-9.73l-.49-2.1c-.16-.89-.42-1.01-.77-1.1-.07-.02-.12-.03-.16-.04 0 .04-.02.08-.03.14l.18.86c.08.41-.18.8-.58.89-.4.08-.8-.18-.89-.58l-.21-1v-.03l-.24-1.13a.875.875 0 0 1-.02-.16c0-.42-.32-.77-.74-.8a.823.823 0 0 0-.58.2.78.78 0 0 0-.26.56l-.17 1.67c-.04.39-.36.7-.76.68-.39 0-.71-.31-.73-.7l-.17-2.73a1.268 1.268 0 0 0-2.19-.82c-.24.26-.36.59-.34.95l.42 3.69v.09c0 .38-.28.7-.67.74a.746.746 0 0 1-.83-.66l-.42-3.73c-.07-.39-.3-.77-.66-1.02-.36-.25-.79-.35-1.22-.27-.43.08-.8.31-1.05.67-.25.36-.34.79-.27 1.22.13.7 1.27 6.89 1.27 7.87 0 .36-.26.67-.62.74a.758.758 0 0 1-.84-.48c-.25-.67-.33-1.43-.4-2.1-.04-.35-.09-.84-.16-1.1l.01-.01Z"/>
</svg>
`;

/**
 * 6. Precision I-Beam for Text Tool (hotspot: 8, 8)
 */
const TEXT_SVG = `
<svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 17 17" fill="none">
  <path d="M5 2h7M8.5 2v13M5 15h7" stroke="#FFFFFF" stroke-width="2.8" stroke-linecap="round"/>
  <path d="M5 2h7M8.5 2v13M5 15h7" stroke="#000000" stroke-width="1.4" stroke-linecap="round"/>
</svg>
`;

/**
 * 7. Precision Shapes Crosshair (hotspot: 8, 8)
 */
const SHAPE_CROSSHAIR_SVG = `
<svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 17 17" fill="none">
  <line x1="8.5" y1="1" x2="8.5" y2="16" stroke="#FFFFFF" stroke-width="2.6" stroke-linecap="round"/>
  <line x1="1" y1="8.5" x2="16" y2="8.5" stroke="#FFFFFF" stroke-width="2.6" stroke-linecap="round"/>
  <line x1="8.5" y1="1.5" x2="8.5" y2="15.5" stroke="#000000" stroke-width="1.3" stroke-linecap="round"/>
  <line x1="1.5" y1="8.5" x2="15.5" y2="8.5" stroke="#000000" stroke-width="1.3" stroke-linecap="round"/>
</svg>
`;

/**
 * 9. Precision Resize (hotspot: 8, 8)
 */
const RESIZE_SVG = `
<svg xmlns="http://www.w3.org/2000/svg"
     width="20" height="20" viewBox="0 0 20 20" fill="none">
  <path
    d="M3 8V3H8
       M12 3H17V8
       M17 12V17H12
       M8 17H3V12"
    stroke="#FFFFFF"
    stroke-width="4"
    stroke-linecap="round"
    stroke-linejoin="round"/>
  <path
    d="M3 8V3H8
       M12 3H17V8
       M17 12V17H12
       M8 17H3V12"
    stroke="#000000"
    stroke-width="1.6"
    stroke-linecap="round"
    stroke-linejoin="round"/>
  <path
    d="M6 6L14 14"
    stroke="#FFFFFF"
    stroke-width="3"
    stroke-linecap="round"/>
  <path
    d="M6 6L14 14"
    stroke="#000000"
    stroke-width="1.2"
    stroke-linecap="round"/>
</svg>
`;
export interface CursorConfigMap {
  [key: string]: string;
}

export const CURSOR_MAP: CursorConfigMap = {
  select: svgToCursor(SELECT_SVG, 2, 2, 'default'),
  default: svgToCursor(SELECT_SVG, 2, 2, 'default'),
  pencil: svgToCursor(PENCIL_SVG, 8, 8, 'crosshair'),
  freedraw: svgToCursor(PENCIL_SVG, 8, 8, 'crosshair'),
  eraser: svgToCursor(ERASER_CIRCLE_SVG, 6, 6, 'default'),
  magicEraser: svgToCursor(ERASER_CIRCLE_SVG, 6, 6, 'default'),
  grab: svgToCursor(GRAB_SVG, 10, 8, 'grab'),
  grabbing: svgToCursor(GRABBING_SVG, 10, 8, 'grabbing'),
  panzoom: svgToCursor(GRAB_SVG, 10, 8, 'grab'),
  text: svgToCursor(TEXT_SVG, 8, 16, 'text'),
  crosshair: svgToCursor(SHAPE_CROSSHAIR_SVG, 8, 8, 'crosshair'),
  shape: svgToCursor(SHAPE_CROSSHAIR_SVG, 8, 8, 'crosshair'),
  move: svgToCursor(GRAB_SVG, 8, 8, 'crosshair'),
  pointer: svgToCursor(RESIZE_SVG, 8, 8, 'crosshair')
};

export default CURSOR_MAP;

