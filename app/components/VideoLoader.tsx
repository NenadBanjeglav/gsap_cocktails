'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useVideoReadyStore } from '../stores/useVideoReadyStore';

/**
 * VideoLoader — full-screen overlay that fades out once video is ready.
 * Uses GSAP for smooth transition and full control over timing.
 */
export const VideoLoader = () => {
  const loaderRef = useRef<HTMLDivElement>(null);
  const { isVideoReady } = useVideoReadyStore();

  useEffect(() => {
    const loader = loaderRef.current;
    if (!loader) return;

    // If video becomes ready → fade out
    if (isVideoReady) {
      gsap.to(loader, {
        opacity: 0,
        duration: 1,
        ease: 'power2.out',
        onComplete: () => {
          loader.style.display = 'none';
        },
      });
    } else {
      // Reset state if something reloads the video
      gsap.set(loader, { opacity: 1, display: 'flex' });
    }
  }, [isVideoReady]);

  return (
    <div
      ref={loaderRef}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black text-white"
    >
      <div className="text-3xl font-(--font-modern-negra) tracking-widest select-none">
        COCKTAIL&nbsp;LOUNGE
      </div>
    </div>
  );
};
