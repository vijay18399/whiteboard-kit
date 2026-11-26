# WhiteboardKit

> A modular whiteboard and document annotation toolkit built on **Fabric.js** and **Lit**.

WhiteboardKit wraps Fabric.js into a production-ready layer equipped with built-in transaction history (Undo/Redo), multi-touch gesture navigation (Pan/Zoom), customizable brushes, object/pixel erasers, laser pointers, and geometric shapes.

It can be used in two ways:
1. **Ready-to-use Web Components**: `<whiteboard-element>`, `<whiteboard-toolbar>`, `<whiteboard-stylebar>`.
2. **Headless Controller**: `WhiteboardController` to build your own custom UI in **React**, **Angular**, **Vue**, or plain HTML/CSS.

---

## Features

- **Transaction-Based Undo / Redo**: Automatically records object additions, removals, transformations, and live freehand paths without manual state tracking.
- **Gesture-Based Pan & Zoom**: Smooth 2-finger trackpad pinch, touch pinch-to-zoom, middle-click drag, and mouse wheel navigation.
- **Built-in Drawing & Shape Tools**:
  - `freedraw`: Pressure-sensitive drawing via `perfect-freehand`.
  - `laser`: Fading neon laser pointer trail.
  - `magic-eraser` & `eraser`: Object-level and pixel-level erasure.
  - `selection`: Move, scale, rotate, clone, and delete handles.
  - `text`: On-canvas inline text insertion.
  - Geometric shapes: `rectangle`, `circle`, `triangle`, `diamond`, `star`, `arrow`, `line`.
- **Infinite Canvas & Finite Mode**:
  - Default: Infinite spatial whiteboard surface.
  - `finite: true`: Locked document/image bounds with 1-finger outer pan and doodle clipping for assignment markup and image annotation.
- **Custom Brush Plugin Architecture**: Register custom brushes via `controller.registerBrush(name, factory)`.
- **LocalStorage Persistence**: Auto-save and resume canvas state across browser refreshes.
- **Snapshot Export**: Export high-resolution PNG snapshots or raw JSON data.

---

## Installation

```bash
npm install whiteboard-kit fabric lit
```

*Peer Dependencies: `fabric` (^7.0.0) and `lit` (^3.0.0).*

---

## Quick Start (Web Component)

Add `<whiteboard-element>` directly to your HTML:

```html
<!doctype html>
<html>
<head>
  <script type="module">
    import 'whiteboard-kit';
  </script>
  <style>
    body { margin: 0; width: 100vw; height: 100vh; overflow: hidden; }
    whiteboard-element { width: 100%; height: 100%; display: block; }
  </style>
</head>
<body>
  <whiteboard-element
    active-tool="freedraw"
    enable-gestures="true">
  </whiteboard-element>
</body>
</html>
```

---

## Headless Usage (`WhiteboardController`)

If you want to build a completely custom UI in React, Angular, or Vue:

```typescript
import { WhiteboardController } from 'whiteboard-kit';

const canvasElement = document.getElementById('myCanvas') as HTMLCanvasElement;

const controller = new WhiteboardController({
  container: canvasElement,
  defaultTool: 'selection',
  finite: false,               // true for image annotator, false for infinite board
  enableLocalStorage: false    // persistence toggle
});

// Change active tools
controller.setTool('freedraw');
controller.setTool('laser');
controller.setTool('rectangle');
controller.setTool('magic-eraser');

// Style properties
controller.setStyle({
  color: '#2563eb',
  fill: 'transparent',
  width: 6
});

// History controls
controller.undo();
controller.redo();

// Zoom controls
controller.zoomIn();
controller.zoomOut();
controller.resetZoom();

// Export snapshot
controller.snapCanvas('my-artwork.png', 2);
```

---

## Built-in Tools Matrix

| Tool ID | Name | Description |
|---|---|---|
| `selection` | Select / Transform | Select, move, scale, rotate, clone, or delete items. |
| `panzoom` | Hand / Pan | Drag canvas viewport with mouse or single-touch drag. |
| `freedraw` | Pen / Freehand | Smooth pressure-sensitive pencil via `perfect-freehand`. |
| `laser` | Laser Pointer | Evanescent glowing laser trail that fades out automatically. |
| `magic-eraser` | Eraser | Discards whole objects on contact. |
| `eraser` | Pixel Eraser | Erases parts of paths using `@erase2d/fabric`. |
| `text` | Text Box | Click to insert editable text label. |
| `rectangle` | Rectangle | Drag to draw rectangle / square. |
| `circle` | Ellipse / Circle | Drag to draw circle. |
| `triangle` | Triangle | Drag to draw equilateral triangle. |
| `diamond` | Diamond | Drag to draw rhombus / diamond shape. |
| `star` | Star | Drag to draw 5-pointed star. |
| `arrow` | Arrow | Directed line with arrowhead. |
| `line` | Line | Straight connecting segment. |

---

## Custom Brush Plugin API

You can register any custom brush with `registerBrush`:

```typescript
import { BaseShapeBrush } from 'whiteboard-kit';

controller.registerBrush('my-custom-tool', (canvas) => {
  return new MyCustomBrush(canvas);
});

controller.setTool('my-custom-tool');
```

---

## Framework Integrations

See detailed sample code and run scripts in the [`examples/`](./examples/) folder:
- **[React Demo](./examples/react-demo/)**: React 18, Vite, floating dock bar, color swatches, Lucide icons.
- **[Angular Demo](./examples/angular-demo/)**: Angular 17+ standalone components with Angular Material.

---

## License

MIT © [Vijay](https://github.com/vijay18399)
