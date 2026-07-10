import { expect, test, describe } from 'vitest';
import { hashString } from './hash';

describe('hashString', () => {
  test('returns a string', () => {
    expect(typeof hashString('test')).toBe('string');
  });

  test('is deterministic', () => {
    const str = '0% { opacity: 0; } 100% { opacity: 1; }';
    expect(hashString(str)).toEqual(hashString(str));
  });

  test('returns different hashes for different strings', () => {
    const hash1 = hashString('0% { opacity: 0; } 100% { opacity: 1; }');
    const hash2 = hashString('0% { opacity: 0; } 100% { opacity: 0.5; }');
    expect(hash1).not.toEqual(hash2);
  });
});
