import { StyleInjector } from './styleInjector';
import { hashString } from './hash';

// In-memory registry of custom user presets
const customPresetsRegistry = new Map<string, string>();

/**
 * Defines a custom scroll animation preset globally.
 * This ensures the keyframes are only injected into the DOM once,
 * even if used by thousands of components, guaranteeing perfect performance.
 * 
 * @param presetName The name of your custom preset (e.g. 'my-zoom')
 * @param keyframes Raw CSS keyframes block (e.g. '0% { opacity: 0 } 100% { opacity: 1 }')
 * @returns The generated global animation name to be used internally
 * 
 * @example
 * ```ts
 * defineScrollPreset('wobble', '0% { transform: rotate(-5deg); } 50% { transform: rotate(5deg); } 100% { transform: rotate(0deg); }');
 * // Now you can use it: <Reveal preset="wobble">
 * ```
 */
export function defineScrollPreset(presetName: string, keyframes: string): string {
  const hash = hashString(keyframes);
  const globalAnimationName = `scroll-preset-${presetName}-${hash}`;
  
  // Register it in our local map so <Reveal> can find the raw keyframes if needed
  customPresetsRegistry.set(presetName, keyframes);
  
  // Inject right away (StyleInjector is a singleton and handles deduplication)
  StyleInjector.injectKeyframes(globalAnimationName, keyframes);
  
  return globalAnimationName;
}

/**
 * Retrieves the raw keyframes for a previously defined custom preset.
 * @internal
 */
export function getCustomPresetKeyframes(presetName: string): string | undefined {
  return customPresetsRegistry.get(presetName);
}
