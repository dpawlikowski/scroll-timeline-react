import { isBrowser } from './support';

/** Fallback viewport dimension used for pointer normalisation during SSR. */
const DEFAULT_VIEWPORT_SIZE = 1000;

/** Distance (in normalised -1..1 units) below which a subscriber snaps to target and the loop can idle. */
const SNAP_THRESHOLD = 0.001;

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
  private listenersAttached = false;
  private width = isBrowser ? window.innerWidth : DEFAULT_VIEWPORT_SIZE;
  private height = isBrowser ? window.innerHeight : DEFAULT_VIEWPORT_SIZE;

  // Listeners are attached lazily on the first subscribe and detached when the
  // last subscriber leaves, so merely importing this module (or unmounting every
  // MouseParallax) never leaves a permanent mousemove/resize listener on window.
  private constructor() {}

  public static getInstance(): MouseEngineSingleton {
    if (!MouseEngineSingleton.instance) {
      MouseEngineSingleton.instance = new MouseEngineSingleton();
    }
    return MouseEngineSingleton.instance;
  }

  private attachListeners() {
    if (!isBrowser || this.listenersAttached) return;
    // Refresh dimensions on (re)attach, since resize was not tracked while idle.
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    window.addEventListener('mousemove', this.onMouseMove, { passive: true });
    window.addEventListener('resize', this.onResize, { passive: true });
    this.listenersAttached = true;
  }

  private detachListeners() {
    if (!isBrowser || !this.listenersAttached) return;
    window.removeEventListener('mousemove', this.onMouseMove);
    window.removeEventListener('resize', this.onResize);
    this.listenersAttached = false;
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

      if (diffX < SNAP_THRESHOLD && diffY < SNAP_THRESHOLD) {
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
    // Attach window listeners on the first subscriber.
    if (this.subscribers.size === 0) this.attachListeners();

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
    // Detach window listeners once the last subscriber leaves.
    if (this.subscribers.size === 0) this.detachListeners();
  }
}

export const globalMouseEngine = /* @__PURE__ */ MouseEngineSingleton.getInstance();
