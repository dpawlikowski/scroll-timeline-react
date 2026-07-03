import React from 'react';
import { render } from '@testing-library/react';
import { Reveal } from './Reveal';

describe('Reveal Component', () => {
  it('renders children correctly', () => {
    const { getByText } = render(
      <Reveal>
        <div>Reveal Content</div>
      </Reveal>
    );
    expect(getByText('Reveal Content')).toBeInTheDocument();
  });

  it('uses fade-up preset by default', () => {
    const { container } = render(<Reveal>Content</Reveal>);
    const div = container.firstChild as HTMLElement;
    
    expect(div.style.animationName).toBe('reveal-preset-fade-up');
    expect(div.style.willChange).toBe('transform, opacity');
  });

  it('supports blur-reveal preset', () => {
    const { container } = render(<Reveal preset="blur-reveal">Content</Reveal>);
    const div = container.firstChild as HTMLElement;
    
    expect(div.style.animationName).toBe('reveal-preset-blur-reveal');
    expect(div.style.willChange).toBe('filter, opacity');
  });

  it('supports custom keyframes', () => {
    const { container } = render(
      <Reveal keyframes="from { color: red; } to { color: blue; }">
        Custom
      </Reveal>
    );
    const div = container.firstChild as HTMLElement;
    
    // It should generate a custom animation name
    expect(div.style.animationName).toMatch(/^reveal-custom-/);
  });

  it('forwards ref correctly', () => {
    const ref = React.createRef<HTMLDivElement>();
    render(<Reveal ref={ref}>Content</Reveal>);
    expect(ref.current).toBeInstanceOf(HTMLDivElement);
  });
});
