'use client';

import React, { useEffect, useRef, useState, useSyncExternalStore } from 'react';

export interface ScrollPopupProps {
  children: React.ReactNode;
  className?: string;
  /** Stagger delay in milliseconds when entering. */
  delayMs?: number;
}

function subscribeReducedMotion(callback: () => void) {
  const media = window.matchMedia('(prefers-reduced-motion: reduce)');
  media.addEventListener('change', callback);
  return () => media.removeEventListener('change', callback);
}

function getReducedMotionSnapshot() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function getReducedMotionServerSnapshot() {
  return false;
}

/**
 * One-time viewport entrance motion: pops up smoothly when scrolled into view
 * and stays visible across subsequent up/down scrolling until page reload.
 */
export function ScrollPopup({
  children,
  className = '',
  delayMs = 0,
}: ScrollPopupProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [entered, setEntered] = useState(false);
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );

  useEffect(() => {
    if (reducedMotion || entered) return;

    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setEntered(true);
            observer.disconnect();
            break;
          }
        }
      },
      {
        threshold: 0.08,
        rootMargin: '0px 0px -24px 0px',
      }
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, [entered, reducedMotion]);

  const visible = reducedMotion || entered;

  return (
    <div
      ref={ref}
      style={
        reducedMotion
          ? undefined
          : {
              transitionDelay: `${delayMs}ms`,
            }
      }
      className={`${
        reducedMotion
          ? ''
          : 'transition-[opacity,transform,filter] duration-600 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-[opacity,transform,filter]'
      } ${
        visible
          ? 'translate-y-0 scale-100 opacity-100 blur-0'
          : 'translate-y-5 scale-[0.96] opacity-0 blur-[8px]'
      } ${className}`}
    >
      {children}
    </div>
  );
}
