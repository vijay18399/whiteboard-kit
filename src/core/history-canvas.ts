import { Canvas, type CanvasOptions } from 'fabric';

/**
 * Modern HistoryCanvas for Fabric 7.
 * Captures states on object mutation and provides undo, redo, and history events.
 */
export class HistoryCanvas extends Canvas {
  public historyUndo: string[] = [];
  public historyRedo: string[] = [];
  public historyNextState: string | null = null;
  public historyProcessing = false;
  public extraProps: string[] = ['selectable', 'editable', 'erasable', 'clipping'];

  constructor(element: HTMLCanvasElement, options?: Partial<CanvasOptions>) {
    super(element, options);
    this._historyInit();
  }

  private _historyInit(): void {
    this.historyUndo = [];
    this.historyRedo = [];
    this.historyNextState = this.getCurrentState();

    this.on('object:added', (e: any) => this.saveHistory(e));
    this.on('object:removed', (e: any) => this.saveHistory(e));
    this.on('object:modified', (e: any) => this.saveHistory(e));
    this.on('object:skewing', (e: any) => this.saveHistory(e));
  }

  public _historyDispose(): void {
    this.off('object:added', this.saveHistory);
    this.off('object:removed', this.saveHistory);
    this.off('object:modified', this.saveHistory);
    this.off('object:skewing', this.saveHistory);
  }

  public getCurrentState(): string {
    return JSON.stringify(this.toDatalessJSON(this.extraProps as any));
  }

  public saveHistory(e?: any): void {
    if (this.historyProcessing) return;
    if (e && e.target && (e.target as any).skipHistory) return;

    if (this.historyNextState) {
      this.historyUndo.push(this.historyNextState);
    }
    this.historyNextState = this.getCurrentState();
    this.historyRedo = []; // clear redo stack on new action
    this.fire('history:change' as any, { canUndo: this.canUndo(), canRedo: this.canRedo() });
  }

  public async undo(callback?: () => void): Promise<void> {
    if (!this.canUndo()) return;
    this.historyProcessing = true;

    const history = this.historyUndo.pop();
    if (history) {
      this.historyRedo.push(this.getCurrentState());
      this.historyNextState = history;
      await this.loadHistory(history, 'history:undo', callback);
    } else {
      this.historyProcessing = false;
    }
  }

  public async redo(callback?: () => void): Promise<void> {
    if (!this.canRedo()) return;
    this.historyProcessing = true;

    const history = this.historyRedo.pop();
    if (history) {
      this.historyUndo.push(this.getCurrentState());
      this.historyNextState = history;
      await this.loadHistory(history, 'history:redo', callback);
    } else {
      this.historyProcessing = false;
    }
  }

  private async loadHistory(history: string, eventName: string, callback?: () => void): Promise<void> {
    const json = JSON.parse(history);
    await this.loadFromJSON(json);
    this.renderAll();
    this.fire(eventName as any);
    this.fire('history:change' as any, { canUndo: this.canUndo(), canRedo: this.canRedo() });
    this.historyProcessing = false;
    if (callback) callback();
  }

  public clearHistory(): void {
    this.historyUndo = [];
    this.historyRedo = [];
    this.historyNextState = this.getCurrentState();
    this.fire('history:clear' as any);
    this.fire('history:change' as any, { canUndo: false, canRedo: false });
  }

  public canUndo(): boolean {
    return this.historyUndo.length > 0;
  }

  public canRedo(): boolean {
    return this.historyRedo.length > 0;
  }
}

