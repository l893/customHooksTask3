import { useState, useRef, useCallback, useEffect } from 'react';

export const useHover = (options = {}) => {
  const { delayEnter = 50, delayLeave = 50 } = options;

  const [hovered, setHovered] = useState(false);

  const elementRef = useRef(null);

  const enterTimerRef = useRef(null);
  const leaveTimerRef = useRef(null);

  const clearTimers = useCallback(() => {
    if (enterTimerRef.current) {
      clearTimeout(enterTimerRef.current);
      enterTimerRef.current = null;
    }
    if (leaveTimerRef.current) {
      clearTimeout(leaveTimerRef.current);
      leaveTimerRef.current = null;
    }
  }, []);

  const handleMouseEnter = useCallback(() => {
    if (leaveTimerRef.current) {
      clearTimeout(leaveTimerRef.current);
      leaveTimerRef.current = null;
    }

    if (delayEnter <= 0) {
      setHovered(true);
      return;
    }

    enterTimerRef.current = setTimeout(() => {
      setHovered(true);
      enterTimerRef.current = null;
    }, delayEnter);
  }, [delayEnter]);

  const handleMouseLeave = useCallback(() => {
    if (enterTimerRef.current) {
      clearTimeout(enterTimerRef.current);
      enterTimerRef.current = null;
    }

    if (delayLeave <= 0) {
      setHovered(false);
      return;
    }

    leaveTimerRef.current = setTimeout(() => {
      setHovered(false);
      leaveTimerRef.current = null;
    }, delayLeave);
  }, [delayLeave]);

  useEffect(() => {
    const element = elementRef.current;

    if (!element) {
      return;
    }

    element.addEventListener('mouseenter', handleMouseEnter);
    element.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      element.removeEventListener('mouseenter', handleMouseEnter);
      element.removeEventListener('mouseleave', handleMouseLeave);

      clearTimers();
    };
  }, [handleMouseEnter, handleMouseLeave, clearTimers]);

  return {
    hovered,
    ref: elementRef,
  };
};
