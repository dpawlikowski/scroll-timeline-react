import { expect, test, describe } from 'vitest';
import { defineScrollPreset, getCustomPresetKeyframes, builtInPresets } from './presets';

describe('presets registry', () => {
  test('returns built-in presets', () => {
    expect(getCustomPresetKeyframes('fade-up')).toEqual(builtInPresets['fade-up']);
  });

  test('registers and retrieves custom presets', () => {
    const keyframes = '0% { opacity: 0; } 100% { opacity: 1; }';
    const animationName = defineScrollPreset('test-preset', keyframes);
    
    expect(animationName).toMatch(/^scroll-preset-test-preset-/);
    expect(getCustomPresetKeyframes('test-preset')).toEqual(keyframes);
  });
});
