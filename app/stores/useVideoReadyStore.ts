'use client';

import { create } from 'zustand';
import { devtools } from 'zustand/middleware';

// 🧠 Types
interface VideoState {
  /** Whether the video (or videos) are ready to display */
  isVideoReady: boolean;

  /** Track readiness of multiple videos if needed (optional) */
  readyMap: Record<string, boolean>;

  /** Set global ready state */
  setVideoReady: (ready: boolean) => void;

  /** Set readiness for a specific video by key (optional feature) */
  markVideoAsReady: (id: string, ready?: boolean) => void;

  /** Reset all video states */
  resetVideos: () => void;
}

// ⚙️ Zustand Store
export const useVideoReadyStore = create<VideoState>()(
  devtools(
    (set, get) => ({
      isVideoReady: false,
      readyMap: {},

      setVideoReady: (ready) => set({ isVideoReady: ready }),

      markVideoAsReady: (id, ready = true) => {
        const next = { ...get().readyMap, [id]: ready };
        const allReady = Object.values(next).every(Boolean);
        set({ readyMap: next, isVideoReady: allReady });
      },

      resetVideos: () => set({ readyMap: {}, isVideoReady: false }),
    }),
    { name: 'VideoReadyStore' }, // shows up in Redux DevTools
  ),
);
