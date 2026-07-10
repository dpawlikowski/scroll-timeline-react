import { describe, it, expect } from 'vitest';
import { render } from '@testing-library/react';
import { StickyHorizontalScroll } from './StickyHorizontalScroll';

describe('StickyHorizontalScroll', () => {
  it('renders children and applies width to the inner container', () => {
    const { container } = render(
      <StickyHorizontalScroll width="300vw">
        <div data-testid="child">Cards</div>
      </StickyHorizontalScroll>
    );
    
    // The inner div with the animation should have the width applied
    const animatedDiv = container.querySelector('[data-testid="hs-animated-div"]') as HTMLElement;
    expect(animatedDiv.style.width).toBe('300vw');
    
    // Child should be present
    expect(container.querySelector('[data-testid="child"]')).toBeTruthy();
  });

  it('injects style tag with dynamically generated keyframes', () => {
    const { container } = render(
      <StickyHorizontalScroll width="400vw">
        <span>Content</span>
      </StickyHorizontalScroll>
    );

    const styleTag = container.querySelector('style');
    expect(styleTag).toBeTruthy();
    expect(styleTag?.innerHTML).toContain('transform: translateX(calc(-100% + 100vw))');
  });

  it('calculates outer wrapper height based on width', () => {
    const { container } = render(
      <StickyHorizontalScroll width="500vw">
        <span>Content</span>
      </StickyHorizontalScroll>
    );

    const outerWrapper = container.firstElementChild as HTMLElement;
    // Our heuristic maps '500vw' to '500vh - 100vh' -> '400vh' roughly, plus '100vh' back in the render
    // So the final style height is calc(calc(500vh - 100vh) + 100vh)
    // React simplifies calc(calc(500vh - 100vh) + 100vh) internally or preserves it
    expect(outerWrapper.style.height).toContain('500vh');
  });
});
