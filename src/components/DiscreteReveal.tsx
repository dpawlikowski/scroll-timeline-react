import React, { HTMLAttributes, useInsertionEffect, useMemo } from 'react';

export interface DiscreteRevealProps extends HTMLAttributes<HTMLDivElement> {
  /**
   * Controls whether the element is visible.
   * When toggled to `false`, the element will animate out and then set `display: none`.
   * When toggled to `true`, it animates in from the `@starting-style` state.
   * No `AnimatePresence` needed. No JS timeouts. Pure CSS on the compositor thread.
   */
  visible: boolean;

  /**
   * Duration of the enter/exit transition in milliseconds.
   * @default 400
   */
  duration?: number;

  /**
   * CSS easing function.
   * @default 'cubic-bezier(0.4, 0, 0.2, 1)'
   */
  easing?: string;

  /**
   * The transform applied when the element is hidden (exit state).
   * @default 'translateY(20px)'
   */
  exitTransform?: string;

  /**
   * Whether to also animate a blur filter on entry/exit.
   * @default false
   */
  blur?: boolean;
}

/**
 * Smoothly animates elements in and out of the DOM using `display: none`.
 *
 * Unlike Framer Motion's `AnimatePresence`, this component uses zero JavaScript
 * for the actual animation. It leverages `@starting-style` and
 * `transition-behavior: allow-discrete` — modern CSS features that tell the
 * browser to defer the `display: none` swap until the opacity/transform
 * transition completes.
 *
 * @example
 * ```tsx
 * const [show, setShow] = useState(true);
 * return (
 *   <>
 *     <button onClick={() => setShow(!show)}>Toggle</button>
 *     <DiscreteReveal visible={show}>
 *       <div className="card">I animate in and out smoothly!</div>
 *     </DiscreteReveal>
 *   </>
 * );
 * ```
 */
export const DiscreteReveal = React.forwardRef<HTMLDivElement, DiscreteRevealProps>(
  ({ visible, duration = 400, easing = 'cubic-bezier(0.4, 0, 0.2, 1)', exitTransform = 'translateY(20px)', blur = false, children, style, className, ...props }, ref) => {

    const classId = useMemo(() => {
      const hash = `dr-${duration}-${easing.replace(/[^a-z0-9]/gi, '')}-${exitTransform.replace(/[^a-z0-9]/gi, '')}-${blur}`;
      return hash;
    }, [duration, easing, exitTransform, blur]);

    useInsertionEffect(() => {
      if (typeof document === 'undefined') return;
      
      const existingStyle = document.querySelector(`style[data-discrete-reveal="${classId}"]`);
      if (existingStyle) return;

      const durationStr = `${duration}ms`;
      const filterProp = blur ? `, filter ${durationStr} ${easing}` : '';
      const filterHidden = blur ? 'filter: blur(8px);' : '';
      const filterVisible = blur ? 'filter: blur(0);' : '';

      const css = `
        .${classId} {
          display: none;
          opacity: 0;
          transform: ${exitTransform};
          ${filterHidden}
          transition:
            opacity ${durationStr} ${easing},
            transform ${durationStr} ${easing},
            display ${durationStr} allow-discrete
            ${filterProp};
        }

        .${classId}[data-visible="true"] {
          display: block;
          opacity: 1;
          transform: none;
          ${filterVisible}
        }

        @starting-style {
          .${classId}[data-visible="true"] {
            opacity: 0;
            transform: ${exitTransform};
            ${filterHidden}
          }
        }
      `;

      const styleEl = document.createElement('style');
      styleEl.setAttribute('data-discrete-reveal', classId);
      styleEl.textContent = css;
      document.head.appendChild(styleEl);
    }, [classId, duration, easing, exitTransform, blur]);

    return (
      <div
        ref={ref}
        className={`${classId}${className ? ` ${className}` : ''}`}
        data-visible={visible ? 'true' : 'false'}
        style={style}
        {...props}
      >
        {children}
      </div>
    );
  }
);

DiscreteReveal.displayName = 'DiscreteReveal';
