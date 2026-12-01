import { useEffect, useRef } from 'react';

/**
 * Animated hero background:
 * - Deep-space star field with twinkling
 * - Flowing aurora / plasma waves
 * - Glowing neural-net nodes that pulse and connect
 * - Subtle mouse-reactive drift
 */
export default function HeroBackground() {
  const canvasRef = useRef(null);
  const mouse     = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx    = canvas.getContext('2d');
    let raf, W, H;

    // ── Resize ───────────────────────────────────────────────
    const resize = () => {
      W = canvas.width  = canvas.offsetWidth;
      H = canvas.height = canvas.offsetHeight;
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    // ── Mouse ────────────────────────────────────────────────
    const onMouse = (e) => {
      mouse.current = { x: e.clientX, y: e.clientY };
    };
    window.addEventListener('mousemove', onMouse);

    // ── Stars ────────────────────────────────────────────────
    const STAR_COUNT = 140;
    const stars = Array.from({ length: STAR_COUNT }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: Math.random() * 1.4 + 0.2,
      twinkle: Math.random() * Math.PI * 2,
      speed:   Math.random() * 0.012 + 0.004,
      drift:   (Math.random() - 0.5) * 0.00015,
    }));

    // ── Neural nodes ─────────────────────────────────────────
    const NODE_COUNT = 28;
    const nodes = Array.from({ length: NODE_COUNT }, () => ({
      x:   Math.random(),
      y:   Math.random(),
      vx:  (Math.random() - 0.5) * 0.0006,
      vy:  (Math.random() - 0.5) * 0.0006,
      r:   Math.random() * 2.5 + 1,
      phase: Math.random() * Math.PI * 2,
    }));

    // ── Aurora bands ─────────────────────────────────────────
    const BANDS = [
      { y: 0.25, amp: 0.06, freq: 1.2, speed: 0.0004, hue: 190, alpha: 0.045 },
      { y: 0.45, amp: 0.05, freq: 0.9, speed: 0.0003, hue: 210, alpha: 0.035 },
      { y: 0.70, amp: 0.04, freq: 1.5, speed: 0.0005, hue: 260, alpha: 0.030 },
    ];

    let t = 0;

    // ── Draw ─────────────────────────────────────────────────
    const draw = () => {
      // Guard: skip frame if canvas has no size yet
      if (!W || !H || W === 0 || H === 0) {
        raf = requestAnimationFrame(draw);
        return;
      }

      t += 1;
      ctx.clearRect(0, 0, W, H);

      // Base gradient
      const bg = ctx.createLinearGradient(0, 0, W, H);
      bg.addColorStop(0,   '#0a0f1e');
      bg.addColorStop(0.5, '#0d1b2a');
      bg.addColorStop(1,   '#0a1628');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      // ── Aurora waves ──────────────────────────────────────
      BANDS.forEach(b => {
        const phase = t * b.speed;
        ctx.save();
        ctx.globalAlpha = b.alpha;
        const grad = ctx.createLinearGradient(0, (b.y - b.amp) * H, 0, (b.y + b.amp * 3) * H);
        grad.addColorStop(0,   `hsla(${b.hue},100%,65%,0)`);
        grad.addColorStop(0.3, `hsla(${b.hue},100%,65%,0.9)`);
        grad.addColorStop(1,   `hsla(${b.hue},100%,65%,0)`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.moveTo(0, H);
        for (let x = 0; x <= W; x += 4) {
          const nx  = x / W;
          const ny  = b.y + Math.sin(nx * Math.PI * b.freq + phase) * b.amp
                         + Math.sin(nx * Math.PI * b.freq * 2.3 + phase * 1.7) * b.amp * 0.4;
          ctx.lineTo(x, ny * H);
        }
        ctx.lineTo(W, H);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      });

      // ── Stars ─────────────────────────────────────────────
      stars.forEach(s => {
        s.twinkle += s.speed;
        s.x += s.drift;
        if (s.x < 0) s.x = 1;
        if (s.x > 1) s.x = 0;

        const alpha = 0.35 + Math.sin(s.twinkle) * 0.35;
        const mx    = W > 0 ? (mouse.current.x / W - 0.5) * 0.003 : 0;
        const my    = H > 0 ? (mouse.current.y / H - 0.5) * 0.003 : 0;

        ctx.beginPath();
        ctx.arc((s.x + mx) * W, (s.y + my) * H, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(180,220,255,${alpha})`;
        ctx.fill();

        // Rare sparkle cross
        if (s.r > 1.1 && Math.sin(s.twinkle * 2) > 0.85) {
          ctx.save();
          ctx.globalAlpha = alpha * 0.6;
          ctx.strokeStyle = '#7df9ff';
          ctx.lineWidth   = 0.4;
          const px = (s.x + mx) * W, py = (s.y + my) * H;
          ctx.beginPath();
          ctx.moveTo(px - s.r * 3, py);
          ctx.lineTo(px + s.r * 3, py);
          ctx.moveTo(px, py - s.r * 3);
          ctx.lineTo(px, py + s.r * 3);
          ctx.stroke();
          ctx.restore();
        }
      });

      // ── Neural nodes & connections ─────────────────────────
      nodes.forEach(n => {
        n.x += n.vx + (W > 0 ? (mouse.current.x / W - n.x) * 0.00008 : 0);
        n.y += n.vy + (H > 0 ? (mouse.current.y / H - n.y) * 0.00008 : 0);
        n.phase += 0.012;
        if (n.x < 0 || n.x > 1) n.vx *= -1;
        if (n.y < 0 || n.y > 1) n.vy *= -1;
      });

      // Connections
      const CONNECT_DIST = 0.18;
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx   = nodes[i].x - nodes[j].x;
          const dy   = nodes[i].y - nodes[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < CONNECT_DIST) {
            const alpha = (1 - dist / CONNECT_DIST) * 0.18;
            ctx.beginPath();
            ctx.moveTo(nodes[i].x * W, nodes[i].y * H);
            ctx.lineTo(nodes[j].x * W, nodes[j].y * H);
            ctx.strokeStyle = `rgba(0,212,255,${alpha})`;
            ctx.lineWidth   = 0.7;
            ctx.stroke();
          }
        }
      }

      // Node dots with glow pulse
      nodes.forEach(n => {
        const pulse  = 0.5 + Math.sin(n.phase) * 0.5;
        const nx     = n.x * W;
        const ny     = n.y * H;
        const radius = Math.max(n.r * 8, 0.1); // never zero

        const glow = ctx.createRadialGradient(nx, ny, 0, nx, ny, radius);
        glow.addColorStop(0,   `rgba(0,212,255,${0.6 * pulse})`);
        glow.addColorStop(0.4, `rgba(0,150,255,${0.15 * pulse})`);
        glow.addColorStop(1,   'rgba(0,0,0,0)');
        ctx.beginPath();
        ctx.arc(nx, ny, radius, 0, Math.PI * 2);
        ctx.fillStyle = glow;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(nx, ny, Math.max(n.r, 0.1), 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0,212,255,${0.7 + 0.3 * pulse})`;
        ctx.fill();
      });

      // ── Vignette ──────────────────────────────────────────
      const vigR1 = Math.max(H * 0.2, 0.1);
      const vigR2 = Math.max(H * 0.85, 0.1);
      const vig = ctx.createRadialGradient(W / 2, H / 2, vigR1, W / 2, H / 2, vigR2);
      vig.addColorStop(0, 'rgba(0,0,0,0)');
      vig.addColorStop(1, 'rgba(0,0,0,0.55)');
      ctx.fillStyle = vig;
      ctx.fillRect(0, 0, W, H);

      raf = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener('mousemove', onMouse);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full"
      style={{ display: 'block' }}
      aria-hidden="true"
    />
  );
}
