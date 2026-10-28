import useCustomCursor from '../hooks/useCustomCursor';

export default function CustomCursor() {
  const { cursorRef, trailRef, glowRef } = useCustomCursor();

  return (
    <>
      {/* Outer glow that loosely follows mouse */}
      <div ref={glowRef} className="cursor-glow" />

      {/* Trailing ring */}
      <div ref={trailRef} className="cursor-trail" />

      {/* Sharp dot */}
      <div ref={cursorRef} className="custom-cursor" />
    </>
  );
}
