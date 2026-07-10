import { describe, it, expect } from 'vitest';
import { render } from '@testing-library/react';
import { SmartHeader } from './SmartHeader';

describe('SmartHeader', () => {
  it('renders children', () => {
    const { getByText } = render(
      <SmartHeader>
        <span>Header Content</span>
      </SmartHeader>
    );
    expect(getByText('Header Content')).toBeTruthy();
  });

  it('injects style tag with animation keyframes', () => {
    const { container } = render(
      <SmartHeader 
        threshold="40px" 
        idleStyle={{ background: 'red' }} 
        activeStyle={{ background: 'blue' }}
      >
        <span>Content</span>
      </SmartHeader>
    );

    const styleTag = container.querySelector('style');
    expect(styleTag).toBeTruthy();
    expect(styleTag?.innerHTML).toContain('background: red');
    expect(styleTag?.innerHTML).toContain('background: blue');
  });

  it('applies animation-range based on threshold', () => {
    const { container } = render(
      <SmartHeader threshold="50px">
        <span>Content</span>
      </SmartHeader>
    );

    const header = container.querySelector('header');
    // Using style attribute string matching since JSDom doesn't fully parse new CSS properties
    expect(header?.getAttribute('style')).toContain('animation-range: 0px 50px');
  });
});
