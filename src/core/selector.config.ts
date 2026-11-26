import { Control, InteractiveFabricObject, util, type Canvas } from 'fabric';

export interface SelectorConfig {
  borderColor?: string;
  cornerColor?: string;
  cornerStrokeColor?: string;
  cornerSize?: number;
  cornerStyle?: 'rect' | 'circle';
  transparentCorners?: boolean;
  padding?: number;
  borderDashArray?: number[] | null;
  borderScaleFactor?: number;
  selectionColor?: string;
  selectionBorderColor?: string;
  selectionLineWidth?: number;
  selectionDashArray?: number[] | null;
  enableDeleteControl?: boolean;
  enableCloneControl?: boolean;
}

export const DEFAULT_SELECTOR_CONFIG: Required<SelectorConfig> = {
  borderColor: '#2563eb', // Modern rich royal blue
  borderDashArray: null,
  borderScaleFactor: 1.5,
  padding: 8,
  cornerColor: '#ffffff',
  cornerStrokeColor: '#2563eb',
  cornerSize: 10,
  cornerStyle: 'circle',
  transparentCorners: false,
  selectionColor: 'rgba(37, 99, 235, 0.08)',
  selectionBorderColor: 'rgba(37, 99, 235, 0.55)',
  selectionLineWidth: 1.5,
  selectionDashArray: [4, 4],
  enableDeleteControl: true,
  enableCloneControl: true,
};

/**
 * Rich rounded corner resize handle with soft drop shadow and crisp border
 */
export function renderRichCircleHandle(
  ctx: CanvasRenderingContext2D,
  left: number,
  top: number,
  _styleOverride: any,
  fabricObject: InteractiveFabricObject
) {
  const size = fabricObject.cornerSize || 10;
  const radius = size / 2;

  ctx.save();
  ctx.translate(left, top);

  // Soft ambient drop-shadow
  ctx.shadowColor = 'rgba(0, 0, 0, 0.22)';
  ctx.shadowBlur = 5;
  ctx.shadowOffsetY = 1.5;

  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2, false);
  ctx.fillStyle = (fabricObject.cornerColor as string) || '#ffffff';
  ctx.fill();

  ctx.shadowColor = 'transparent';
  ctx.lineWidth = 1.8;
  ctx.strokeStyle = (fabricObject.cornerStrokeColor as string) || '#2563eb';
  ctx.stroke();

  ctx.restore();
}

/**
 * Rich rotation handle with curved rotation arrow
 */
export function renderRichRotateHandle(
  ctx: CanvasRenderingContext2D,
  left: number,
  top: number,
  _styleOverride: any,
  fabricObject: InteractiveFabricObject
) {
  const size = (fabricObject.cornerSize || 10) + 4;
  const radius = size / 2;

  ctx.save();
  ctx.translate(left, top);

  // Shadow
  ctx.shadowColor = 'rgba(0, 0, 0, 0.24)';
  ctx.shadowBlur = 6;
  ctx.shadowOffsetY = 1.5;

  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2, false);
  ctx.fillStyle = '#ffffff';
  ctx.fill();

  ctx.shadowColor = 'transparent';
  ctx.lineWidth = 1.8;
  ctx.strokeStyle = (fabricObject.cornerStrokeColor as string) || '#2563eb';
  ctx.stroke();

  // Rotation arc and arrow icon
  const angleRad = util.degreesToRadians(fabricObject.angle || 0);
  ctx.rotate(angleRad);
  ctx.beginPath();
  ctx.arc(0, 0, radius * 0.52, -0.6 * Math.PI, 0.6 * Math.PI, false);
  ctx.lineWidth = 1.5;
  ctx.strokeStyle = '#2563eb';
  ctx.stroke();

  const arrowX = Math.cos(0.6 * Math.PI) * (radius * 0.52);
  const arrowY = Math.sin(0.6 * Math.PI) * (radius * 0.52);
  ctx.beginPath();
  ctx.moveTo(arrowX - 2.5, arrowY - 2.5);
  ctx.lineTo(arrowX, arrowY);
  ctx.lineTo(arrowX + 2.5, arrowY - 1);
  ctx.strokeStyle = '#2563eb';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.restore();
}

/**
 * Rich Delete Action Handle (Red badge with trash icon)
 */
export function renderRichDeleteHandle(
  ctx: CanvasRenderingContext2D,
  left: number,
  top: number,
  _styleOverride: any,
  _fabricObject: InteractiveFabricObject
) {
  const radius = 10;

  ctx.save();
  ctx.translate(left, top);

  ctx.shadowColor = 'rgba(239, 68, 68, 0.35)';
  ctx.shadowBlur = 6;
  ctx.shadowOffsetY = 1.5;

  // Red circle background
  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2, false);
  ctx.fillStyle = '#ef4444';
  ctx.fill();

  ctx.shadowColor = 'transparent';
  ctx.lineWidth = 1.5;
  ctx.strokeStyle = '#ffffff';
  ctx.stroke();

  // White trash can icon
  ctx.strokeStyle = '#ffffff';
  ctx.fillStyle = '#ffffff';
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  // Lid line
  ctx.beginPath();
  ctx.moveTo(-4.5, -2.5);
  ctx.lineTo(4.5, -2.5);
  ctx.lineWidth = 1.3;
  ctx.stroke();

  // Lid handle
  ctx.beginPath();
  ctx.moveTo(-1.8, -2.5);
  ctx.lineTo(-1.8, -4);
  ctx.lineTo(1.8, -4);
  ctx.lineTo(1.8, -2.5);
  ctx.lineWidth = 1.2;
  ctx.stroke();

  // Can body
  ctx.beginPath();
  ctx.moveTo(-3.5, -1.5);
  ctx.lineTo(-3, 4.2);
  ctx.quadraticCurveTo(-2.8, 5, -2, 5);
  ctx.lineTo(2, 5);
  ctx.quadraticCurveTo(2.8, 5, 3, 4.2);
  ctx.lineTo(3.5, -1.5);
  ctx.lineWidth = 1.3;
  ctx.stroke();

  // Vertical slats
  ctx.beginPath();
  ctx.moveTo(-1.2, 0);
  ctx.lineTo(-1, 3.2);
  ctx.moveTo(1.2, 0);
  ctx.lineTo(1, 3.2);
  ctx.lineWidth = 1.1;
  ctx.stroke();

  ctx.restore();
}

/**
 * Rich Clone Action Handle (Blue badge with copy icon)
 */
export function renderRichCloneHandle(
  ctx: CanvasRenderingContext2D,
  left: number,
  top: number,
  _styleOverride: any,
  _fabricObject: InteractiveFabricObject
) {
  const radius = 10;

  ctx.save();
  ctx.translate(left, top);

  ctx.shadowColor = 'rgba(37, 99, 235, 0.35)';
  ctx.shadowBlur = 6;
  ctx.shadowOffsetY = 1.5;

  // Blue circle background
  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2, false);
  ctx.fillStyle = '#2563eb';
  ctx.fill();

  ctx.shadowColor = 'transparent';
  ctx.lineWidth = 1.5;
  ctx.strokeStyle = '#ffffff';
  ctx.stroke();

  // White copy/layers icon
  ctx.strokeStyle = '#ffffff';
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.lineWidth = 1.3;

  // Back paper
  ctx.beginPath();
  ctx.moveTo(-1, -4.5);
  ctx.lineTo(-4, -4.5);
  ctx.lineTo(-4, 2);
  ctx.lineTo(-1.8, 2);
  ctx.stroke();

  // Front paper
  ctx.beginPath();
  ctx.rect(-1.8, -2, 5.8, 6.5);
  ctx.stroke();

  ctx.restore();
}

/**
 * Delete handler for clicking on the delete handle
 */
function handleDeleteObject(_eventData: MouseEvent, transform: any): boolean {
  const target = transform.target;
  const canvas = target.canvas;
  if (!canvas) return false;

  if (canvas.__controller && typeof canvas.__controller.deleteObject === 'function') {
    canvas.__controller.deleteObject(target);
    return true;
  }

  if (target.type === 'activeSelection' && typeof target.getObjects === 'function') {
    const objects = [...target.getObjects()];
    canvas.discardActiveObject();
    objects.forEach((obj: any) => canvas.remove(obj));
  } else {
    canvas.remove(target);
    canvas.discardActiveObject();
  }

  canvas.requestRenderAll();
  canvas.saveHistory?.();
  return true;
}

/**
 * Clone handler for clicking on the clone handle
 */
async function handleCloneObject(_eventData: MouseEvent, transform: any): Promise<boolean> {
  const target = transform.target;
  const canvas = target.canvas;
  if (!canvas) return false;

  if (canvas.__controller && typeof canvas.__controller.duplicateObject === 'function') {
    await canvas.__controller.duplicateObject(target);
    return true;
  }

  try {
    const cloned: any = await target.clone();
    canvas.discardActiveObject();

    if (cloned.type === 'activeSelection') {
      cloned.canvas = canvas;
      cloned.forEachObject((obj: any) => {
        obj.set({
          left: (obj.left || 0) + 24,
          top: (obj.top || 0) + 24,
          evented: true,
        });
        canvas.add(obj);
      });
      cloned.setCoords();
      canvas.setActiveObject(cloned);
    } else {
      cloned.set({
        left: (target.left || 0) + 24,
        top: (target.top || 0) + 24,
        evented: true,
      });
      canvas.add(cloned);
      canvas.setActiveObject(cloned);
    }

    canvas.requestRenderAll();
    canvas.saveHistory?.();
  } catch (err) {
    console.error('Failed to clone object:', err);
  }

  return true;
}

/**
 * Apply rich selector theme to Fabric 7 InteractiveFabricObject prototype and defaults
 */
export function applyRichSelectorTheme(customConfig: SelectorConfig = {}): void {
  const cfg = { ...DEFAULT_SELECTOR_CONFIG, ...customConfig };

  const proto = InteractiveFabricObject.prototype as any;
  const ownDefaults = InteractiveFabricObject.ownDefaults as any;

  // Apply styling properties
  const applyProps = (target: any) => {
    if (!target) return;
    target.borderColor = cfg.borderColor;
    target.borderDashArray = cfg.borderDashArray;
    target.borderScaleFactor = cfg.borderScaleFactor;
    target.padding = cfg.padding;

    target.cornerColor = cfg.cornerColor;
    target.cornerStrokeColor = cfg.cornerStrokeColor;
    target.cornerSize = cfg.cornerSize;
    target.cornerStyle = cfg.cornerStyle;
    target.transparentCorners = cfg.transparentCorners;
  };

  applyProps(proto);
  applyProps(ownDefaults);

  // Customize control handles
  const cornerKeys = ['tl', 'tr', 'bl', 'br', 'ml', 'mt', 'mr', 'mb'];
  const controls = proto.controls || {};

  cornerKeys.forEach((key) => {
    if (controls[key]) {
      controls[key].render = renderRichCircleHandle;
    }
  });

  if (controls.mtr) {
    controls.mtr.offsetY = -28;
    controls.mtr.withConnection = true;
    controls.mtr.render = renderRichRotateHandle;
  }

  if (cfg.enableDeleteControl) {
    controls.deleteControl = new Control({
      x: 0.5,
      y: -0.5,
      offsetY: -14,
      offsetX: 14,
      cursorStyle: 'pointer',
      mouseUpHandler: handleDeleteObject as any,
      render: renderRichDeleteHandle,
    });
  } else {
    delete controls.deleteControl;
  }

  if (cfg.enableCloneControl) {
    controls.cloneControl = new Control({
      x: -0.5,
      y: 0.5,
      offsetY: 14,
      offsetX: -14,
      cursorStyle: 'pointer',
      mouseUpHandler: handleCloneObject as any,
      render: renderRichCloneHandle,
    });
  } else {
    delete controls.cloneControl;
  }
}

/**
 * Apply rich selection box styling to a Canvas instance
 */
export function applyCanvasSelectionTheme(canvas: Canvas, customConfig: SelectorConfig = {}): void {
  const cfg = { ...DEFAULT_SELECTOR_CONFIG, ...customConfig };
  canvas.selectionColor = cfg.selectionColor;
  canvas.selectionBorderColor = cfg.selectionBorderColor;
  canvas.selectionLineWidth = cfg.selectionLineWidth;
  canvas.selectionDashArray = cfg.selectionDashArray ? [...cfg.selectionDashArray] : [];
}

