const wb = document.getElementById('whiteboard');
const toolCards = document.querySelectorAll('.square-card');
const swatchCircles = document.querySelectorAll('.swatch-circle');
const sizeBtns = document.querySelectorAll('.tip-pill');

// Actions
const btnUndo = document.getElementById('btnUndo');
const btnRedo = document.getElementById('btnRedo');
const btnClear = document.getElementById('btnClear');
const btnColoringPage = document.getElementById('btnColoringPage');
const bgFileInput = document.getElementById('bgFileInput');
const btnSaveImage = document.getElementById('btnSaveImage');

// Modal
const coloringModal = document.getElementById('coloringModal');
const btnCloseModal = document.getElementById('btnCloseModal');

let currentSelectedColor = '#1E293B';
let currentSelectedWidth = 12;

customElements.whenDefined('whiteboard-element').then(() => {
  const controller = wb.getController();
  if (!controller) return;

  // 1. Register kid-friendly modular brushes
  controller.registerBrush('bucket', (c) => new PaintBucketBrush(c, { fill: currentSelectedColor }));
  controller.registerBrush('puppy', (c) => new PuppyPawsBrush(c));
  controller.registerBrush('confetti', (c) => new ConfettiBrush(c));
  controller.registerBrush('rainbow', (c) => new RainbowBrush(c));
  controller.registerBrush('stars', (c) => new StarStampBrush(c));
  controller.registerBrush('bubbles', (c) => new BubbleBrush(c));
  controller.registerBrush('laser', (c) => new LaserPointerBrush(c));

  // 2. Default tool: Pencil (freedraw)
  wb.setTool('freedraw');
  controller.setStyle({ color: currentSelectedColor, width: currentSelectedWidth });

  // 3. Tool Selection
  toolCards.forEach(btn => {
    btn.addEventListener('click', () => {
      const tool = btn.getAttribute('data-tool');
      toolCards.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      wb.setTool(tool);

      controller.setStyle({ color: currentSelectedColor, width: currentSelectedWidth });
      const activeBrush = controller.getCanvas()?.freeDrawingBrush;
      if (activeBrush && typeof activeBrush.setColor === 'function') {
        activeBrush.setColor(currentSelectedColor);
      }
    });
  });

  // 4. Color Swatches (Right Side) & Custom Color Wheel
  function applyColor(colorHex, activeEl) {
    currentSelectedColor = colorHex;
    document.querySelectorAll('.swatch-circle').forEach(c => c.classList.remove('active'));
    if (activeEl) activeEl.classList.add('active');

    controller.setStyle({ color: currentSelectedColor, fill: currentSelectedColor });
    const activeBrush = controller.getCanvas()?.freeDrawingBrush;
    if (activeBrush && typeof activeBrush.setColor === 'function') {
      activeBrush.setColor(currentSelectedColor);
    }
  }

  document.querySelectorAll('.swatch-circle:not(.rainbow-picker)').forEach(circle => {
    circle.addEventListener('click', () => {
      const color = circle.getAttribute('data-color');
      applyColor(color, circle);
    });
  });

  const customColorInput = document.getElementById('customColorInput');
  const customColorPickerWrapper = document.getElementById('customColorPickerWrapper');
  if (customColorInput && customColorPickerWrapper) {
    customColorInput.addEventListener('input', (e) => {
      applyColor(e.target.value, customColorPickerWrapper);
    });
    customColorInput.addEventListener('change', (e) => {
      applyColor(e.target.value, customColorPickerWrapper);
    });
  }

  // 5. Size Selection
  sizeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      sizeBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentSelectedWidth = parseInt(btn.getAttribute('data-size'), 10);
      controller.setStyle({ width: currentSelectedWidth });
    });
  });

  // 6. Action Handlers: Undo, Redo, Clear
  btnUndo?.addEventListener('click', () => controller.undo());
  btnRedo?.addEventListener('click', () => controller.redo());
  btnClear?.addEventListener('click', () => {
    if (confirm('Clear entire drawing?')) {
      controller.clearCanvas();
    }
  });

  // 7. Visual Coloring Book Modal Logic
  btnColoringPage?.addEventListener('click', () => {
    coloringModal?.classList.add('open');
  });

  btnCloseModal?.addEventListener('click', () => {
    coloringModal?.classList.remove('open');
  });

  coloringModal?.addEventListener('click', (e) => {
    if (e.target === coloringModal) {
      coloringModal?.classList.remove('open');
    }
  });

  // Keep track of active coloring page image element to support seamless refitting on screen resize / orientation change
  let activeColoringImg = null;
  let activeColoringFabricObj = null;

  // Universal Image Loader: dynamically calculates exact viewport boundaries and fits cleanly
  function placeImageOnCanvas(imgElement) {
    if (!imgElement) return;
    activeColoringImg = imgElement;

    // Clear canvas first so new image starts on fresh board
    controller.clearCanvas();

    const canvas = controller.getCanvas();
    if (!canvas) return;
    const fabricRef = window.fabric;
    if (!fabricRef) return;

    // 1. Measure real visible container dimensions
    const container = document.querySelector('.center-canvas-area') || wb;
    const rect = container?.getBoundingClientRect();
    const visibleWidth = Math.max(280, rect?.width || canvas.getWidth?.() || window.innerWidth);
    const visibleHeight = Math.max(280, rect?.height || canvas.getHeight?.() || window.innerHeight);

    // Sync canvas dimensions to visible viewport if needed
    if (typeof controller.setDimensions === 'function') {
      controller.setDimensions(visibleWidth, visibleHeight);
    }

    const imgWidth = imgElement.naturalWidth || imgElement.width || 600;
    const imgHeight = imgElement.naturalHeight || imgElement.height || 700;

    // Use generous margin (90% on desktop, 94% on mobile) so lines are large and easy to tap
    const paddingFactor = window.innerWidth <= 640 ? 0.94 : 0.88;
    const scale = Math.min((visibleWidth * paddingFactor) / imgWidth, (visibleHeight * paddingFactor) / imgHeight);

    const fabricImage = new fabricRef.Image(imgElement, {
      originX: 'center',
      originY: 'center',
      left: visibleWidth / 2,
      top: visibleHeight / 2,
      scaleX: scale,
      scaleY: scale,
      selectable: false,
      evented: false,
      crossOrigin: 'anonymous'
    });

    activeColoringFabricObj = fabricImage;
    canvas.add(fabricImage);
    if (typeof fabricImage.sendToBack === 'function') {
      fabricImage.sendToBack();
    }
    canvas.requestRenderAll();
    if (canvas?.saveHistory) canvas.saveHistory();

    // Switch automatically to Paint Bucket tool
    const bucketBtn = document.querySelector('.square-card[data-tool="bucket"]');
    if (bucketBtn) bucketBtn.click();
  }

  // Auto-refit coloring page when rotating phone / resizing window
  window.addEventListener('resize', () => {
    if (!activeColoringImg || !activeColoringFabricObj) return;
    const canvas = controller.getCanvas();
    if (!canvas) return;

    const container = document.querySelector('.center-canvas-area') || wb;
    const rect = container?.getBoundingClientRect();
    const visibleWidth = Math.max(280, rect?.width || canvas.getWidth?.() || window.innerWidth);
    const visibleHeight = Math.max(280, rect?.height || canvas.getHeight?.() || window.innerHeight);

    const imgWidth = activeColoringImg.naturalWidth || activeColoringImg.width || 600;
    const imgHeight = activeColoringImg.naturalHeight || activeColoringImg.height || 700;

    const paddingFactor = window.innerWidth <= 640 ? 0.94 : 0.88;
    const scale = Math.min((visibleWidth * paddingFactor) / imgWidth, (visibleHeight * paddingFactor) / imgHeight);

    activeColoringFabricObj.set({
      left: visibleWidth / 2,
      top: visibleHeight / 2,
      scaleX: scale,
      scaleY: scale
    });
    activeColoringFabricObj.setCoords();
    canvas.requestRenderAll();
  });

  // Load image from any online URL (PNG, JPG, SVG, WebP)
  function loadColoringFromUrl(url) {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      placeImageOnCanvas(img);
    };
    img.onerror = (e) => {
      console.warn('Image failed to load via URL:', url, e);
      // Fallback without crossOrigin
      const fallbackImg = new Image();
      fallbackImg.onload = () => placeImageOnCanvas(fallbackImg);
      fallbackImg.src = url;
    };
    img.src = url;
  }

  // Render thumbnails dynamically from coloring-pages.json
  const pagesGrid = document.querySelector('.coloring-pages-grid');

  function renderColoringPages(pages) {
    if (!pagesGrid || !Array.isArray(pages)) return;
    pagesGrid.innerHTML = pages.map(page => `
      <div class="coloring-thumb-card" data-url="${page.url}">
        <div style="width: 80px; height: 80px; display: flex; align-items: center; justify-content: center; pointer-events: none;">
          <img src="${page.url}" alt="${page.title}" loading="lazy" style="max-width: 75px; max-height: 75px; object-fit: contain;" />
        </div>
        <span>${page.title}</span>
      </div>
    `).join('');

    pagesGrid.querySelectorAll('.coloring-thumb-card').forEach(card => {
      card.addEventListener('click', () => {
        const url = card.getAttribute('data-url');
        coloringModal?.classList.remove('open');
        loadColoringFromUrl(url);
      });
    });
  }

  // Fetch from coloring-pages.json
  fetch('./coloring-pages.json')
    .then(res => res.json())
    .then(data => renderColoringPages(data))
    .catch(err => {
      console.warn('Could not load coloring-pages.json via fetch:', err);
    });

  // User file upload: supports any image format
  bgFileInput?.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function (evt) {
      const img = new Image();
      img.onload = () => {
        placeImageOnCanvas(img);
      };
      img.src = evt.target.result;
    };
    reader.readAsDataURL(file);
    bgFileInput.value = '';
  });

  // 8. Download Current Artwork as Image (Save)
  btnSaveImage?.addEventListener('click', () => {
    controller.snapCanvas(`kids-artwork-${Date.now()}.png`, 2);
    if (window.BrushSounds && window.BrushSounds.playConfetti) {
      window.BrushSounds.playConfetti();
    }
  });

  // 9. Render Lucide icons
  if (window.lucide) window.lucide.createIcons();
  console.log('Creative Studio Ready with Modular Brushes & Coloring Pages!');
});
