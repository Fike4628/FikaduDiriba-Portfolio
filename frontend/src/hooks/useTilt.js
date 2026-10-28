import { useRef, useEffect } from 'react';

export default function useTilt(options = {}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const {
      maxTilt = 15,
      perspective = 1000,
      scale = 1.04,
      speed = 300,
      glare = true,
    } = options;

    let glareEl = null;
    if (glare) {
      glareEl = document.createElement('div');
      glareEl.style.cssText = `
        position:absolute; inset:0; border-radius:inherit;
        pointer-events:none; overflow:hidden; z-index:2;
      `;
      const glareInner = document.createElement('div');
      glareInner.style.cssText = `
        position:absolute; width:200%; height:200%;
        top:-50%; left:-50%;
        background: radial-gradient(circle at 50% 50%, rgba(255,255,255,0.15) 0%, transparent 60%);
        opacity:0; transition:opacity 0.3s;
      `;
      glareEl.appendChild(glareInner);
      el.style.position = 'relative';
      el.appendChild(glareEl);
    }

    const onMove = (e) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const cx = rect.width / 2;
      const cy = rect.height / 2;
      const tiltX = ((y - cy) / cy) * maxTilt;
      const tiltY = ((cx - x) / cx) * maxTilt;

      el.style.transition = `transform ${speed}ms ease`;
      el.style.transform = `perspective(${perspective}px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale(${scale})`;

      if (glare && glareEl) {
        const inner = glareEl.firstChild;
        const glareX = (x / rect.width) * 100;
        const glareY = (y / rect.height) * 100;
        inner.style.background = `radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255,255,255,0.18) 0%, transparent 60%)`;
        inner.style.opacity = '1';
      }
    };

    const onLeave = () => {
      el.style.transition = `transform ${speed}ms ease`;
      el.style.transform = `perspective(${perspective}px) rotateX(0deg) rotateY(0deg) scale(1)`;
      if (glare && glareEl) {
        glareEl.firstChild.style.opacity = '0';
      }
    };

    el.addEventListener('mousemove', onMove);
    el.addEventListener('mouseleave', onLeave);

    return () => {
      el.removeEventListener('mousemove', onMove);
      el.removeEventListener('mouseleave', onLeave);
      if (glare && glareEl && el.contains(glareEl)) el.removeChild(glareEl);
    };
  }, []);

  return ref;
}
