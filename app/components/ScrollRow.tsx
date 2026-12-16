'use client';

import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';

interface ScrollRowProps {
  children: ReactNode;
  /** Accessible name for the scrollable region. */
  label: string;
  count: number;
}

/** Fraction of the visible track width moved per arrow click. */
const PAGE_RATIO = 0.85;
/** Pixel slack so sub-pixel scroll positions still count as "at the edge". */
const EDGE_EPSILON = 4;

/**
 * Horizontal, swipeable card track with prev/next controls. Used when a
 * category row holds more cards than fit comfortably in one wrapped row.
 */
export default function ScrollRow({ children, label, count }: ScrollRowProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const frame = useRef(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);

  const measure = useCallback(() => {
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      const el = trackRef.current;
      if (!el) return;
      setCanPrev(el.scrollLeft > EDGE_EPSILON);
      setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - EDGE_EPSILON);
    });
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    measure();
    el.addEventListener('scroll', measure, { passive: true });
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => {
      el.removeEventListener('scroll', measure);
      ro.disconnect();
      cancelAnimationFrame(frame.current);
    };
  }, [measure]);

  const page = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollBy({ left: dir * el.clientWidth * PAGE_RATIO, behavior: reduce ? 'auto' : 'smooth' });
  };

  const hasOverflow = canPrev || canNext;

  return (
    <div className="scroll-row" data-can-prev={canPrev} data-can-next={canNext}>
      {hasOverflow && (
        <div className="scroll-row__bar">
          <span className="scroll-row__hint" aria-hidden="true">
            SWIPE · {String(count).padStart(2, '0')}
          </span>
          <div className="scroll-row__controls">
            <button
              type="button"
              className="scroll-row__btn"
              onClick={() => page(-1)}
              disabled={!canPrev}
              aria-label="이전 영상 보기"
            >
              <Arrow flip />
            </button>
            <button
              type="button"
              className="scroll-row__btn"
              onClick={() => page(1)}
              disabled={!canNext}
              aria-label="다음 영상 보기"
            >
              <Arrow />
            </button>
          </div>
        </div>
      )}
      <div
        ref={trackRef}
        className="scroll-row__track scrollbar-none"
        role="region"
        aria-label={label}
        tabIndex={0}
      >
        {children}
      </div>
    </div>
  );
}

function Arrow({ flip = false }: { flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="18"
      height="18"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      style={flip ? { transform: 'scaleX(-1)' } : undefined}
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}
