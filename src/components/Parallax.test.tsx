import React from 'react';
import { render } from '@testing-library/react';
import { Parallax } from './Parallax';

describe('Parallax Component', () => {
  it('renders children correctly', () => {
    const { getByText } = render(
      <Parallax>
        <div>Test Content</div>
      </Parallax>
    );
    expect(getByText('Test Content')).toBeInTheDocument();
  });

  it('applies default styles and animation name', () => {
    const { container } = render(<Parallax>Content</Parallax>);
    const div = container.firstChild as HTMLElement;
    
    // Check if the unique animation name was generated for speed 0.5 (default)
    expect(div.style.animationName).toBe('parallax-speed-0_5');
    expect(div.style.willChange).toBe('transform');
  });

  it('generates a different animation name for different speeds', () => {
    const { container: container1 } = render(<Parallax speed={1.5}>Fast</Parallax>);
    const div1 = container1.firstChild as HTMLElement;
    
    expect(div1.style.animationName).toBe('parallax-speed-1_5');
  });

  it('forwards ref correctly', () => {
    const ref = React.createRef<HTMLDivElement>();
    render(<Parallax ref={ref}>Content</Parallax>);
    expect(ref.current).toBeInstanceOf(HTMLDivElement);
  });
});
