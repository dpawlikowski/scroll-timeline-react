import { expect, test, describe, vi } from 'vitest';
import { globalMouseEngine } from './mouseEngine';

describe('mouseEngine', () => {
  test('subscribes and unsubscribes correctly', () => {
    const callback = vi.fn();
    const id = globalMouseEngine.subscribe(0.1, callback);
    
    expect(typeof id).toBe('number');
    
    // Cleanup
    globalMouseEngine.unsubscribe(id);
  });
});
