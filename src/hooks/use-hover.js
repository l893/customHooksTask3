import { useState, useRef, useCallback, useEffect } from 'react';

export const useHover = (options = {}) => {
  const { delayEnter = 50, delayLeave = 50 } = options;

  const [hovered, setHovered] = useState(false);
  const elementRef = useRef(null);
  const enterTimerRef = useRef(null);
  const leaveTimerRef = useRef(null);

  // Функция очистки таймеров браузера
  const clearTimers = useCallback(() => {
    if (enterTimerRef.current !== null) {
      clearTimeout(enterTimerRef.current);
      enterTimerRef.current = null;
    }
    if (leaveTimerRef.current !== null) {
      clearTimeout(leaveTimerRef.current);
      leaveTimerRef.current = null;
    }
  }, []);

  const handleMouseEnter = useCallback(() => {
    clearTimers();

    if (delayEnter <= 0) {
      setHovered(true);
      return;
    }

    enterTimerRef.current = setTimeout(() => {
      setHovered(true);
      enterTimerRef.current = null;
    }, delayEnter);
  }, [delayEnter, clearTimers]);

  const handleMouseLeave = useCallback(() => {
    clearTimers();

    if (delayLeave <= 0) {
      setHovered(false);
      return;
    }

    leaveTimerRef.current = setTimeout(() => {
      setHovered(false);
      leaveTimerRef.current = null;
    }, delayLeave);
  }, [delayLeave, clearTimers]);

  useEffect(() => {
    const element = elementRef.current;

    if (!element) {
      return;
    }

    element.addEventListener('mouseenter', handleMouseEnter);
    element.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      // Очищаем браузерные события
      element.removeEventListener('mouseenter', handleMouseEnter);
      element.removeEventListener('mouseleave', handleMouseLeave);

      // Очищаем таймеры браузера
      clearTimers();
    };
  }, [handleMouseEnter, handleMouseLeave, clearTimers]);

  return {
    hovered,
    ref: elementRef,
  };
};
