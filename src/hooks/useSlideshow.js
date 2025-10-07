import { useEffect, useState, useRef, useCallback } from 'react';

/**
 * Generic slideshow/index‑cycling hook.
 *
 * @param {number} length        
 * @param {number} intervalMs    
 * @returns {{
 *   index:  number,
 *   next:   () => void,
 *   prev:   () => void,
 *   pause:  () => void,
 *   resume: () => void,
 * }}
 */
export function useSlideshow(length, intervalMs = 4000) {
  const [index, setIndex] = useState(0);
  const timerRef = useRef();

  const next = useCallback(
    () => setIndex(i => (i + 1) % length),
    [length]
  );

  const prev = useCallback(
    () => setIndex(i => (i - 1 + length) % length),
    [length]
  );

  const clear = () => {
    clearInterval(timerRef.current);
    timerRef.current = null;
  };

  const pause = clear;

  const resume = useCallback(() => {
    clear();
    timerRef.current = setInterval(next, intervalMs);
  }, [next, intervalMs]);

  // start timer on mount & clean up on unmount
  useEffect(() => {
    resume();
    return clear;
  }, [resume]);

  return { index, next, prev, pause, resume };
}
