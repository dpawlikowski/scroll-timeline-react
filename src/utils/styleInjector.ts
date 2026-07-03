/**
 * Singleton Style Injector
 * 
 * Prevents DOM bloat by ensuring that reusable CSS keyframes (like presets)
 * are only injected into the document <head> once per application lifecycle,
 * regardless of how many instances of a component are rendered.
 */
class StyleInjectorSingleton {
  private static instance: StyleInjectorSingleton;
  private injectedNames = new Set<string>();
  private styleElement: HTMLStyleElement | null = null;

  static getInstance() {
    if (!this.instance) {
      this.instance = new StyleInjectorSingleton();
    }
    return this.instance;
  }

  /**
   * Injects CSS keyframes into the head if they don't already exist.
   * @param animationName The unique name of the animation
   * @param keyframes The raw CSS keyframes block (without the @keyframes wrapper)
   */
  public injectKeyframes(animationName: string, keyframes: string) {
    if (typeof document === 'undefined') return;

    if (this.injectedNames.has(animationName)) {
      return; // Already injected
    }

    if (!this.styleElement) {
      this.styleElement = document.createElement('style');
      this.styleElement.setAttribute('data-scroll-timeline', 'true');
      document.head.appendChild(this.styleElement);
    }

    const rule = `
      @keyframes ${animationName} {
        ${keyframes}
      }
    `;

    this.styleElement.appendChild(document.createTextNode(rule));
    this.injectedNames.add(animationName);
  }
}

export const StyleInjector = /* @__PURE__ */ StyleInjectorSingleton.getInstance();
