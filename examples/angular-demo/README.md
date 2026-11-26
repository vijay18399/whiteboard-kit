# Angular Demo for WhiteboardKit

An Angular 17+ standalone application integrating `whiteboard-kit` with Angular Material UI popovers, floating island toolbar, and custom laser pointer.

## Architecture

- **Angular 17+ Standalone Components**
- **Angular Material**: `@angular/material/button`, `@angular/material/icon`, `@angular/material/menu`, `@angular/material/tooltip`.
- **Custom Elements Support**: `CUSTOM_ELEMENTS_SCHEMA` enables native DOM binding to `<whiteboard-element>`.
- **Local Font Embed**: Includes local Material Icons font to guarantee icon rendering offline.

---

## Running the Demo

From this directory:
```bash
npm install
npm run dev
```

Server runs on:
👉 `http://localhost:4200`

---

## Integration Code Example

### 1. `app.component.ts`
```typescript
import { Component, ElementRef, ViewChild, AfterViewInit, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import 'whiteboard-kit';
import type { WhiteboardController, ToolType } from 'whiteboard-kit';

@Component({
  selector: 'app-root',
  standalone: true,
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements AfterViewInit {
  @ViewChild('whiteboard') wbRef!: ElementRef;
  controller: WhiteboardController | null = null;

  async ngAfterViewInit(): Promise<void> {
    await customElements.whenDefined('whiteboard-element');
    this.controller = this.wbRef.nativeElement.getController();
  }

  setTool(tool: ToolType): void {
    this.controller?.setTool(tool);
  }
}
```

### 2. `app.component.html`
```html
<div class="toolbar">
  <button (click)="setTool('freedraw')">Pen</button>
  <button (click)="setTool('laser')">Laser</button>
  <button (click)="setTool('magic-eraser')">Eraser</button>
  <button (click)="controller?.undo()">Undo</button>
</div>

<whiteboard-element
  #whiteboard
  active-tool="selection"
  enable-gestures="true"
  enable-local-storage="false">
</whiteboard-element>
```
