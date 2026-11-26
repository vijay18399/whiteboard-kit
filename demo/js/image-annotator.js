import { EMOJI_DATABASE } from './emoji-data.js';
import { PanZoomPencilBrush } from '../brushes/panzoom-pencil.brush.js';

const wb = document.getElementById('wb');
let controller = null;

let currentColor = '#00a884';
let currentStrokeWidth = 8;
let activeTool = 'freedraw';

// UI Elements
const btnMainMenu = document.getElementById('btnMainMenu');
const headerDropdownMenu = document.getElementById('headerDropdownMenu');
const menuFileInput = document.getElementById('menuFileInput');
const btnMenuDownload = document.getElementById('btnMenuDownload');
const btnMenuReset = document.getElementById('btnMenuReset');

const btnUndo = document.getElementById('btnUndo');
const btnRedo = document.getElementById('btnRedo');
const btnSelect = document.getElementById('btnSelect');
const btnPan = document.getElementById('btnPan');
const btnStickers = document.getElementById('btnStickers');
const emojiDropdownMenu = document.getElementById('emojiDropdownMenu');
const btnText = document.getElementById('btnText');
const btnPen = document.getElementById('btnPen');
const btnEraser = document.getElementById('btnEraser');
const btnZoomIn = document.getElementById('btnZoomIn');
const btnZoomOut = document.getElementById('btnZoomOut');
const zoomLevelText = document.getElementById('zoomLevelText');

const stickersGrid = document.getElementById('stickersGrid');

const colorPresetsRow = document.getElementById('colorPresetsRow');
const toast = document.getElementById('toast');

function showToast(msg) {
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2200);
}

const imageWrapper = document.getElementById('imageWrapper');
let activeImageSrc = null;

const MIN_ZOOM = 1.0; // 100%
const MAX_ZOOM = 5.0; // 500%

function updateZoomDisplay() {
  if (!controller || !zoomLevelText) return;
  const zoom = controller.getZoom() || 1;
  zoomLevelText.textContent = `${Math.round(zoom * 100)}%`;
}

function zoomCanvas(factor) {
  if (!controller) return;
  const canvas = controller.getCanvas();
  if (!canvas) return;
  const curZoom = canvas.getZoom() || 1;
  const newZoom = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, curZoom * factor));
  const center = new window.fabric.Point((canvas.getWidth() || 800) / 2, (canvas.getHeight() || 600) / 2);
  canvas.zoomToPoint(center, newZoom);
  updateZoomDisplay();
}

function resetZoomCanvas() {
  if (!controller) return;
  const canvas = controller.getCanvas();
  if (!canvas) return;
  canvas.setViewportTransform([1, 0, 0, 1, 0, 0]);
  canvas.renderAll();
  updateZoomDisplay();
}

let imageBounds = { left: 0, top: 0, width: 800, height: 600, scale: 1 };

let currentImageElement = null;

function fitAndSetBackgroundImage(img, isNewImage = false) {
  if (!controller || !img) return;
  currentImageElement = img;

  const canvas = controller.getCanvas();

  // When loading a brand new image, remove all existing objects and clear history
  if (isNewImage && canvas) {
    const objects = canvas.getObjects() ? [...canvas.getObjects()] : [];
    objects.forEach(obj => canvas.remove(obj));
    canvas.discardActiveObject();
    if (typeof canvas.clearHistory === 'function') {
      canvas.clearHistory();
    }
    controller.clearLocalStorage();
  }

  const natW = img.naturalWidth || img.width || 800;
  const natH = img.naturalHeight || img.height || 600;

  // Viewport dimensions fill the entire available screen window space
  const viewportW = Math.max(300, window.innerWidth || document.documentElement.clientWidth || 1200);
  const viewportH = Math.max(300, window.innerHeight || document.documentElement.clientHeight || 800);

  // Utilize 100% of the entire screen space (no margins/paddings)
  const scale = Math.min(viewportW / natW, viewportH / natH);

  const scaledW = Math.round(natW * scale);
  const scaledH = Math.round(natH * scale);
  const posX = Math.round((viewportW - scaledW) / 2);
  const posY = Math.round((viewportH - scaledH) / 2);

  imageBounds = {
    left: posX,
    top: posY,
    width: scaledW,
    height: scaledH,
    scale: scale,
    naturalWidth: natW,
    naturalHeight: natH
  };

  // Canvas size fills the full viewport screen!
  controller.setDimensions(viewportW, viewportH);

  if (!canvas || !window.fabric) return;

  canvas.backgroundColor = '#0b141a';

  const bgImg = new window.fabric.FabricImage(img, {
    scaleX: scale,
    scaleY: scale,
    originX: 'left',
    originY: 'top',
    left: posX,
    top: posY,
    selectable: false,
    evented: false,
    erasable: false
  });

  // Assign directly to canvas backgroundImage
  canvas.backgroundImage = bgImg;
  canvas.requestRenderAll();
  
  // Clear any previous history so undo/redo starts fresh from the loaded image baseline
  if (typeof canvas.clearHistory === 'function') {
    canvas.clearHistory();
  }

  // Reset zoom to 100% on new image load
  resetZoomCanvas();
}

function loadImageSource(src) {
  if (!controller) return;
  activeImageSrc = src;
  const img = new Image();
  img.crossOrigin = 'anonymous';
  img.onload = () => {
    fitAndSetBackgroundImage(img, true);
    showToast('Image loaded as background');
  };
  img.onerror = () => {
    // Retry without crossOrigin
    const fallback = new Image();
    fallback.onload = () => {
      fitAndSetBackgroundImage(fallback, true);
      showToast('Image loaded as background');
    };
    fallback.src = src;
  };
  img.src = src;
}

// Window resize re-scales canvas and background proportionally to viewport
// On mobile devices, ignore window resize if an IText object is currently being edited
// to prevent the virtual keyboard open/close from re-rendering and blowing away the text!
window.addEventListener('resize', () => {
  if (controller) {
    const canvas = controller.getCanvas();
    const activeObj = canvas?.getActiveObject();
    if (activeObj && activeObj.isEditing) {
      return;
    }
    if (currentImageElement) {
      fitAndSetBackgroundImage(currentImageElement);
    } else if (activeImageSrc) {
      const img = new Image();
      img.onload = () => fitAndSetBackgroundImage(img);
      img.src = activeImageSrc;
    }
  }
});

function applyColor() {
  if (!controller) return;
  controller.setStyle({
    color: currentColor,
    fill: currentColor,
    width: currentStrokeWidth
  });
  document.querySelectorAll('.preset-dot').forEach(dot => {
    dot.classList.toggle('active', dot.getAttribute('data-color') === currentColor);
  });
}

function setTool(toolName) {
  activeTool = toolName;
  btnSelect?.classList.remove('active');
  btnPan?.classList.remove('active');
  btnPen?.classList.remove('active');
  btnText?.classList.remove('active');
  btnEraser?.classList.remove('active');

  if (!controller) return;

  if (toolName === 'selection') {
    btnSelect?.classList.add('active');
    wb.setTool('selection');
    colorPresetsRow?.classList.add('hidden');
  } else if (toolName === 'panzoom') {
    btnPan?.classList.add('active');
    wb.setTool('panzoom');
    colorPresetsRow?.classList.add('hidden');
  } else if (toolName === 'panzoom-pencil' || toolName === 'freedraw') {
    btnPen?.classList.add('active');
    wb.setTool('panzoom-pencil');
    applyColor();
    colorPresetsRow?.classList.remove('hidden');
  } else if (toolName === 'text') {
    btnText?.classList.add('active');
    wb.setTool('text');
    applyColor();
    colorPresetsRow?.classList.remove('hidden');
  } else if (toolName === 'eraser') {
    btnEraser?.classList.add('active');
    wb.setTool('magic-eraser');
    colorPresetsRow?.classList.add('hidden');
  }
}

function isPointInsidePhoto(point) {
  if (!imageBounds) return true;
  return point.x >= imageBounds.left && point.x <= (imageBounds.left + imageBounds.width) &&
         point.y >= imageBounds.top && point.y <= (imageBounds.top + imageBounds.height);
}

function getImageClipPath() {
  if (!imageBounds || !window.fabric?.Rect) return null;
  return new window.fabric.Rect({
    left: imageBounds.left,
    top: imageBounds.top,
    width: imageBounds.width,
    height: imageBounds.height,
    originX: 'left',
    originY: 'top',
    absolutePositioned: true
  });
}

function setupAfterReady() {
  if (!controller) return;

  // Register WhatsApp-style panzoom pencil with photo bounds check & outer panning
  controller.registerBrush('panzoom-pencil', (c) => new PanZoomPencilBrush(c, MIN_ZOOM, MAX_ZOOM, true, () => imageBounds));

  // Restrict text creation to inside photo area
  if (window.WhiteboardKit?.TextCreatorBrush) {
    controller.registerBrush('text', (c) => new window.WhiteboardKit.TextCreatorBrush(c, isPointInsidePhoto));
  }

  // Load real sample photo directly with proper viewport scaling
  loadImageSource('./assets/sample-photo.jpg');
  setTool('panzoom-pencil');
}

// Initialize once whiteboard-element custom element is ready
customElements.whenDefined('whiteboard-element').then(() => {
  controller = wb.getController();
  const initCanvasEvents = () => {
    if (!controller) return;
    controller.minZoom = 1.0;
    controller.maxZoom = 5.0;
    const canvas = controller.getCanvas();
    if (canvas) {
      canvas.on('object:added', (e) => {
        const obj = e.target;
        if (!obj || obj === canvas.backgroundImage) return;
        // Clip all added objects (text, paths, shapes) to image bounds if clipPath not already set
        if (!obj.clipPath && imageBounds) {
          const clip = getImageClipPath();
          if (clip) {
            obj.clipPath = clip;
            canvas.requestRenderAll();
          }
        }
      });

      canvas.on('zoom:change', (opt) => {
        const curZoom = canvas.getZoom();
        if (curZoom < MIN_ZOOM) {
          canvas.setZoom(MIN_ZOOM);
          canvas.renderAll();
        } else if (curZoom > MAX_ZOOM) {
          canvas.setZoom(MAX_ZOOM);
          canvas.renderAll();
        }
        updateZoomDisplay();
      });
    }
  };

  if (!controller) {
    setTimeout(() => {
      controller = wb.getController();
      setupAfterReady();
      initCanvasEvents();
    }, 60);
  } else {
    setupAfterReady();
    initCanvasEvents();
  }
});

// Top Bar Buttons
btnSelect?.addEventListener('click', () => setTool('selection'));
btnPan?.addEventListener('click', () => setTool('panzoom'));
btnPen?.addEventListener('click', () => setTool('freedraw'));
btnText?.addEventListener('click', () => setTool('text'));
btnEraser?.addEventListener('click', () => setTool('eraser'));

// Zoom Buttons with 50% min and 500% max bounds
btnZoomIn?.addEventListener('click', () => zoomCanvas(1.25));
btnZoomOut?.addEventListener('click', () => zoomCanvas(0.8));
zoomLevelText?.addEventListener('click', () => resetZoomCanvas());

btnUndo?.addEventListener('click', () => {
  if (controller) controller.undo();
});

btnRedo?.addEventListener('click', () => {
  if (controller) controller.redo();
});

// Top-Left Header Menu (Upload, Download, Reset)
btnMainMenu?.addEventListener('click', (e) => {
  e.stopPropagation();
  headerDropdownMenu?.classList.toggle('open');
});

// User Photo Upload Listeners
function handleUserUpload(file) {
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (evt) => {
    loadImageSource(evt.target.result);
  };
  reader.readAsDataURL(file);
}

menuFileInput?.addEventListener('change', (e) => {
  handleUserUpload(e.target.files?.[0]);
  e.target.value = '';
  headerDropdownMenu?.classList.remove('open');
});

btnMenuDownload?.addEventListener('click', () => {
  headerDropdownMenu?.classList.remove('open');
  if (!controller) return;
  const canvas = controller.getCanvas();
  if (!canvas) return;

  const currentVpt = canvas.viewportTransform ? [...canvas.viewportTransform] : [1, 0, 0, 1, 0, 0];
  const currentBg = canvas.backgroundColor;

  // Temporarily reset viewport to 1:1
  canvas.setViewportTransform([1, 0, 0, 1, 0, 0]);
  canvas.backgroundColor = 'transparent';
  canvas.renderAll();

  let dataUrl;
  try {
    const left = imageBounds.left || 0;
    const top = imageBounds.top || 0;
    const width = imageBounds.width || canvas.getWidth();
    const height = imageBounds.height || canvas.getHeight();
    // Multiplier for crisp output
    const mult = Math.max(1, (imageBounds.naturalWidth || width) / width);

    dataUrl = canvas.toDataURL({
      format: 'png',
      left: left,
      top: top,
      width: width,
      height: height,
      multiplier: mult
    });
  } finally {
    canvas.setViewportTransform(currentVpt);
    canvas.backgroundColor = currentBg;
    canvas.renderAll();
  }

  if (dataUrl) {
    const link = document.createElement('a');
    link.download = `annotated-image-${Date.now()}.png`;
    link.href = dataUrl;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  showToast('Image downloaded!');
});

btnMenuReset?.addEventListener('click', () => {
  headerDropdownMenu?.classList.remove('open');
  if (!controller) return;
  controller.clearCanvas();
  // Restore current background
  if (activeImageSrc) {
    const img = new Image();
    img.onload = () => fitAndSetBackgroundImage(img);
    img.src = activeImageSrc;
  }
  showToast('Annotations reset');
});

// Close open menus when clicking outside
window.addEventListener('click', (e) => {
  if (!e.target.closest('.header-menu-wrapper')) {
    headerDropdownMenu?.classList.remove('open');
  }
  if (!e.target.closest('.emoji-menu-wrapper')) {
    emojiDropdownMenu?.classList.remove('open');
  }
});

// Floating Emoji Popup Menu
let activeStickerCategory = 'all';

function renderStickers(category) {
  if (!stickersGrid) return;
  stickersGrid.innerHTML = '';
  let list = [];
  if (category === 'all') {
    list = [
      ...(EMOJI_DATABASE.reactions || []),
      ...(EMOJI_DATABASE.grading || []),
      ...(EMOJI_DATABASE.symbols || [])
    ];
  } else {
    list = EMOJI_DATABASE[category] || EMOJI_DATABASE.reactions;
  }

  list.forEach(item => {
    const div = document.createElement('div');
    div.className = 'sticker-item';
    div.title = item.name;
    div.setAttribute('data-url', item.url);
    div.setAttribute('data-name', item.name);
    div.innerHTML = `<img src="${item.url}" alt="${item.name}" loading="lazy" />`;
    stickersGrid.appendChild(div);
  });
}

document.querySelectorAll('.emoji-tab').forEach(tab => {
  tab.addEventListener('click', (e) => {
    e.stopPropagation();
    document.querySelectorAll('.emoji-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    activeStickerCategory = tab.getAttribute('data-category');
    renderStickers(activeStickerCategory);
  });
});

btnStickers?.addEventListener('click', (e) => {
  e.stopPropagation();
  emojiDropdownMenu?.classList.toggle('open');
  if (emojiDropdownMenu?.classList.contains('open')) {
    renderStickers(activeStickerCategory);
  }
});

stickersGrid?.addEventListener('click', async (e) => {
  const item = e.target.closest('.sticker-item');
  if (!item || !controller) return;
  const url = item.getAttribute('data-url');
  const name = item.getAttribute('data-name');

  try {
    const canvas = controller.getCanvas();
    if (canvas && typeof fabric !== 'undefined') {
      const response = await fetch(url);
      const svgText = await response.text();
      const parsed = await fabric.loadSVGFromString(svgText);
      const svgElements = parsed.objects.filter(obj => obj !== null);
      const stickerObj = fabric.util.groupSVGElements(svgElements, parsed.options);

      const canvasW = canvas.getWidth() || 800;
      const canvasH = canvas.getHeight() || 600;

      const targetSize = 72;
      const curW = stickerObj.width || 36;
      const curH = stickerObj.height || 36;
      const scale = targetSize / Math.max(curW, curH);

      const imgCenterX = imageBounds ? (imageBounds.left + imageBounds.width / 2) : (canvasW / 2);
      const imgCenterY = imageBounds ? (imageBounds.top + imageBounds.height / 2) : (canvasH / 2);

      const clip = getImageClipPath();

      stickerObj.set({
        scaleX: scale,
        scaleY: scale,
        originX: 'center',
        originY: 'center',
        left: imgCenterX + (Math.random() * 60 - 30),
        top: imgCenterY + (Math.random() * 40 - 20),
        selectable: true,
        evented: true,
        clipPath: clip || undefined
      });

      stickerObj.erasable = true;
      canvas.add(stickerObj);
      canvas.setActiveObject(stickerObj);
      canvas.renderAll();
      canvas.saveHistory();

      // Switch active tool and UI state cleanly to selection
      setTool('selection');
    }

    emojiDropdownMenu?.classList.remove('open');
    showToast(`Sticker added: ${name}`);
  } catch (err) {
    console.error('Failed to stamp sticker:', err);
  }
});

// Preset Color Dots
document.querySelectorAll('.preset-dot').forEach(dot => {
  dot.addEventListener('click', () => {
    currentColor = dot.getAttribute('data-color');
    applyColor();
  });
});

// Stroke Thickness Buttons
document.querySelectorAll('.thickness-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.thickness-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentStrokeWidth = parseInt(btn.getAttribute('data-size'), 10);
    applyColor();
  });
});
