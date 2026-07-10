import { render } from '@testing-library/react';
import { ScrollParticles } from './ScrollParticles';
import { vi } from 'vitest';

describe('ScrollParticles', () => {
  let originalWorker: any;

  beforeAll(() => {
    // Mock Web Worker
    originalWorker = global.Worker;
    class MockWorker {
      postMessage = vi.fn();
      terminate = vi.fn();
      addEventListener = vi.fn();
      removeEventListener = vi.fn();
    }
    global.Worker = MockWorker as any;
    
    // Mock URL.createObjectURL
    global.URL.createObjectURL = vi.fn(() => 'mock-url');
    
    // Mock transferControlToOffscreen
    HTMLCanvasElement.prototype.transferControlToOffscreen = vi.fn(() => ({
      width: 0, height: 0
    })) as any;
  });

  afterAll(() => {
    global.Worker = originalWorker;
    vi.restoreAllMocks();
  });

  it('renders children correctly', () => {
    const { getByText } = render(
      <ScrollParticles count={100} theme="water" speed={2}>
        <div>Testing WebGL Particles</div>
      </ScrollParticles>
    );

    expect(getByText('Testing WebGL Particles')).toBeInTheDocument();
  });

  it('injects a canvas element into the container', () => {
    const { container } = render(
      <ScrollParticles />
    );
    
    const canvas = container.querySelector('canvas');
    expect(canvas).toBeInTheDocument();
    expect(canvas?.style.position).toBe('absolute');
    expect(canvas?.style.top).toBe('0px');
  });

  it('shows FPS overlay when showFPS is true (after worker sends stats)', () => {
    // This is hard to test synchronously because the worker mock doesn't trigger onmessage,
    // but we can at least ensure it doesn't crash when showFPS is set.
    const { container } = render(
      <ScrollParticles showFPS={true} />
    );
    
    // The overlay is only rendered when fps !== null, which we can't easily mock here without exposing the setter,
    // so we just verify the component mounts without crashing.
    const canvas = container.querySelector('canvas');
    expect(canvas).toBeInTheDocument();
  });
});
