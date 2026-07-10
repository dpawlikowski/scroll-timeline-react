import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import React from 'react';
import { DiscreteReveal } from './DiscreteReveal';

describe('DiscreteReveal', () => {
  it('renders children when visible is true', () => {
    render(
      <DiscreteReveal visible={true}>
        <span>Hello</span>
      </DiscreteReveal>
    );
    expect(screen.getByText('Hello')).toBeTruthy();
  });

  it('sets data-visible attribute based on visible prop', () => {
    const { container } = render(
      <DiscreteReveal visible={false}>
        <span>Content</span>
      </DiscreteReveal>
    );
    const el = container.firstElementChild as HTMLElement;
    expect(el.getAttribute('data-visible')).toBe('false');
  });

  it('applies custom className alongside generated class', () => {
    const { container } = render(
      <DiscreteReveal visible={true} className="my-class">
        <span>Content</span>
      </DiscreteReveal>
    );
    const el = container.firstElementChild as HTMLElement;
    expect(el.className).toContain('my-class');
    expect(el.className).toContain('dr-');
  });

  it('injects a style tag into the document head', () => {
    render(
      <DiscreteReveal visible={true} duration={500}>
        <span>Styled</span>
      </DiscreteReveal>
    );
    const styleTags = document.querySelectorAll('style[data-discrete-reveal]');
    expect(styleTags.length).toBeGreaterThan(0);
  });

  it('forwards ref correctly', () => {
    const ref = React.createRef<HTMLDivElement>();
    render(
      <DiscreteReveal ref={ref} visible={true}>
        <span>Ref test</span>
      </DiscreteReveal>
    );
    expect(ref.current).toBeInstanceOf(HTMLDivElement);
  });
});
