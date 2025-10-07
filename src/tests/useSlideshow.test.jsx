import { renderHook, act } from '@testing-library/react';
import { vi, describe, test, expect, beforeEach } from 'vitest';
import { useSlideshow } from '@/hooks/useSlideshow';

// use fake timers so we can fast‑forward time
vi.useFakeTimers();

describe('useSlideshow', () => {
  beforeEach(() => {
    vi.clearAllTimers();          
  });

  test('cycles index automatically on interval', () => {
    const { result } = renderHook(() => useSlideshow(3, 1000)); 

    // initially index = 0
    expect(result.current.index).toBe(0);

    // after 1 second → index = 1
    act(() => vi.advanceTimersByTime(1000));
    expect(result.current.index).toBe(1);

    // after another 1 second → index = 2
    act(() => vi.advanceTimersByTime(1000));
    expect(result.current.index).toBe(2);

    // after another 1 second → wraps to 0
    act(() => vi.advanceTimersByTime(1000));
    expect(result.current.index).toBe(0);
  });

  test('next() and prev() update index manually', () => {
    const { result } = renderHook(() => useSlideshow(3, 999999)); 

    act(() => result.current.next());
    expect(result.current.index).toBe(1);

    act(() => result.current.next());
    expect(result.current.index).toBe(2);

    act(() => result.current.prev());
    expect(result.current.index).toBe(1);

    // prev() at index 1 → 0
    act(() => result.current.prev());
    expect(result.current.index).toBe(0);

    // prev() at index 0 → wraps to 2
    act(() => result.current.prev());
    expect(result.current.index).toBe(2);
  });

  test('pause() stops the timer and resume() restarts it', () => {
    const { result } = renderHook(() => useSlideshow(2, 500));

    // pause immediately
    act(() => result.current.pause());

    act(() => vi.advanceTimersByTime(1000));
    expect(result.current.index).toBe(0); 

    // resume and advance
    act(() => result.current.resume());
    act(() => vi.advanceTimersByTime(500));
    expect(result.current.index).toBe(1);
  });
});
