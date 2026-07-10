import { describe, it, expect } from 'vitest';
import { render, screen, cleanup } from '@testing-library/react';
import { afterEach } from 'vitest';
import { createRef } from 'react';
import { ScrollProgressBar } from './ScrollProgressBar';

afterEach(cleanup);

describe('ScrollProgressBar', () => {
  it('renders a bar element and forwards arbitrary props', () => {
    render(<ScrollProgressBar data-testid="bar" aria-label="Reading progress" />);
    const bar = screen.getByTestId('bar');
    expect(bar).toBeInTheDocument();
    expect(bar).toHaveAttribute('aria-label', 'Reading progress');
  });

  it('applies the default fixed-top styling', () => {
    render(<ScrollProgressBar data-testid="bar" />);
    const bar = screen.getByTestId('bar');
    expect(bar).toHaveStyle({ position: 'fixed', top: '0px', height: '4px', zIndex: '9999' });
  });

  it('pins the bar to the bottom when position="bottom"', () => {
    render(<ScrollProgressBar data-testid="bar" position="bottom" />);
    const bar = screen.getByTestId('bar');
    expect(bar).toHaveStyle({ bottom: '0px', top: 'auto' });
  });

  it('honours custom height and color', () => {
    render(<ScrollProgressBar data-testid="bar" height="8px" color="rgb(255, 0, 0)" />);
    const bar = screen.getByTestId('bar');
    expect(bar).toHaveStyle({ height: '8px', backgroundColor: 'rgb(255, 0, 0)' });
  });

  it('drops the fixed positioning when position="custom"', () => {
    render(<ScrollProgressBar data-testid="bar" position="custom" />);
    expect(screen.getByTestId('bar')).not.toHaveStyle({ position: 'fixed' });
  });

  it('forwards its ref to the bar element', () => {
    const ref = createRef<HTMLDivElement>();
    render(<ScrollProgressBar ref={ref} data-testid="bar" />);
    expect(ref.current).toBe(screen.getByTestId('bar'));
  });
});
