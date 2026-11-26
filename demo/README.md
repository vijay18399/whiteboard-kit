# WhiteboardKit Standalone Demos

This directory contains standalone HTML pages demonstrating the components, brushes, and controller configurations.

## Running Locally

From the project root:
```bash
npm install
npm run build
npm run dev
```

Or serve statically:
```bash
npx serve .
```

---

## Included Demos

1. **[Image Annotator](./image-annotator.html)**:
   - Finite document canvas with auto-scaling to screen width/height.
   - 1-finger outer background panning.
   - Bounding-box doodle clipping (annotations cannot spill outside image).
   - High-res vector emoji stickers and sticky notes.
   - High-DPI PNG export.

2. **[Whiteboard Studio](./whiteboard-studio.html)**:
   - Full reference infinite whiteboard using Lit Web Components (`<whiteboard-element>`, `<whiteboard-toolbar>`, `<whiteboard-stylebar>`).
   - Smooth 2-finger trackpad/touch pinch zoom and wheel pan.
   - LocalStorage auto-save.

3. **[Custom Brushes & Coloring Studio](./custom-brushes.html)**:
   - Demonstrates the brush plugin API: rainbow trails, star stamps, puppy paws, bubble marks, confetti particles, laser pointer, and flood fill paint bucket.
   - Loads SVG coloring pages dynamically.

4. **[Custom Toolbar](./custom-toolbar.html)**:
   - Headless integration demo showing how to drive `WhiteboardController` from a custom HTML/CSS toolbar without using default Lit UI elements.
