import React from 'react';
import { render } from '@testing-library/react';
import { ScrollTimelineProvider, useScrollTimelineConfig } from './ScrollTimelineProvider';

const TestComponent = () => {
  const config = useScrollTimelineConfig();
  return <div data-testid="config">{JSON.stringify(config)}</div>;
};

describe('ScrollTimelineProvider', () => {
  it('provides default config', () => {
    const { getByTestId } = render(
      <ScrollTimelineProvider>
        <TestComponent />
      </ScrollTimelineProvider>
    );
    expect(getByTestId('config')).toHaveTextContent(/"forceFallback":false/);
  });

  it('overrides config', () => {
    const { getByTestId } = render(
      <ScrollTimelineProvider config={{ forceFallback: true }}>
        <TestComponent />
      </ScrollTimelineProvider>
    );
    expect(getByTestId('config')).toHaveTextContent(/"forceFallback":true/);
  });

  it('sets global fallback flag when forceFallback is true', () => {
    render(
      <ScrollTimelineProvider config={{ forceFallback: true }}>
        <div />
      </ScrollTimelineProvider>
    );
    expect((window as any).__FORCE_SCROLL_TIMELINE_FALLBACK__).toBe(true);
  });
});
