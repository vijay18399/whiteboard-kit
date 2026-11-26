# React Demo for WhiteboardKit

A modern React 18 application integrating `whiteboard-kit` with a floating dock bar, custom color palette, shape drawers, and laser pointer.

## Architecture

- **React 18 + Vite + TypeScript**
- **Headless Mode**: Uses `<whiteboard-element>` web component in the DOM, controlled via `WhiteboardController` ref.
- **Icons**: `lucide-react`.
- **CSS**: Pure scoped CSS with glassmorphic surfaces (`index.css`).

---

## Running the Demo

From this directory:
```bash
npm install
npm run dev
```

Server runs on:
👉 `http://localhost:5173`

---

## Integration Code Example

```tsx
import React, { useEffect, useRef, useState } from 'react';
import 'whiteboard-kit';
import type { WhiteboardController, ToolType } from 'whiteboard-kit';

export default function WhiteboardApp() {
  const wbRef = useRef<any>(null);
  const [controller, setController] = useState<WhiteboardController | null>(null);

  useEffect(() => {
    customElements.whenDefined('whiteboard-element').then(() => {
      if (wbRef.current) {
        const ctrl = wbRef.current.getController();
        setController(ctrl);
        ctrl.setStyle({ color: '#1e1e1e', width: 4 });
      }
    });
  }, []);

  return (
    <div style={{ width: '100vw', height: '100vh', position: 'relative' }}>
      {/* Floating Toolbar */}
      <div style={{ position: 'absolute', bottom: 20, left: '50%', transform: 'translateX(-50%)', zIndex: 40 }}>
        <button onClick={() => controller?.setTool('freedraw')}>Pen</button>
        <button onClick={() => controller?.setTool('laser')}>Laser</button>
        <button onClick={() => controller?.setTool('rectangle')}>Box</button>
        <button onClick={() => controller?.setTool('magic-eraser')}>Eraser</button>
        <button onClick={() => controller?.undo()}>Undo</button>
      </div>

      {/* Canvas */}
      <whiteboard-element
        ref={wbRef}
        active-tool="selection"
        enable-gestures="true"
        enable-local-storage="false"
        style={{ width: '100%', height: '100%', display: 'block' }}
      />
    </div>
  );
}
```
