const wb = document.getElementById('whiteboard');
const railBtns = document.querySelectorAll('.board-rail-btn[data-tool]');

// Shapes Flyout
const btnShapesRail = document.getElementById('btnShapesRail');
const railShapesFlyout = document.getElementById('railShapesFlyout');
const shapeBtns = document.querySelectorAll('.flyout-item-btn[data-shape]');
const railActiveShapeIcon = document.getElementById('railActiveShapeIcon');

// Contextual Style Bar
const colorPills = document.querySelectorAll('.color-pill');
const strokePills = document.querySelectorAll('.stroke-pill');

// Header & History Controls
const btnUndo = document.getElementById('btnUndo');
const btnRedo = document.getElementById('btnRedo');
const btnDuplicate = document.getElementById('btnDuplicate');
const btnDelete = document.getElementById('btnDelete');
const btnAddImage = document.getElementById('btnAddImage');
const imageInput = document.getElementById('imageInput');

const btnImport = document.getElementById('btnImport');
const btnExport = document.getElementById('btnExport');
const btnSnapImage = document.getElementById('btnSnapImage');
const btnClearBoard = document.getElementById('btnClearBoard');
const btnZoomIn = document.getElementById('btnZoomIn');
const btnZoomOut = document.getElementById('btnZoomOut');
const btnResetZoom = document.getElementById('btnResetZoom');
const zoomText = document.getElementById('zoomText');

let selectedColor = '#050038';
let selectedWidth = 2;
let selectedShape = 'rectangle';

function closeFlyout() {
  railShapesFlyout?.classList.remove('open');
  btnShapesRail?.classList.remove('menu-open');
}

customElements.whenDefined('whiteboard-element').then(() => {
  const controller = wb?.getController();
  if (!controller) return;

  // Initialize tool
  wb.setTool('selection');
  controller.setStyle({ color: selectedColor, fill: 'transparent', width: selectedWidth });

  function activateTool(toolName) {
    const isShape = ['rectangle', 'circle', 'triangle', 'diamond', 'star'].includes(toolName);
    
    railBtns.forEach(b => {
      b.classList.toggle('active', b.getAttribute('data-tool') === toolName);
    });

    if (isShape) {
      selectedShape = toolName;
      btnShapesRail?.classList.add('active');
      shapeBtns.forEach(b => {
        b.classList.toggle('active', b.getAttribute('data-shape') === toolName);
      });
      const activeShapeBtn = document.querySelector(`.flyout-item-btn[data-shape="${toolName}"]`);
      const icon = activeShapeBtn?.querySelector('i')?.getAttribute('data-lucide') || 'square';
      railActiveShapeIcon?.setAttribute('data-lucide', icon);
      if (window.lucide) window.lucide.createIcons();
    } else {
      btnShapesRail?.classList.remove('active');
    }

    closeFlyout();
    wb.setTool(toolName);
    controller.setStyle({ color: selectedColor, width: selectedWidth });
  }

  // 1. Tool Selection Handlers (Rail)
  railBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const tool = btn.getAttribute('data-tool');
      if (tool) activateTool(tool);
    });
  });

  // 2. Shapes Sub-Flyout
  btnShapesRail?.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = railShapesFlyout?.classList.contains('open');
    closeFlyout();
    if (!isOpen) {
      railShapesFlyout?.classList.add('open');
      btnShapesRail.classList.add('menu-open');
      railBtns.forEach(b => b.classList.remove('active'));
      btnShapesRail.classList.add('active');
      wb.setTool(selectedShape);
    }
  });

  shapeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const shape = btn.getAttribute('data-shape') || 'rectangle';
      activateTool(shape);
    });
  });

  document.addEventListener('click', (e) => {
    if (!railShapesFlyout?.contains(e.target) && e.target !== btnShapesRail) {
      closeFlyout();
    }
  });

  // 3. Color & Stroke Style Handlers
  colorPills.forEach(pill => {
    pill.addEventListener('click', () => {
      colorPills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      selectedColor = pill.getAttribute('data-color') || '#050038';
      controller.setStyle({ color: selectedColor });
    });
  });

  strokePills.forEach(pill => {
    pill.addEventListener('click', () => {
      strokePills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      selectedWidth = parseInt(pill.getAttribute('data-width') || '2', 10);
      controller.setStyle({ width: selectedWidth });
    });
  });

  // 4. Object Actions
  btnDuplicate?.addEventListener('click', () => controller.duplicateObject());
  btnDelete?.addEventListener('click', () => controller.deleteObject());

  // 5. Image Upload
  btnAddImage?.addEventListener('click', () => imageInput?.click());
  imageInput?.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (file) {
      controller.addImage(file);
      imageInput.value = '';
      railBtns.forEach(b => b.classList.remove('active'));
      document.querySelector('.board-rail-btn[data-tool="selection"]')?.classList.add('active');
    }
  });

  // 6. Global Actions
  btnUndo?.addEventListener('click', () => controller.undo());
  btnRedo?.addEventListener('click', () => controller.redo());
  btnClearBoard?.addEventListener('click', () => {
    if (confirm('Clear the entire board?')) controller.clearCanvas();
  });

  // Update Undo / Redo button disabled states
  function updateHistoryState(canUndo, canRedo) {
    if (btnUndo) {
      btnUndo.disabled = !canUndo;
    }
    if (btnRedo) {
      btnRedo.disabled = !canRedo;
    }
  }

  // Initial state check
  updateHistoryState(controller.canUndo(), controller.canRedo());

  // Listen to standard DOM event fired by <whiteboard-element>
  wb?.addEventListener('history-change', (e) => {
    updateHistoryState(e.detail?.canUndo, e.detail?.canRedo);
  });

  btnImport?.addEventListener('click', () => controller.importCanvas());
  btnExport?.addEventListener('click', () => controller.exportCanvas('canvas-board.json'));
  btnSnapImage?.addEventListener('click', () => controller.snapCanvas('canvas-board-export.png', 2));

  // 7. Zoom HUD
  function updateZoom() {
    const z = controller.getZoom ? controller.getZoom() : 1;
    if (zoomText) zoomText.textContent = `${Math.round(z * 100)}%`;
  }

  btnZoomIn?.addEventListener('click', () => {
    controller.zoomIn();
    updateZoom();
  });

  btnZoomOut?.addEventListener('click', () => {
    controller.zoomOut();
    updateZoom();
  });

  btnResetZoom?.addEventListener('click', () => {
    controller.resetZoom();
    updateZoom();
  });

  // Synchronize active tool from keyboard shortcuts (V, H, P, E, R, etc.)
  wb?.addEventListener('tool-change', (e) => {
    const active = e.detail?.tool;
    if (active) activateTool(active);
    updateZoom();
  });

  // Standard keyboard shortcut listener
  window.addEventListener('keydown', (e) => {
    // Ignore modifier combinations
    if (e.ctrlKey || e.metaKey || e.altKey) return;

    // Ignore when user is typing in input, textarea, or contentEditable
    const activeEl = document.activeElement;
    const path = e.composedPath ? e.composedPath() : [];
    const isTyping = path.some((el) => {
      const node = el;
      return (
        node &&
        (node.tagName === 'INPUT' ||
          node.tagName === 'TEXTAREA' ||
          node.isContentEditable ||
          (node.shadowRoot && node.shadowRoot.activeElement?.tagName === 'INPUT'))
      );
    }) || (activeEl && (activeEl.tagName === 'INPUT' || activeEl.tagName === 'TEXTAREA' || activeEl.isContentEditable));

    // Also check if text editing on the whiteboard canvas
    const canvas = controller.getCanvas ? controller.getCanvas() : null;
    const activeObj = canvas?.getActiveObject();
    if (isTyping || (activeObj && activeObj.isEditing)) return;

    const KEY_TOOL_MAP = {
      'v': 'selection',
      'h': 'panzoom',
      'p': 'freedraw',
      'e': 'magic-eraser',
      's': selectedShape || 'rectangle',
      'r': 'rectangle',
      'c': 'circle',
      'a': 'arrow',
      'l': 'line',
      't': 'text'
    };

    const key = e.key.toLowerCase();
    const mappedTool = KEY_TOOL_MAP[key];
    if (mappedTool) {
      e.preventDefault();
      activateTool(mappedTool);
    }
  });

  if (window.lucide) window.lucide.createIcons();
});
