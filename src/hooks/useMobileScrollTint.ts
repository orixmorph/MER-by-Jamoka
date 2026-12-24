import { RefObject, useEffect, useState } from 'react';

/**
 * On mobile viewports (< 768px or touch devices without fine hover),
 * keeps the gray-burgundy tint active when an image scrolls into view,
 * then automatically fades it off to full natural color after 2 seconds.
 * Has no effect on desktop hover devices.
 */
export function useMobileScrollTint(
  ref: RefObject<HTMLElement | null>,
  enabled = true,
  durationMs = 2000
): boolean {
  const [mobileTinted, setMobileTinted] = useState(false);

  useEffect(() => {
    if (!enabled) {
      setMobileTinted(false);
      return;
    }

    const isMobileViewport = () =>
      window.matchMedia('(max-width: 767px), (hover: none), (pointer: coarse)').matches;

    if (!isMobileViewport()) {
      setMobileTinted(false);
      return;
    }

    // Start tinted on mobile until viewed for 2 seconds
    setMobileTinted(true);

    const node = ref.current;
    if (!node) return;

    let timer: ReturnType<typeof setTimeout> | null = null;
    let triggered = false;

    const triggerReveal = () => {
      if (triggered) return;
      triggered = true;
      timer = setTimeout(() => {
        setMobileTinted(false);
      }, durationMs);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            triggerReveal();
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
      if (timer) clearTimeout(timer);
    };
  }, [ref, enabled, durationMs]);

  return mobileTinted;
}
