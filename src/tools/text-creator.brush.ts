import { BaseBrush, IText, type Canvas, type Point } from 'fabric';

/**
 * TextCreatorBrush creates interactive editable text upon clicking the canvas.
 */
export class TextCreatorBrush extends BaseBrush {
  public declare canvas: Canvas;
  public fontFamily = 'sans-serif';
  public isPointAllowed?: (point: Point) => boolean;

  constructor(canvas: Canvas, isPointAllowed?: (point: Point) => boolean) {
    super(canvas);
    this.isPointAllowed = isPointAllowed;
  }

  public _render(): void {}

  public setFontFamily(ff: string): void {
    this.fontFamily = ff;
  }

  public onMouseDown(pointer: Point): void {
    // 1. If currently editing any IText, do not close or recreate on touch release
    const activeObj = this.canvas.getActiveObject();
    if (activeObj instanceof IText && activeObj.isEditing) {
      if (activeObj.hiddenTextarea) {
        try {
          activeObj.hiddenTextarea.focus();
        } catch (e) {}
      }
      return;
    }

    // 2. Check if the click lands on an existing IText object
    const existingTexts = this.canvas
      .getObjects()
      .filter((obj) => obj instanceof IText) as IText[];

    for (let i = existingTexts.length - 1; i >= 0; i--) {
      const textObj = existingTexts[i];
      let hit = false;

      if (typeof (textObj as any).containsPoint === 'function') {
        hit = (textObj as any).containsPoint(pointer);
      }

      if (!hit && typeof textObj.getBoundingRect === 'function') {
        const bbox = textObj.getBoundingRect();
        const hitPadding = 4;
        if (
          pointer.x >= bbox.left - hitPadding &&
          pointer.x <= bbox.left + bbox.width + hitPadding &&
          pointer.y >= bbox.top - hitPadding &&
          pointer.y <= bbox.top + bbox.height + hitPadding
        ) {
          hit = true;
        }
      }

      if (hit) {
        // User clicked an existing text object: activate it and enter editing mode
        textObj.selectable = true;
        textObj.evented = true;
        this.canvas.setActiveObject(textObj);
        textObj.enterEditing();
        textObj.setCoords();
        this.canvas.renderAll();

        if (textObj.hiddenTextarea) {
          try {
            textObj.hiddenTextarea.focus();
          } catch (err) {
            // Safe ignore
          }
        }
        return;
      }
    }

    // 2. Clean up any leftover empty text elements before creating a new one
    this.canvas.getObjects().forEach((obj) => {
      if (obj instanceof IText && !obj.text?.trim() && !obj.isEditing) {
        this.canvas.remove(obj);
      }
    });

    // Check if point is inside allowed bounds (e.g. image area in photo editor)
    if (this.isPointAllowed && !this.isPointAllowed(pointer)) {
      return;
    }

    const calculatedFontSize = Math.max(16, (this.width || 3) * 6);
    const verticalOffset = calculatedFontSize * 0.55;

    const itext = new IText('', {
      left: pointer.x,
      top: pointer.y - verticalOffset,
      fontFamily: this.fontFamily,
      fill: this.color || '#000000',
      fontSize: calculatedFontSize,
      selectable: true
    });

    (itext as any).erasable = true;
    (itext as any).skipHistory = true;

    itext.on('editing:exited', () => {
      // Small timeout to avoid instant blur cancellation during touch gesture release
      setTimeout(() => {
        if (!itext.text || itext.text.trim() === '') {
          this.canvas.remove(itext);
          this.canvas.renderAll();
        } else {
          delete (itext as any).skipHistory;
          this.canvas.fire('object:added', { target: itext });
        }
      }, 50);
    });

    this.canvas.add(itext);
    this.canvas.setActiveObject(itext);
    itext.enterEditing();
    itext.setCoords();
    this.canvas.renderAll();

    // Trigger focus on Fabric's hidden textarea with microtask to ensure mobile browser completes touch event cycle
    setTimeout(() => {
      if (itext.hiddenTextarea) {
        try {
          itext.hiddenTextarea.focus();
        } catch (err) {
          // Safe ignore
        }
      }
    }, 10);
  }

  public onMouseMove(_pointer: Point): void {
    // No-op for text creation
  }

  public onMouseUp(): boolean {
    return false;
  }
}
