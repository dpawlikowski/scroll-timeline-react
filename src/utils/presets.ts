import { StyleInjector } from './styleInjector';
import { hashString } from './hash';

// Built-in presets to keep components clean (SOLID: Open-Closed Principle)
export const builtInPresets: Record<string, string> = {
  'fade-up': `
    0% { opacity: 0; transform: translate3d(0, 40px, 0); }
    100% { opacity: 1; transform: translate3d(0, 0, 0); }
  `,
  'scale-in': `
    0% { opacity: 0; transform: scale(0.9); }
    100% { opacity: 1; transform: scale(1); }
  `,
  'blur-reveal': `
    0% { opacity: 0; filter: blur(10px); }
    100% { opacity: 1; filter: blur(0px); }
  `,
  'slide-right': `
    0% { opacity: 0; transform: translate3d(-40px, 0, 0); }
    100% { opacity: 1; transform: translate3d(0, 0, 0); }
  `,
  'slide-left': `
    0% { opacity: 0; transform: translate3d(40px, 0, 0); }
    100% { opacity: 1; transform: translate3d(0, 0, 0); }
  `,
  'zoom-out': `
    0% { opacity: 0; transform: scale(1.1); }
    100% { opacity: 1; transform: scale(1); }
  `,
  'rotate-in': `
    0% { opacity: 0; transform: rotate(-15deg); }
    100% { opacity: 1; transform: rotate(0deg); }
  `,
  'flip-x': `
    0% { opacity: 0; transform: perspective(400px) rotateX(90deg); }
    100% { opacity: 1; transform: perspective(400px) rotateX(0deg); }
  `,
  'flip-y': `
    0% { opacity: 0; transform: perspective(400px) rotateY(90deg); }
    100% { opacity: 1; transform: perspective(400px) rotateY(0deg); }
  `,
  'bounce': `
    0% { opacity: 0; transform: translateY(40px); }
    50% { opacity: 1; transform: translateY(-10px); }
    75% { transform: translateY(5px); }
    100% { opacity: 1; transform: translateY(0); }
  `,
  'swing': `
    0% { opacity: 0; transform: rotate(15deg); }
    50% { opacity: 1; transform: rotate(-10deg); }
    75% { transform: rotate(5deg); }
    100% { opacity: 1; transform: rotate(0deg); }
  `,
  'pulse': `
    0% { opacity: 0; transform: scale(0.9); }
    50% { opacity: 1; transform: scale(1.05); }
    100% { opacity: 1; transform: scale(1); }
  `
};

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
  return builtInPresets[presetName] || customPresetsRegistry.get(presetName);
}
