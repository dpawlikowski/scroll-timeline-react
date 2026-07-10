import React, { useEffect, useRef, useState } from 'react';
import { useScrollCSSVar } from '../hooks/useScrollCSSVar';
import { isBrowser } from '../utils/support';

export interface ImageSequenceProps extends React.HTMLAttributes<HTMLDivElement> {
  /**
   * Array of URLs to the images (frames) of the sequence.
   */
  frameUrls: string[];

  /**
   * The object-fit style for the canvas.
   * @default 'cover'
   */
  objectFit?: 'cover' | 'contain' | 'fill';

  /**
   * Inset for the scroll tracking (similar to useViewTimeline).
   * @default 'none'
   */
  inset?: string;
}

/**
 * Creates an "Apple-style" video scrubbing effect by rendering a sequence of images
 * to a canvas synchronized with scroll progress.
 *
 * It uses a high-performance requestAnimationFrame loop and reads scroll progress
 * from a CSS custom property to completely bypass React's render cycle during scrolling.
 */
export const ImageSequence = React.forwardRef<HTMLDivElement, ImageSequenceProps>(
  ({ frameUrls, objectFit = 'cover', inset = 'none', style, className, ...rest }, externalRef) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const [loaded, setLoaded] = useState(false);
    const imagesRef = useRef<HTMLImageElement[]>([]);
    const lastDrawnIndex = useRef<number>(-1);

    // This hook sets `--seq-progress` on the container natively as we scroll.
    const { ref: scrollRef } = useScrollCSSVar({ name: 'seq-progress', inset });

    // Merge refs
    const setRef = (el: HTMLDivElement | null) => {
      (containerRef as React.MutableRefObject<HTMLDivElement | null>).current = el;
      scrollRef(el);
      if (typeof externalRef === 'function') externalRef(el);
      else if (externalRef) (externalRef as React.MutableRefObject<HTMLDivElement | null>).current = el;
    };

    // Preload images
    useEffect(() => {
      if (!isBrowser) return;

      let isMounted = true;
      const images: HTMLImageElement[] = [];
      let loadedCount = 0;
      const total = frameUrls.length;

      if (total === 0) return;

      const onLoad = () => {
        loadedCount++;
        if (loadedCount === total && isMounted) {
          imagesRef.current = images;
          setLoaded(true);
        }
      };

      frameUrls.forEach((url, i) => {
        const img = new Image();
        img.src = url;
        img.onload = onLoad;
        img.onerror = onLoad; // Count errors to prevent infinite hanging
        images[i] = img;
      });

      return () => {
        isMounted = false;
      };
    }, [frameUrls]);

    // Canvas drawing loop
    useEffect(() => {
      if (!loaded || !isBrowser || frameUrls.length === 0) return;

      const canvas = canvasRef.current;
      const container = containerRef.current;
      if (!canvas || !container) return;

      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      let rafId: number;
      const images = imagesRef.current;
      const totalFrames = images.length;

      // Force initial size
      const resizeCanvas = () => {
        const rect = container.getBoundingClientRect();
        canvas.width = rect.width * (window.devicePixelRatio || 1);
        canvas.height = rect.height * (window.devicePixelRatio || 1);
        lastDrawnIndex.current = -1; // Force redraw on resize
      };
      
      resizeCanvas();
      window.addEventListener('resize', resizeCanvas);

      const drawFrame = (index: number) => {
        if (index === lastDrawnIndex.current) return;
        const img = images[index];
        if (!img || !img.complete || img.naturalWidth === 0) return;

        const cw = canvas.width;
        const ch = canvas.height;
        const iw = img.naturalWidth;
        const ih = img.naturalHeight;

        ctx.clearRect(0, 0, cw, ch);

        let drawW = cw;
        let drawH = ch;
        let offsetX = 0;
        let offsetY = 0;

        if (objectFit === 'cover') {
          const scale = Math.max(cw / iw, ch / ih);
          drawW = iw * scale;
          drawH = ih * scale;
          offsetX = (cw - drawW) / 2;
          offsetY = (ch - drawH) / 2;
        } else if (objectFit === 'contain') {
          const scale = Math.min(cw / iw, ch / ih);
          drawW = iw * scale;
          drawH = ih * scale;
          offsetX = (cw - drawW) / 2;
          offsetY = (ch - drawH) / 2;
        }

        // Draw image
        ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
        lastDrawnIndex.current = index;
      };

      // The magic loop: read CSS variable directly without React state
      const loop = () => {
        const style = getComputedStyle(container);
        const progressStr = style.getPropertyValue('--seq-progress');
        let progress = parseFloat(progressStr);
        if (isNaN(progress)) progress = 0;
        
        // Clamp 0 to 1
        progress = Math.max(0, Math.min(1, progress));

        const targetIndex = Math.min(
          Math.floor(progress * totalFrames),
          totalFrames - 1
        );

        drawFrame(targetIndex);
        rafId = requestAnimationFrame(loop);
      };

      rafId = requestAnimationFrame(loop);

      return () => {
        cancelAnimationFrame(rafId);
        window.removeEventListener('resize', resizeCanvas);
      };
    }, [loaded, frameUrls.length, objectFit]);

    return (
      <div
        ref={setRef}
        className={className}
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          overflow: 'hidden',
          ...style,
        }}
        {...rest}
      >
        <canvas
          ref={canvasRef}
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            display: 'block',
          }}
        />
        {!loaded && (
          <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(0,0,0,0.1)' }}>
            <span style={{ fontFamily: 'sans-serif', fontSize: 12, opacity: 0.5 }}>Loading sequence...</span>
          </div>
        )}
      </div>
    );
  }
);

ImageSequence.displayName = 'ImageSequence';
