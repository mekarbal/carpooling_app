import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent,
} from "react";

const SWIPE_THRESHOLD_PX = 50;

interface UseCarouselOptions {
  count: number;
  intervalMs?: number;
  autoPlay?: boolean;
}

export function useCarousel({
  count,
  intervalMs = 6500,
  autoPlay = true,
}: UseCarouselOptions) {
  const [index, setIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const pointerStartX = useRef<number | null>(null);

  const goTo = useCallback(
    (target: number) => setIndex(((target % count) + count) % count),
    [count],
  );
  const goNext = useCallback(() => goTo(index + 1), [goTo, index]);
  const goPrev = useCallback(() => goTo(index - 1), [goTo, index]);

  useEffect(() => {
    if (!autoPlay || isPaused || count < 2) return;
    const timer = window.setInterval(
      () => setIndex((current) => (current + 1) % count),
      intervalMs,
    );
    return () => window.clearInterval(timer);
  }, [autoPlay, isPaused, count, intervalMs]);

  const swipeHandlers = {
    onPointerDown: (event: PointerEvent) => {
      pointerStartX.current = event.clientX;
    },
    onPointerUp: (event: PointerEvent) => {
      const startX = pointerStartX.current;
      pointerStartX.current = null;
      if (startX === null) return;
      const delta = event.clientX - startX;
      if (delta <= -SWIPE_THRESHOLD_PX) goNext();
      if (delta >= SWIPE_THRESHOLD_PX) goPrev();
    },
  };

  return {
    index,
    goTo,
    goNext,
    goPrev,
    pause: () => setIsPaused(true),
    resume: () => setIsPaused(false),
    swipeHandlers,
  };
}
