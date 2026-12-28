
'use client';

import { useEffect } from 'react';

export default function WowAnimation() {
  useEffect(() => {
    let wowInstance;
    let cancelled = false;

    const timer = setTimeout(async () => {
      try {
        const { WOW } = await import('wowjs');

        if (cancelled) return;

        wowInstance = new WOW({
          boxClass: 'wow',
          animateClass: 'animated',
          offset: 0,
          mobile: true,
          live: false,
        });

        wowInstance.init();
      } catch (error) {
        console.error('WOW.js initialization failed:', error);
      }
    }, 1500);

    return () => {
      cancelled = true;
      clearTimeout(timer);

      if (wowInstance && typeof wowInstance.stop === 'function') {
        wowInstance.stop();
      }
    };
  }, []);

  return null;
}
