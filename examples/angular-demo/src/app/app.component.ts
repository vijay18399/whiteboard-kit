import {
  Component,
  ElementRef,
  ViewChild,
  AfterViewInit,
  CUSTOM_ELEMENTS_SCHEMA
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatDividerModule } from '@angular/material/divider';
import { MatMenuModule } from '@angular/material/menu';

import 'whiteboard-kit';
import type { WhiteboardController, ToolType } from 'whiteboard-kit';

interface ColorSwatch {
  label: string;
  value: string;
}

interface ShapeOption {
  id: ToolType;
  label: string;
  icon: string;
}

@Component({
  selector: 'app-root',
  standalone: true,
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  imports: [
    CommonModule,
    MatButtonModule,
    MatIconModule,
    MatTooltipModule,
    MatDividerModule,
    MatMenuModule
  ],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements AfterViewInit {
  @ViewChild('whiteboard', { static: false }) wbRef!: ElementRef;

  controller: WhiteboardController | null = null;
  activeTool: ToolType = 'selection';
  activeShape: ToolType = 'circle';
  currentColor: string = '#1a73e8';
  currentWidth: number = 4;
  zoomLevel: number = 100;
  canUndo: boolean = false;
  canRedo: boolean = false;

  // Clean Color Palette
  colors: ColorSwatch[] = [
    { label: 'Black', value: '#202124' },
    { label: 'Blue', value: '#1a73e8' },
    { label: 'Green', value: '#0f9d58' },
    { label: 'Yellow', value: '#f4b400' },
    { label: 'Red', value: '#d93025' },
    { label: 'Purple', value: '#9334e6' },
    { label: 'White', value: '#ffffff' }
  ];

  // All WhiteboardKit Geometric Shapes
  shapes: ShapeOption[] = [
    { id: 'circle', label: 'Circle', icon: 'panorama_fish_eye' },
    { id: 'rectangle', label: 'Square / Rectangle', icon: 'crop_square' },
    { id: 'triangle', label: 'Triangle', icon: 'change_history' },
    { id: 'diamond', label: 'Diamond', icon: 'crop_rotate' },
    { id: 'star', label: 'Star', icon: 'star_border' },
    { id: 'arrow', label: 'Arrow', icon: 'arrow_right_alt' },
    { id: 'line', label: 'Line', icon: 'horizontal_rule' }
  ];

  async ngAfterViewInit(): Promise<void> {
    await customElements.whenDefined('whiteboard-element');
    if (this.wbRef?.nativeElement) {
      this.controller = this.wbRef.nativeElement.getController();

      // Listen to history updates
      const canvas: any = this.controller?.getCanvas();
      canvas?.on('history:change', (e: any) => {
        this.canUndo = !!e?.canUndo;
        this.canRedo = !!e?.canRedo;
      });

      // Track zoom level
      canvas?.on('zoom:change', (e: any) => {
        if (e.zoom) {
          this.zoomLevel = Math.round(e.zoom * 100);
        }
      });

      this.setTool('selection');
      this.controller?.setStyle({
        color: this.currentColor,
        fill: 'transparent',
        width: this.currentWidth
      });
    }
  }

  setTool(tool: ToolType): void {
    this.activeTool = tool;
    if (this.controller) {
      this.controller.setTool(tool);
    }
    if (this.wbRef?.nativeElement) {
      this.wbRef.nativeElement.setTool(tool);
    }
    this.applyCurrentStyle();
  }

  selectShape(shapeId: ToolType): void {
    this.activeShape = shapeId;
    this.setTool(shapeId);
  }

  isShapeActive(): boolean {
    return [
      'circle',
      'rectangle',
      'triangle',
      'diamond',
      'star',
      'arrow',
      'line'
    ].includes(this.activeTool);
  }

  getActiveShapeIcon(): string {
    const found = this.shapes.find(s => s.id === this.activeShape);
    return found ? found.icon : 'panorama_fish_eye';
  }

  setColor(color: string): void {
    this.currentColor = color;
    this.applyCurrentStyle();
  }

  applyCurrentStyle(): void {
    this.controller?.setStyle({
      color: this.currentColor,
      fill: this.isShapeActive() ? 'transparent' : this.currentColor,
      width: this.currentWidth
    });
  }

  undo(): void {
    this.controller?.undo();
  }

  redo(): void {
    this.controller?.redo();
  }

  zoom(direction: 'in' | 'out' | 'reset'): void {
    if (!this.controller) return;
    if (direction === 'in') this.controller.zoomIn();
    else if (direction === 'out') this.controller.zoomOut();
    else this.controller.resetZoom();

    const currentZoom = this.controller.getCanvas()?.getZoom() || 1;
    this.zoomLevel = Math.round(currentZoom * 100);
  }

  addImage(): void {
    this.wbRef?.nativeElement?.addImage();
  }

  downloadSnapshot(): void {
    this.controller?.snapCanvas(`whiteboard-frame-${Date.now()}.png`, 2);
  }

  clearCanvas(): void {
    if (confirm('Clear frame? All objects will be removed.')) {
      this.controller?.clearCanvas();
    }
  }
}
