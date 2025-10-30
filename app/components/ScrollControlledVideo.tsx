'use client';

import { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/all';
import { useVideoReadyStore } from '../stores/useVideoReadyStore';

export const ScrollControlledVideo = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const { setVideoReady } = useVideoReadyStore();

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.registerPlugin(ScrollTrigger);

      const video = videoRef.current;
      if (!video) return;

      const proxy = { time: 0 };
      let tl: gsap.core.Timeline | null = null;

      const handleLoadedMetadata = () => {
        setVideoReady(true);
        gsap.to(video, { opacity: 1, duration: 1.2, ease: 'power2.out' });

        // 👇 get the Cocktails section as the endpoint
        const cocktailsSection = document.querySelector('#cocktails');
        if (!cocktailsSection || !video.duration) return;

        tl = gsap.timeline({
          scrollTrigger: {
            trigger: document.body,
            start: 'top top',
            endTrigger: cocktailsSection, // <-- video ends when Cocktails section ends
            end: 'bottom bottom',
            scrub: 1,
            invalidateOnRefresh: true,

            // Fade the video out when you scroll past Cocktails
            onLeave: () => {
              gsap.to(video, { opacity: 0, duration: 1.2, ease: 'power2.out' });
            },
            onEnterBack: () => {
              gsap.to(video, { opacity: 1, duration: 1.2, ease: 'power2.out' });
            },
          },
          onUpdate: () => {
            if (video.readyState >= 2 && proxy.time <= video.duration) {
              video.currentTime = proxy.time;
            }
          },
        });

        tl.to(proxy, { time: video.duration, ease: 'none' });
        ScrollTrigger.refresh(true);
      };

      const handleError = () => {
        console.error('🚨 Video failed to load');
        setVideoReady(true);
      };

      video.addEventListener('loadedmetadata', handleLoadedMetadata);
      video.addEventListener('error', handleError);
      video.load();

      return () => {
        video.removeEventListener('loadedmetadata', handleLoadedMetadata);
        video.removeEventListener('error', handleError);
        ScrollTrigger.getAll().forEach((t) => t.kill());
        tl?.kill();
      };
    });

    return () => ctx.revert();
  }, [setVideoReady]);

  return (
    <div className="fixed inset-0 z-0 bg-black">
      <video
        ref={videoRef}
        src="/videos/output.mp4"
        muted
        playsInline
        preload="auto"
        className="w-full h-full object-cover opacity-0 transition-opacity duration-700"
      />
      <div className="absolute inset-0 bg-[url('/images/noise.png')] bg-cover bg-center opacity-40" />
    </div>
  );
};
