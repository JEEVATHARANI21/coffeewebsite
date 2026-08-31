import { useState, useEffect, useRef, useCallback } from 'react';

/**
 * Custom hook to preload 120 animation frames and render them on canvas via requestAnimationFrame.
 * Features stable 'contain' aspect ratio fitting with 12% safe margin around the coffee product.
 * @param {number} totalFrames - 120
 * @param {string} pathPrefix - /assets/coffee/frame-
 */
export function useImageSequence(totalFrames = 120, pathPrefix = '/assets/coffee/frame-') {
  const [progress, setProgress] = useState(0);
  const [loadedCount, setLoadedCount] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const imagesRef = useRef([]);
  const lastRenderedFrameRef = useRef(-1);
  const targetFrameRef = useRef(0);
  const isRenderingRef = useRef(false);

  useEffect(() => {
    let isMounted = true;
    let loaded = 0;
    const loadedImages = new Array(totalFrames);

    const padNumber = (num) => String(num).padStart(3, '0');

    for (let i = 1; i <= totalFrames; i++) {
      const img = new Image();
      const primaryUrl = `${pathPrefix}${padNumber(i)}.jpg`;
      const fallbackUrl = `/assets/coffee/ezgif-frame-${padNumber(i)}.jpg`;

      const handleImageDone = () => {
        if (!isMounted) return;
        loaded++;
        setLoadedCount(loaded);
        const pct = Math.min(100, Math.floor((loaded / totalFrames) * 100));
        setProgress(pct);

        if (loaded >= totalFrames) {
          setIsLoaded(true);
        }
      };

      img.onload = handleImageDone;
      img.onerror = () => {
        if (!isMounted) return;
        img.onload = handleImageDone;
        img.onerror = handleImageDone;
        img.src = fallbackUrl;
      };

      img.src = primaryUrl;
      loadedImages[i - 1] = img;
    }

    imagesRef.current = loadedImages;

    return () => {
      isMounted = false;
    };
  }, [totalFrames, pathPrefix]);

  /**
   * Render target frame index onto canvas without cropping or artificial scaling.
   */
  const renderFrame = useCallback((canvas, frameIndex) => {
    if (!canvas || !imagesRef.current || imagesRef.current.length === 0) return;

    const clampedIndex = Math.max(0, Math.min(totalFrames - 1, Math.floor(frameIndex)));
    targetFrameRef.current = clampedIndex;

    if (isRenderingRef.current) return;
    isRenderingRef.current = true;

    requestAnimationFrame(() => {
      isRenderingRef.current = false;
      const idx = targetFrameRef.current;
      let img = imagesRef.current[idx];

      // Robust Fallback: If target frame is loading, use nearest loaded frame
      if (!img || !img.complete || img.naturalWidth === 0) {
        for (let offset = 1; offset < totalFrames; offset++) {
          const prevIdx = idx - offset;
          const nextIdx = idx + offset;
          if (prevIdx >= 0 && imagesRef.current[prevIdx]?.complete && imagesRef.current[prevIdx]?.naturalWidth > 0) {
            img = imagesRef.current[prevIdx];
            break;
          }
          if (nextIdx < totalFrames && imagesRef.current[nextIdx]?.complete && imagesRef.current[nextIdx]?.naturalWidth > 0) {
            img = imagesRef.current[nextIdx];
            break;
          }
        }
      }

      if (!img || !img.complete || img.naturalWidth === 0) return;

      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      lastRenderedFrameRef.current = idx;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = canvas.clientWidth || window.innerWidth;
      const height = canvas.clientHeight || window.innerHeight;

      const targetWidth = Math.round(width * dpr);
      const targetHeight = Math.round(height * dpr);

      if (canvas.width !== targetWidth || canvas.height !== targetHeight) {
        canvas.width = targetWidth;
        canvas.height = targetHeight;
      }

      ctx.clearRect(0, 0, targetWidth, targetHeight);

      // Stable 'contain' aspect ratio math with 12% safe padding margin
      const imgWidth = img.naturalWidth;
      const imgHeight = img.naturalHeight;
      const imgRatio = imgWidth / imgHeight;

      // Restrict max bounds to 86% of canvas viewport for clean product framing
      const maxDrawWidth = targetWidth * 0.86;
      const maxDrawHeight = targetHeight * 0.86;

      let drawWidth, drawHeight;

      if (maxDrawWidth / maxDrawHeight > imgRatio) {
        drawHeight = maxDrawHeight;
        drawWidth = maxDrawHeight * imgRatio;
      } else {
        drawWidth = maxDrawWidth;
        drawHeight = maxDrawWidth / imgRatio;
      }

      const offsetX = (targetWidth - drawWidth) / 2;
      const offsetY = (targetHeight - drawHeight) / 2;

      ctx.save();
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
      ctx.restore();
    });
  }, [totalFrames]);

  return {
    isLoaded,
    progress,
    loadedCount,
    renderFrame,
    images: imagesRef.current
  };
}
