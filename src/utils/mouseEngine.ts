import { isBrowser } from './support';

export interface MouseSubscriber {
  id: number;
  lerp: number;
  currentX: number;
  currentY: number;
  callback: (x: number, y: number) => void;
}

class MouseEngineSingleton {
  private static instance: MouseEngineSingleton;
  
  private targetX = 0;
  private targetY = 0;
  private subscribers = new Map<number, MouseSubscriber>();
  private nextId = 0;
  private isRunning = false;
  private width = isBrowser ? window.innerWidth : 1000;
  private height = isBrowser ? window.innerHeight : 1000;

  private constructor() {
    if (!isBrowser) return;

    window.addEventListener('mousemove', this.onMouseMove, { passive: true });
    window.addEventListener('resize', this.onResize, { passive: true });
  }

  public static getInstance(): MouseEngineSingleton {
    if (!MouseEngineSingleton.instance) {
      MouseEngineSingleton.instance = new MouseEngineSingleton();
    }
    return MouseEngineSingleton.instance;
  }

  private onMouseMove = (e: MouseEvent) => {
    // Normalize to -1 to 1 range (0 is center of screen)
    this.targetX = (e.clientX / this.width) * 2 - 1;
    this.targetY = (e.clientY / this.height) * 2 - 1;

    if (!this.isRunning) {
      this.isRunning = true;
      requestAnimationFrame(this.tick);
    }
  };

  private onResize = () => {
    this.width = window.innerWidth;
    this.height = window.innerHeight;
  };

  private tick = () => {
    let needsNextFrame = false;

    this.subscribers.forEach((sub) => {
      // Linear interpolation (LERP)
      sub.currentX += (this.targetX - sub.currentX) * sub.lerp;
      sub.currentY += (this.targetY - sub.currentY) * sub.lerp;

      // If we are close enough to target, snap to it to stop computing
      const diffX = Math.abs(this.targetX - sub.currentX);
      const diffY = Math.abs(this.targetY - sub.currentY);

      if (diffX < 0.001 && diffY < 0.001) {
        sub.currentX = this.targetX;
        sub.currentY = this.targetY;
      } else {
        needsNextFrame = true; // Still moving
      }

      sub.callback(sub.currentX, sub.currentY);
    });

    if (needsNextFrame) {
      requestAnimationFrame(this.tick);
    } else {
      this.isRunning = false;
    }
  };

  public subscribe(lerp: number, callback: (x: number, y: number) => void): number {
    const id = this.nextId++;
    this.subscribers.set(id, {
      id,
      lerp,
      currentX: this.targetX,
      currentY: this.targetY,
      callback,
    });
    
    // Kickstart the loop if it's asleep so new subscriber gets initial frame
    if (!this.isRunning) {
      this.isRunning = true;
      requestAnimationFrame(this.tick);
    }
    
    return id;
  }

  public unsubscribe(id: number) {
    this.subscribers.delete(id);
  }
}

export const globalMouseEngine = /* @__PURE__ */ MouseEngineSingleton.getInstance();
