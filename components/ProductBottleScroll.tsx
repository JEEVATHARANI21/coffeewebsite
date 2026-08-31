'use client';

import React, { useEffect, useRef, useState, useCallback } from 'react';
import { useScroll, useTransform, motion } from 'framer-motion';

interface ProductBottleScrollProps {
  folderPath?: string;
  totalFrames?: number;
}

export default function ProductBottleScroll({
  folderPath = '/images/prime',
  totalFrames = 120,
}: ProductBottleScrollProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const [loadedCount, setLoadedCount] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const rafIdRef = useRef<number | null>(null);
  const lastFrameIndexRef = useRef<number>(-1);

  // Framer Motion Scroll Progress for container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // Convert scroll progress (0 -> 1) into frame index (0 -> 119)
  const frameIndexMotion = useTransform(
    scrollYProgress,
    [0, 1],
    [0, totalFrames - 1]
  );

  // Preload 120 Images into Memory Cache
  useEffect(() => {
    let isMounted = true;
    let loaded = 0;
    const cache: HTMLImageElement[] = new Array(totalFrames);

    for (let i = 1; i <= totalFrames; i++) {
      const img = new Image();
      const filename = `${folderPath}/${i}.webp`;

      img.onload = () => {
        if (!isMounted) return;
        loaded++;
        setLoadedCount(loaded);
        if (loaded === totalFrames) {
          setIsLoaded(true);
        }
      };

      img.onerror = () => {
        if (!isMounted) return;
        // Fallback to jpg if webp is not available
        img.src = `${folderPath}/${i}.jpg`;
        loaded++;
        setLoadedCount(loaded);
        if (loaded === totalFrames) {
          setIsLoaded(true);
        }
      };

      img.src = filename;
      cache[i - 1] = img;
    }

    imagesRef.current = cache;

    return () => {
      isMounted = false;
      if (rafIdRef.current) cancelAnimationFrame(rafIdRef.current);
    };
  }, [folderPath, totalFrames]);

  // Render Frame on Canvas using requestAnimationFrame
  const drawFrame = useCallback((index: number) => {
    const canvas = canvasRef.current;
    if (!canvas || !imagesRef.current || imagesRef.current.length === 0) return;

    const clampedIndex = Math.max(0, Math.min(totalFrames - 1, Math.floor(index)));
    const img = imagesRef.current[clampedIndex];

    if (!img || !img.complete || img.naturalWidth === 0) return;

    if (lastFrameIndexRef.current === clampedIndex) {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = canvas.clientWidth || window.innerWidth;
      const height = canvas.clientHeight || window.innerHeight;
      if (
        canvas.width === Math.round(width * dpr) &&
        canvas.height === Math.round(height * dpr)
      ) {
        return;
      }
    }

    if (rafIdRef.current) cancelAnimationFrame(rafIdRef.current);

    rafIdRef.current = requestAnimationFrame(() => {
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      lastFrameIndexRef.current = clampedIndex;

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

      // Object-fit: cover math centering bottle visual
      const imgWidth = img.naturalWidth;
      const imgHeight = img.naturalHeight;
      const imgRatio = imgWidth / imgHeight;
      const canvasRatio = targetWidth / targetHeight;

      let drawWidth: number, drawHeight: number, offsetX: number, offsetY: number;

      if (canvasRatio > imgRatio) {
        drawWidth = targetWidth;
        drawHeight = targetWidth / imgRatio;
        offsetX = 0;
        offsetY = (targetHeight - drawHeight) / 2;
      } else {
        drawWidth = targetHeight * imgRatio;
        drawHeight = targetHeight;
        offsetX = (targetWidth - drawWidth) / 2;
        offsetY = 0;
      }

      ctx.save();
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
      ctx.restore();
    });
  }, [totalFrames]);

  // Subscribe Framer Motion scroll transformation to canvas render loop
  useEffect(() => {
    if (!isLoaded) return;

    // Draw initial frame
    drawFrame(0);

    const unsubscribe = frameIndexMotion.on('change', (latestIndex) => {
      drawFrame(latestIndex);
    });

    const handleResize = () => {
      const currentIdx = Math.max(0, Math.min(totalFrames - 1, Math.floor(frameIndexMotion.get())));
      drawFrame(currentIdx);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      unsubscribe();
      window.removeEventListener('resize', handleResize);
    };
  }, [isLoaded, frameIndexMotion, drawFrame, totalFrames]);

  const progressPercent = Math.min(100, Math.floor((loadedCount / totalFrames) * 100));

  return (
    <div ref={containerRef} className="relative w-full h-[500vh] bg-black">
      {/* Loading Overlay */}
      {!isLoaded && (
        <div className="fixed inset-0 z-50 bg-black flex flex-col items-center justify-center px-6">
          <div className="w-16 h-16 rounded-full border-2 border-strawberry-red/20 border-t-strawberry-red animate-spin mb-6 flex items-center justify-center">
            <div className="w-8 h-8 rounded-full bg-strawberry-red/40 animate-pulse" />
          </div>

          <h2 className="font-outfit text-3xl md:text-5xl font-black tracking-widest text-white mb-2">
            PRIMO STRAWBERRY
          </h2>

          <p className="text-xs uppercase tracking-[0.35em] text-red-400/80 mb-6 font-sans">
            LOADING EXPERIENCE...
          </p>

          <div className="w-64 h-1.5 bg-white/10 rounded-full overflow-hidden mb-4">
            <div
              className="h-full bg-gradient-to-r from-deep-crimson via-strawberry-red to-glow-gold transition-all duration-200"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          <div className="flex items-center justify-between w-64 text-xs text-white/60">
            <span>Loading {loadedCount} / {totalFrames}</span>
            <span className="font-bold text-strawberry-red">{progressPercent}%</span>
          </div>
        </div>
      )}

      {/* Sticky Full-Screen Canvas Container */}
      <div className="sticky top-0 w-full h-screen overflow-hidden flex items-center justify-center">
        {/* Glowing Background Radial Overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(198,40,40,0.3)_0%,rgba(8,4,4,1)_75%)] pointer-events-none z-0" />

        {/* HTML5 Canvas */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full object-cover z-10 transition-transform duration-300 ease-out"
        />

        {/* Dark Editorial Vignette */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/70 z-20 pointer-events-none" />
      </div>
    </div>
  );
}
