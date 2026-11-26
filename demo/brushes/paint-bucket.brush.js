/**
 * BucketFill Brush for WhiteboardKit / Fabric.js v7
 * Guaranteed exact pixel alignment regardless of devicePixelRatio, Retina, Zoom, or Pan.
 * 
 * Why positions were wrong:
 * 1. Fabric's pointer in onMouseDown(pointer) is ALREADY scene-space (virtual canvas coordinates).
 * 2. Fabric 7 sets canvas.enableRetinaScaling = true by default.
 *    lowerCanvasEl.width = canvas.width * retinaScaling.
 * 3. To read the exact pixel under pointer from lowerCanvasEl, the physical pixel coordinate is:
 *    physicalX = (sceneX * zoom + vpt[4]) * retinaScaling
 * 4. After flood-filling, the cropped region starts at physical pixel (minX, minY).
 * 5. To place the Fabric image back in scene-space exactly where it was sampled:
 *    sceneLeft = (minX / retinaScaling - vpt[4]) / zoom
 *    sceneTop  = (minY / retinaScaling - vpt[5]) / zoom
 *    scaleX    = 1 / (zoom * retinaScaling)
 *    scaleY    = 1 / (zoom * retinaScaling)
 */
(function (global) {
  'use strict';

  const FabricBaseBrush = (global.fabric && global.fabric.BaseBrush) || Object;

  function hexToRgb(hex) {
    let c = hex.replace('#', '');
    if (c.length === 3) {
      c = c[0] + c[0] + c[1] + c[1] + c[2] + c[2];
    }
    const num = parseInt(c, 16);
    return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
  }

  function drawFill(
    lowerCanvas,
    ctx,
    tolerance,
    startX,
    startY,
    fillR,
    fillG,
    fillB,
    fillA,
    callback
  ) {
    const cWidth = lowerCanvas.width;
    const cHeight = lowerCanvas.height;

    startX = Math.max(0, Math.min(Math.round(startX), cWidth - 1));
    startY = Math.max(0, Math.min(Math.round(startY), cHeight - 1));

    let id;
    try {
      id = ctx.getImageData(0, 0, cWidth, cHeight);
    } catch (e) {
      console.warn('Canvas getImageData failed (tainted):', e);
      return;
    }
    const filledImageData = ctx.createImageData(cWidth, cHeight);

    const startPos = (startY * cWidth + startX) * 4;
    const startR = id.data[startPos + 0];
    const startG = id.data[startPos + 1];
    const startB = id.data[startPos + 2];
    const startA = id.data[startPos + 3];

    // Already target color?
    if (
      Math.abs(fillR - startR) <= tolerance &&
      Math.abs(fillG - startG) <= tolerance &&
      Math.abs(fillB - startB) <= tolerance &&
      Math.abs(fillA - startA) <= tolerance
    ) {
      return;
    }

    function shouldFill(pos) {
      return (
        Math.abs(id.data[pos + 0] - startR) <= tolerance &&
        Math.abs(id.data[pos + 1] - startG) <= tolerance &&
        Math.abs(id.data[pos + 2] - startB) <= tolerance
      );
    }

    function doFill(pos) {
      id.data[pos + 0] = fillR;
      id.data[pos + 1] = fillG;
      id.data[pos + 2] = fillB;
      id.data[pos + 3] = fillA;

      filledImageData.data[pos + 0] = fillR;
      filledImageData.data[pos + 1] = fillG;
      filledImageData.data[pos + 2] = fillB;
      filledImageData.data[pos + 3] = fillA;
    }

    const stack = [[startX, startY]];
    let minX = startX;
    let maxX = startX;
    let minY = startY;
    let maxY = startY;

    while (stack.length > 0) {
      const [curX, curY] = stack.pop();
      let y = curY;
      let pos = (y * cWidth + curX) * 4;

      while (y >= 0 && shouldFill(pos)) {
        y--;
        pos = (y * cWidth + curX) * 4;
      }

      let reachLeft = false;
      let reachRight = false;

      while (true) {
        y++;
        pos = (y * cWidth + curX) * 4;

        if (!(y < cHeight && shouldFill(pos))) {
          break;
        }

        doFill(pos);

        if (curX < minX) minX = curX;
        if (curX > maxX) maxX = curX;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;

        if (curX > 0) {
          if (shouldFill(pos - 4)) {
            if (!reachLeft) {
              stack.push([curX - 1, y]);
              reachLeft = true;
            }
          } else if (reachLeft) {
            reachLeft = false;
          }
        }

        if (curX < cWidth - 1) {
          if (shouldFill(pos + 4)) {
            if (!reachRight) {
              stack.push([curX + 1, y]);
              reachRight = true;
            }
          } else if (reachRight) {
            reachRight = false;
          }
        }
      }
    }

    const filledWidth = maxX - minX + 1;
    const filledHeight = maxY - minY + 1;
    if (filledWidth <= 0 || filledHeight <= 0) return;

    // Crop only the filled region
    const cropped = ctx.createImageData(filledWidth, filledHeight);
    for (let curY = minY; curY <= maxY; curY++) {
      for (let curX = minX; curX <= maxX; curX++) {
        const srcPos = (curY * cWidth + curX) * 4;
        const destPos = ((curY - minY) * filledWidth + (curX - minX)) * 4;
        cropped.data[destPos + 0] = filledImageData.data[srcPos + 0];
        cropped.data[destPos + 1] = filledImageData.data[srcPos + 1];
        cropped.data[destPos + 2] = filledImageData.data[srcPos + 2];
        cropped.data[destPos + 3] = filledImageData.data[srcPos + 3];
      }
    }

    callback(cropped, minX, minY, filledWidth, filledHeight);
  }

  class BucketFill extends FabricBaseBrush {
    constructor(canvas, options = {}) {
      super(canvas);
      this.canvas = canvas;
      this.tolerance = options.tolerance !== undefined ? options.tolerance : 32;
      this.fill = options.fill || '#3B82F6';
    }

    setFill(fill) {
      this.fill = fill;
    }

    setColor(color) {
      this.fill = color;
    }

    setTolerance(tolerance) {
      this.tolerance = tolerance;
    }

    onMouseDown(pointer) {
      const fillColor = (!this.fill || this.fill === 'transparent') ? '#000000' : this.fill;
      this.fillArea(pointer.x, pointer.y, fillColor, this.canvas);
      if (global.BrushSounds && global.BrushSounds.playSplash) {
        global.BrushSounds.playSplash();
      }
    }

    onMouseMove() {}
    onMouseUp() { return false; }

    fillArea(sceneX, sceneY, fillColor, canvas) {
      const lowerCanvas = canvas.lowerCanvasEl;
      if (!lowerCanvas) return;
      const ctx = lowerCanvas.getContext('2d');
      if (!ctx) return;

      const [fillR, fillG, fillB] = hexToRgb(fillColor);
      const fillA = 255;

      // Coordinate systems in Fabric 7:
      // sceneX, sceneY are the pointer coordinates in virtual canvas space.
      // lowerCanvasEl has dimensions: lowerCanvas.width x lowerCanvas.height (in physical device pixels).
      // CSS display dimensions: canvas.width x canvas.height (or getWidth(), getHeight()).
      const cssWidth = canvas.getWidth ? canvas.getWidth() : (canvas.width || lowerCanvas.width);
      const cssHeight = canvas.getHeight ? canvas.getHeight() : (canvas.height || lowerCanvas.height);
      const retinaRatioX = lowerCanvas.width / cssWidth;
      const retinaRatioY = lowerCanvas.height / cssHeight;

      const vpt = canvas.viewportTransform || [1, 0, 0, 1, 0, 0];
      const zoom = canvas.getZoom ? canvas.getZoom() : 1;

      // Compute physical pixel point on lowerCanvasEl
      const screenX = (sceneX * zoom) + vpt[4];
      const screenY = (sceneY * zoom) + vpt[5];
      const physicalX = screenX * retinaRatioX;
      const physicalY = screenY * retinaRatioY;

      drawFill(
        lowerCanvas,
        ctx,
        this.tolerance,
        physicalX,
        physicalY,
        fillR,
        fillG,
        fillB,
        fillA,
        function (croppedImageData, minX, minY, filledWidth, filledHeight) {
          const tempCanvas = document.createElement('canvas');
          tempCanvas.width = filledWidth;
          tempCanvas.height = filledHeight;
          const tempCtx = tempCanvas.getContext('2d');
          if (!tempCtx) return;

          tempCtx.putImageData(croppedImageData, 0, 0);
          const dataURL = tempCanvas.toDataURL();

          const fabricRef = global.fabric;
          if (!fabricRef) return;

          // Convert physical bounding box back to virtual scene-space coordinates
          const screenMinX = minX / retinaRatioX;
          const screenMinY = minY / retinaRatioY;
          const finalSceneLeft = (screenMinX - vpt[4]) / zoom;
          const finalSceneTop  = (screenMinY - vpt[5]) / zoom;

          const finalScaleX = 1 / (zoom * retinaRatioX);
          const finalScaleY = 1 / (zoom * retinaRatioY);

          const placeImage = function (img) {
            img.set({
              left: finalSceneLeft,
              top: finalSceneTop,
              originX: 'left',
              originY: 'top',
              scaleX: finalScaleX,
              scaleY: finalScaleY,
              selectable: false,
              evented: false
            });

            canvas.add(img);
            if (typeof img.sendToBack === 'function') {
              img.sendToBack();
            }
            canvas.requestRenderAll();
            if (canvas.saveHistory) canvas.saveHistory();
          };

          // Use HTMLImageElement with explicit crossOrigin to never taint canvas
          const cleanImg = new Image();
          cleanImg.crossOrigin = 'anonymous';
          cleanImg.onload = function () {
            let fabricImg;
            if (fabricRef.FabricImage) {
              fabricImg = new fabricRef.FabricImage(cleanImg);
            } else if (fabricRef.Image) {
              fabricImg = new fabricRef.Image(cleanImg);
            }
            if (fabricImg) placeImage(fabricImg);
          };
          cleanImg.src = dataURL;
        }
      );
    }
  }

  global.BucketFill = BucketFill;
  global.PaintBucketBrush = BucketFill;
})(typeof window !== 'undefined' ? window : this);
