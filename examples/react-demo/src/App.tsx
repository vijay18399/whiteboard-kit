import React, { useEffect, useRef, useState, useMemo } from 'react';
import 'whiteboard-kit';
import type { WhiteboardController, ToolType } from 'whiteboard-kit';
import {
  MousePointer2,
  Hand,
  Pencil,
  Eraser,
  Square,
  Circle,
  Triangle,
  Sparkles,
  Type,
  ArrowRight,
  Minus,
  Diamond,
  ImageIcon,
  Undo2,
  Redo2,
  Trash2,
  Download,
  ZoomIn,
  ZoomOut,
  Palette,
  ChevronDown,
  Sparkle,
  type LucideIcon
} from 'lucide-react';

const STUDIO_COLORS = [
  { id: 'black', label: 'Black', hex: '#1e1e1e' },
  { id: 'grey', label: 'Grey', hex: '#757575' },
  { id: 'violet', label: 'Violet', hex: '#8a3ffc' },
  { id: 'blue', label: 'Blue', hex: '#0f62fe' },
  { id: 'sky', label: 'Sky', hex: '#1192e8' },
  { id: 'yellow', label: 'Yellow', hex: '#f1c21b' },
  { id: 'orange', label: 'Orange', hex: '#ff832b' },
  { id: 'green', label: 'Green', hex: '#198038' },
  { id: 'mint', label: 'Mint', hex: '#24a148' },
  { id: 'rose', label: 'Rose', hex: '#ff8389' },
  { id: 'red', label: 'Red', hex: '#da1e28' },
  { id: 'white', label: 'White', hex: '#ffffff' },
];

const STROKE_SIZES = [
  { id: 's', label: 'S', width: 3 },
  { id: 'm', label: 'M', width: 6 },
  { id: 'l', label: 'L', width: 12 },
  { id: 'xl', label: 'XL', width: 22 },
];

interface ShapeItem {
  id: ToolType;
  label: string;
  icon: LucideIcon;
  shortcut: string;
}

const SHAPES: ShapeItem[] = [
  { id: 'rectangle', label: 'Rectangle', icon: Square, shortcut: 'R' },
  { id: 'circle', label: 'Circle', icon: Circle, shortcut: 'O' },
  { id: 'triangle', label: 'Triangle', icon: Triangle, shortcut: 'T' },
  { id: 'diamond', label: 'Diamond', icon: Diamond, shortcut: 'D' },
  { id: 'star', label: 'Star', icon: Sparkles, shortcut: 'S' },
  { id: 'arrow', label: 'Arrow', icon: ArrowRight, shortcut: 'A' },
  { id: 'line', label: 'Line', icon: Minus, shortcut: 'L' },
];

export default function App() {
  const wbRef = useRef<any>(null);
  const [controller, setController] = useState<WhiteboardController | null>(null);
  const [activeTool, setActiveTool] = useState<ToolType>('selection');
  const [activeShape, setActiveShape] = useState<ToolType>('rectangle');
  const [color, setColor] = useState<string>('#1e1e1e');
  const [strokeSize, setStrokeSize] = useState<string>('m');
  const [strokeWidth, setStrokeWidth] = useState<number>(6);
  const [fillTransparent, setFillTransparent] = useState<boolean>(true);
  const [zoomLevel, setZoomLevel] = useState<number>(100);
  const [canUndo, setCanUndo] = useState<boolean>(false);
  const [canRedo, setCanRedo] = useState<boolean>(false);
  const [isShapeMenuOpen, setIsShapeMenuOpen] = useState<boolean>(false);
  const [isStylePanelOpen, setIsStylePanelOpen] = useState<boolean>(true);

  useEffect(() => {
    customElements.whenDefined('whiteboard-element').then(() => {
      if (wbRef.current) {
        const ctrl = wbRef.current.getController();
        setController(ctrl);
        wbRef.current.setTool('selection');
        setActiveTool('selection');
        ctrl.setStyle({
          color: '#1e1e1e',
          fill: 'transparent',
          width: 6,
        });

        const canvas = ctrl.getCanvas();
        canvas?.on('zoom:change', (e: any) => {
          if (e.zoom) setZoomLevel(Math.round(e.zoom * 100));
        });
        canvas?.on('history:change', (e: any) => {
          setCanUndo(!!e?.canUndo);
          setCanRedo(!!e?.canRedo);
        });
      }
    });
  }, []);

  const selectTool = (tool: ToolType) => {
    setActiveTool(tool);
    setIsShapeMenuOpen(false);
    if (wbRef.current) {
      wbRef.current.setTool(tool);
    }
    if (controller) {
      controller.setTool(tool);
    }
    applyStyle(tool);
  };

  const selectShapeTool = (shape: ToolType) => {
    setActiveShape(shape);
    selectTool(shape);
  };

  const applyStyle = (tool = activeTool) => {
    const isShape = ['rectangle', 'circle', 'triangle', 'diamond', 'star', 'arrow', 'line'].includes(tool);
    controller?.setStyle({
      color,
      fill: isShape ? (fillTransparent ? 'transparent' : color) : color,
      width: strokeWidth,
    });
  };

  const changeColor = (newColor: string) => {
    setColor(newColor);
    const isShape = ['rectangle', 'circle', 'triangle', 'diamond', 'star', 'arrow', 'line'].includes(activeTool);
    controller?.setStyle({
      color: newColor,
      fill: isShape ? (fillTransparent ? 'transparent' : newColor) : newColor,
    });
  };

  const changeStrokeSize = (sizeId: string, width: number) => {
    setStrokeSize(sizeId);
    setStrokeWidth(width);
    controller?.setStyle({ width });
  };

  const toggleFill = (isTransparent: boolean) => {
    setFillTransparent(isTransparent);
    const isShape = ['rectangle', 'circle', 'triangle', 'diamond', 'star', 'arrow', 'line'].includes(activeTool);
    controller?.setStyle({
      fill: isShape ? (isTransparent ? 'transparent' : color) : color,
    });
  };

  const handleZoom = (action: 'in' | 'out' | 'reset') => {
    if (!controller) return;
    if (action === 'in') controller.zoomIn();
    else if (action === 'out') controller.zoomOut();
    else controller.resetZoom();

    const currentZoom = controller.getCanvas()?.getZoom() || 1;
    setZoomLevel(Math.round(currentZoom * 100));
  };

  const currentShapeObj = useMemo(() => {
    return SHAPES.find((s) => s.id === activeShape) || SHAPES[0];
  }, [activeShape]);

  const CurrentShapeIcon = currentShapeObj.icon;
  const isGeometricShapeActive = [
    'rectangle',
    'circle',
    'triangle',
    'diamond',
    'star',
    'arrow',
    'line',
  ].includes(activeTool);

  return (
    <div className="app-container">
      {/* Background Subtle Dot Matrix Grid */}
      <div className="canvas-dot-grid" />

      {/* 1. TOP-LEFT QUICK STATUS / MENU PILL */}
      <header className="top-left-pill glass-surface">
        <div className="brand-badge">
          <div className="brand-logo" style={{ background: '#15803d' }}>W</div>
          <span className="brand-name">Whiteboard</span>
        </div>
        <div className="pill-divider" />
        <button
          onClick={() => controller?.undo()}
          disabled={!canUndo}
          title="Undo (Ctrl+Z)"
          className="history-btn"
        >
          <Undo2 size={16} />
        </button>
        <button
          onClick={() => controller?.redo()}
          disabled={!canRedo}
          title="Redo (Ctrl+Y)"
          className="history-btn"
        >
          <Redo2 size={16} />
        </button>
      </header>

      {/* 2. TOP-RIGHT ACTIONS PILL (Clear & Export) */}
      <div className="top-right-actions">
        <button
          onClick={() => {
            if (confirm('Clear the entire canvas?')) {
              controller?.clearCanvas();
            }
          }}
          title="Clear Board"
          className="clear-btn glass-surface"
        >
          <Trash2 size={15} />
          <span>Clear</span>
        </button>

        <button
          onClick={() => controller?.snapCanvas(`whiteboard-${Date.now()}.png`, 2)}
          title="Export Canvas to PNG"
          className="export-btn"
        >
          <Download size={15} />
          <span>Export</span>
        </button>
      </div>

      {/* 3. FLOATING BOTTOM-CENTER DOCK TOOLBAR */}
      <nav className="bottom-dock glass-surface">
        {/* Select (V) */}
        <button
          onClick={() => selectTool('selection')}
          title="Select (V)"
          className={`dock-btn ${activeTool === 'selection' ? 'active' : ''}`}
        >
          <MousePointer2 size={18} />
        </button>

        {/* Hand / Pan (H) */}
        <button
          onClick={() => selectTool('panzoom')}
          title="Hand (H)"
          className={`dock-btn ${activeTool === 'panzoom' ? 'active' : ''}`}
        >
          <Hand size={18} />
        </button>

        {/* Draw / Pen (P) */}
        <button
          onClick={() => selectTool('freedraw')}
          title="Draw (P)"
          className={`dock-btn ${activeTool === 'freedraw' ? 'active' : ''}`}
        >
          <Pencil size={18} />
        </button>

        {/* Eraser (E) */}
        <button
          onClick={() => selectTool('magic-eraser')}
          title="Eraser (E)"
          className={`dock-btn ${activeTool === 'eraser' || activeTool === 'magic-eraser' ? 'active' : ''}`}
        >
          <Eraser size={18} />
        </button>

        {/* Text Tool (T) */}
        <button
          onClick={() => selectTool('text')}
          title="Text (T)"
          className={`dock-btn ${activeTool === 'text' ? 'active' : ''}`}
        >
          <Type size={18} />
        </button>

        {/* Geometric Shapes with Popover */}
        <div style={{ position: 'relative' }}>
          <button
            onClick={() => {
              if (isGeometricShapeActive) {
                setIsShapeMenuOpen(!isShapeMenuOpen);
              } else {
                selectShapeTool(activeShape);
              }
            }}
            onContextMenu={(e) => {
              e.preventDefault();
              setIsShapeMenuOpen(!isShapeMenuOpen);
            }}
            title={`${currentShapeObj.label} (Click to select, right-click for choices)`}
            className={`dock-btn ${isGeometricShapeActive ? 'active' : ''}`}
            style={{ gap: '2px', paddingRight: '4px' }}
          >
            <CurrentShapeIcon size={18} />
            <ChevronDown size={11} style={{ opacity: 0.6 }} />
          </button>

          {/* Shapes Drawer Popover */}
          {isShapeMenuOpen && (
            <div
              className="shapes-popover glass-surface"
              onMouseLeave={() => setIsShapeMenuOpen(false)}
            >
              {SHAPES.map((s) => {
                const Icon = s.icon;
                const isCur = activeTool === s.id;
                return (
                  <button
                    key={s.id}
                    onClick={() => selectShapeTool(s.id)}
                    title={`${s.label} (${s.shortcut})`}
                    className={`shape-opt-btn ${isCur ? 'active' : ''}`}
                  >
                    <Icon size={16} />
                    <span className="shape-shortcut">{s.shortcut}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Laser Pointer (K) */}
        <button
          onClick={() => selectTool('laser')}
          title="Laser Pointer (K)"
          className={`dock-btn ${activeTool === 'laser' ? 'active' : ''}`}
        >
          <Sparkle size={18} />
        </button>

        {/* Insert Image */}
        <button
          onClick={() => wbRef.current?.addImage()}
          title="Insert Image"
          className="dock-btn"
        >
          <ImageIcon size={18} />
        </button>

        <div className="dock-divider" />

        {/* Toggle Style Inspector */}
        <button
          onClick={() => setIsStylePanelOpen(!isStylePanelOpen)}
          title="Style Properties"
          className={`dock-btn ${isStylePanelOpen ? 'active' : ''}`}
        >
          <Palette size={18} />
        </button>
      </nav>

      {/* 4. FLOATING STYLE / PROPERTIES PANEL */}
      {isStylePanelOpen && (
        <aside className="properties-panel glass-surface">
          {/* Color Section */}
          <div>
            <div className="prop-section-title">
              <span>Color</span>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px' }}>{color}</span>
            </div>
            <div className="color-grid">
              {STUDIO_COLORS.map((c) => (
                <button
                  key={c.id}
                  onClick={() => changeColor(c.hex)}
                  title={c.label}
                  style={{ backgroundColor: c.hex }}
                  className={`color-swatch-btn ${color.toLowerCase() === c.hex.toLowerCase() ? 'selected' : ''}`}
                />
              ))}
            </div>
          </div>

          <div className="prop-divider" />

          {/* Stroke Width / Size */}
          <div>
            <div className="prop-section-title">
              <span>Stroke Size</span>
            </div>
            <div className="size-grid">
              {STROKE_SIZES.map((sz) => (
                <button
                  key={sz.id}
                  onClick={() => changeStrokeSize(sz.id, sz.width)}
                  title={sz.label}
                  className={`size-btn ${strokeSize === sz.id ? 'active' : ''}`}
                >
                  {sz.label}
                </button>
              ))}
            </div>
          </div>

          {/* Fill Option for Geometric Shapes */}
          {isGeometricShapeActive && (
            <>
              <div className="prop-divider" />
              <div>
                <div className="prop-section-title">
                  <span>Fill Style</span>
                </div>
                <div className="fill-grid">
                  <button
                    onClick={() => toggleFill(true)}
                    className={`fill-btn ${fillTransparent ? 'active' : ''}`}
                  >
                    None
                  </button>
                  <button
                    onClick={() => toggleFill(false)}
                    className={`fill-btn ${!fillTransparent ? 'active' : ''}`}
                  >
                    Solid
                  </button>
                </div>
              </div>
            </>
          )}
        </aside>
      )}

      {/* 5. MINIMALIST ZOOM CONTROLS (Bottom-Right) */}
      <footer className="bottom-zoom-pill glass-surface">
        <button
          onClick={() => handleZoom('out')}
          title="Zoom Out (-)"
          className="zoom-btn"
        >
          <ZoomOut size={15} />
        </button>

        <button
          onClick={() => handleZoom('reset')}
          title="Reset Zoom to 100%"
          className="zoom-display"
        >
          {zoomLevel}%
        </button>

        <button
          onClick={() => handleZoom('in')}
          title="Zoom In (+)"
          className="zoom-btn"
        >
          <ZoomIn size={15} />
        </button>
      </footer>

      {/* 6. WHITEBOARD CANVAS ENGINE */}
      <main className="canvas-viewport">
        {React.createElement('whiteboard-element', {
          ref: wbRef,
          'active-tool': 'selection',
          'local-storage-key': 'react-whiteboard-v2',
          'enable-local-storage': 'false',
          style: { width: '100%', height: '100%', display: 'block' },
        })}
      </main>
    </div>
  );
}
