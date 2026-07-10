import { describe, it, expect, afterEach, vi } from 'vitest';
import { render, screen, cleanup } from '@testing-library/react';
import { FpsMonitor } from './FpsMonitor';
import { FPS_COLOR } from '../lib/performance';

afterEach(cleanup);

describe('FpsMonitor', () => {
  it('renders the FPS label and an initial reading of 0', () => {
    render(<FpsMonitor />);
    expect(screen.getByText('FPS')).toBeInTheDocument();
    expect(screen.getByText('0')).toBeInTheDocument();
  });

  it('colours the initial (0 fps) reading with the poor-performance colour', () => {
    render(<FpsMonitor />);
    expect(screen.getByText('0')).toHaveStyle({ color: FPS_COLOR.poor });
  });

  it('cancels its animation frame on unmount', () => {
    const cancelSpy = vi.spyOn(window, 'cancelAnimationFrame');
    const { unmount } = render(<FpsMonitor />);
    unmount();
    expect(cancelSpy).toHaveBeenCalled();
    cancelSpy.mockRestore();
  });
});
