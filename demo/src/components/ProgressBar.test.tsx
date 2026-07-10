import { describe, it, expect, afterEach } from 'vitest';
import { render, screen, cleanup } from '@testing-library/react';
import { ProgressBar } from './ProgressBar';

afterEach(cleanup);

describe('ProgressBar', () => {
  it('renders the progress badge starting at 0% before any scroll', () => {
    render(<ProgressBar />);
    expect(screen.getByText('Postęp: 0%')).toBeInTheDocument();
  });

  it('renders the animated indicator bar with the gradient fill', () => {
    const { container } = render(<ProgressBar />);
    const bar = container.querySelector('.anim-progress-bar');
    expect(bar).not.toBeNull();
    expect(bar).toHaveStyle({ transformOrigin: '0% 50%' });
  });
});
