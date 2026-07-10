/**
 * Local DB wrapper for Adaptive UX (using IndexedDB).
 * Stores animation "visit counts" to allow calm interfaces for returning users.
 */
export class AdaptiveDB {
  private dbName = 'ScrollTimelineAdaptiveUX';
  private storeName = 'AnimationHistory';
  private version = 1;
  private db: IDBDatabase | null = null;
  private initPromise: Promise<void>;

  constructor() {
    this.initPromise = this.init();
  }

  private init(): Promise<void> {
    return new Promise((resolve) => {
      if (typeof window === 'undefined' || !window.indexedDB) {
        resolve(); // SSR or no IDB
        return;
      }
      const req = window.indexedDB.open(this.dbName, this.version);
      
      req.onupgradeneeded = (e: any) => {
        const db = e.target.result;
        if (!db.objectStoreNames.contains(this.storeName)) {
          db.createObjectStore(this.storeName, { keyPath: 'key' });
        }
      };

      req.onsuccess = (e: any) => {
        this.db = e.target.result;
        resolve();
      };

      req.onerror = () => {
        console.warn('AdaptiveDB: Failed to initialize IndexedDB.');
        resolve(); // graceful fallback
      };
    });
  }

  public async getPlayCount(key: string): Promise<number> {
    await this.initPromise;
    if (!this.db) return 0;
    
    return new Promise((resolve) => {
      const tx = this.db!.transaction(this.storeName, 'readonly');
      const store = tx.objectStore(this.storeName);
      const req = store.get(key);
      
      req.onsuccess = () => {
        resolve(req.result ? req.result.count : 0);
      };
      req.onerror = () => resolve(0);
    });
  }

  public async incrementPlayCount(key: string): Promise<number> {
    await this.initPromise;
    if (!this.db) return 0;

    return new Promise((resolve) => {
      const tx = this.db!.transaction(this.storeName, 'readwrite');
      const store = tx.objectStore(this.storeName);
      const req = store.get(key);
      
      req.onsuccess = () => {
        const count = req.result ? req.result.count + 1 : 1;
        store.put({ key, count, lastPlayed: Date.now() });
        resolve(count);
      };
      req.onerror = () => resolve(0);
    });
  }
}

export const db = /* @__PURE__ */ new AdaptiveDB();
