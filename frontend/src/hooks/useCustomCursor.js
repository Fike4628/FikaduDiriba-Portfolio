import { useEffect, useRef } from 'react';

export default function useCustomCursor() {
  const cursorRef  = useRef(null);
  const trailRef   = useRef(null);
  const glowRef    = useRef(null);
  const posRef     = useRef({ x: 0, y: 0 });
  const trailPos   = useRef({ x: 0, y: 0 });
  const rafId      = useRef(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    const trail  = trailRef.current;
    const glow   = glowRef.current;
    if (!cursor || !trail || !glow) return;

    const onMove = (e) => {
      posRef.current = { x: e.clientX, y: e.clientY };
      cursor.style.left = e.clientX + 'px';
      cursor.style.top  = e.clientY + 'px';
      glow.style.left   = e.clientX + 'px';
      glow.style.top    = e.clientY + 'px';
    };

    // Smooth trail with lerp
    const lerp = (a, b, t) => a + (b - a) * t;
    const animateTrail = () => {
      trailPos.current.x = lerp(trailPos.current.x, posRef.current.x, 0.12);
      trailPos.current.y = lerp(trailPos.current.y, posRef.current.y, 0.12);
      trail.style.left = trailPos.current.x + 'px';
      trail.style.top  = trailPos.current.y + 'px';
      rafId.current = requestAnimationFrame(animateTrail);
    };
    animateTrail();

    // Grow on interactive elements
    const onEnter = () => {
      cursor.classList.add('cursor-grow');
      trail.style.opacity = '0';
    };
    const onLeave = () => {
      cursor.classList.remove('cursor-grow');
      trail.style.opacity = '1';
    };

    const addListeners = () => {
      document.querySelectorAll('a, button, [data-cursor="pointer"]').forEach(el => {
        el.addEventListener('mouseenter', onEnter);
        el.addEventListener('mouseleave', onLeave);
      });
    };

    // Re-attach on DOM changes
    const observer = new MutationObserver(addListeners);
    observer.observe(document.body, { childList: true, subtree: true });
    addListeners();

    document.addEventListener('mousemove', onMove);

    return () => {
      document.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(rafId.current);
      observer.disconnect();
    };
  }, []);

  return { cursorRef, trailRef, glowRef };
}
