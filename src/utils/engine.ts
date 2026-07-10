/**
 * ScrollEngine (Global Ticker / Observer)
 * 
 * Centralizes DOM event listeners (scroll, resize) to prevent multiple React hooks
 * from attaching redundant listeners. This ensures maximum performance in Fallback mode
 * by using a single `scroll` listener per container and a single `ResizeObserver` for the app.
 */
type ObserverCallback = () => void;

class ScrollEngineSingleton {
  private static instance: ScrollEngineSingleton;
  
  private scrollSubscribers = new Map<HTMLElement | Window, Set<ObserverCallback>>();
  private resizeSubscribers = new Map<HTMLElement | Window, Set<ObserverCallback>>();
  
  private resizeObserver: ResizeObserver | null = null;
  private isListeningToWindowResize = false;

  static getInstance() {
    if (!this.instance) {
      this.instance = new ScrollEngineSingleton();
    }
    return this.instance;
  }

  // Used by DevTools to monitor active elements
  public getActiveElements(): HTMLElement[] {
    const elements: HTMLElement[] = [];
    for (const key of this.scrollSubscribers.keys()) {
      if (key !== window) {
        elements.push(key as HTMLElement);
      }
    }
    return elements;
  }

  public getMeta(_el: HTMLElement): { name: string } | undefined {
    // Basic mock for now, can be expanded to track animation names
    return { name: `[tracked-element]` };
  }

  // ─── SCROLL MANAGEMENT ────────────────────────────────────────────────────────
  
  public subscribeScroll(container: HTMLElement | Window, callback: ObserverCallback): () => void {
    if (!this.scrollSubscribers.has(container)) {
      this.scrollSubscribers.set(container, new Set());
      container.addEventListener('scroll', this.handleScroll, { passive: true });
    }
    this.scrollSubscribers.get(container)!.add(callback);
    
    return () => this.unsubscribeScroll(container, callback);
  }

  private unsubscribeScroll(container: HTMLElement | Window, callback: ObserverCallback) {
    const callbacks = this.scrollSubscribers.get(container);
    if (callbacks) {
      callbacks.delete(callback);
      if (callbacks.size === 0) {
        container.removeEventListener('scroll', this.handleScroll);
        this.scrollSubscribers.delete(container);
      }
    }
  }

  private handleScroll = (e: Event) => {
    const container = e.currentTarget as HTMLElement | Window;
    const callbacks = this.scrollSubscribers.get(container);
    if (callbacks) {
      callbacks.forEach(cb => cb());
    }
  };

  // ─── RESIZE MANAGEMENT ────────────────────────────────────────────────────────

  public subscribeResize(element: HTMLElement | Window, callback: ObserverCallback): () => void {
    if (typeof window === 'undefined') return () => {};

    if (!this.resizeSubscribers.has(element)) {
      this.resizeSubscribers.set(element, new Set());
      
      if (element === window) {
        if (!this.isListeningToWindowResize) {
          window.addEventListener('resize', this.handleWindowResize, { passive: true });
          this.isListeningToWindowResize = true;
        }
      } else {
        if (!this.resizeObserver && typeof ResizeObserver !== 'undefined') {
          this.resizeObserver = new ResizeObserver(this.handleResize);
        }
        this.resizeObserver?.observe(element as HTMLElement);
      }
    }
    
    this.resizeSubscribers.get(element)!.add(callback);
    
    return () => this.unsubscribeResize(element, callback);
  }

  private unsubscribeResize(element: HTMLElement | Window, callback: ObserverCallback) {
    const callbacks = this.resizeSubscribers.get(element);
    if (callbacks) {
      callbacks.delete(callback);
      if (callbacks.size === 0) {
        if (element === window) {
          window.removeEventListener('resize', this.handleWindowResize);
          this.isListeningToWindowResize = false;
        } else {
          this.resizeObserver?.unobserve(element as HTMLElement);
        }
        this.resizeSubscribers.delete(element);
      }
    }
  }

  private handleResize = (entries: ResizeObserverEntry[]) => {
    entries.forEach(entry => {
      const callbacks = this.resizeSubscribers.get(entry.target as HTMLElement);
      if (callbacks) {
        callbacks.forEach(cb => cb());
      }
    });
  };

  private handleWindowResize = () => {
    const callbacks = this.resizeSubscribers.get(window);
    if (callbacks) {
      callbacks.forEach(cb => cb());
    }
  };
}

export const ScrollEngine = /* @__PURE__ */ ScrollEngineSingleton.getInstance();
