import React, { useEffect, useRef } from "react";

/*
 * A guilloche: the woven line pattern printed on visas, banknotes and ID cards.
 * Every band is one wave drawn several times with a shifted phase.
 */

const STRANDS = 12;
const TAU = Math.PI * 2;
const reducedMotion = () =>
  window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
const easeOut = (x) => 1 - Math.pow(1 - x, 3);

const drawPattern = (ctx, size, pattern, colors, { amp, drawn, time, swell }) => {
  const half = size / 2;
  ctx.clearRect(0, 0, size, size);
  ctx.lineWidth = Math.max(0.7, size / 620);

  pattern.forEach(([radius, amplitude, waves, envelope], b) => {
    ctx.strokeStyle = colors[b % colors.length];
    const steps = Math.max(240, waves * 28);
    const spin = time * (b % 2 ? -0.05 : 0.05);

    for (let k = 0; k < STRANDS; k++) {
      const phase = (k / STRANDS) * TAU;
      // Strands start one after another while the pattern draws itself.
      const progress = Math.min(1, Math.max(0, drawn * 1.6 - (k / STRANDS) * 0.6));
      const last = Math.floor(steps * progress);
      if (last < 1) continue;

      ctx.beginPath();
      for (let i = 0; i <= last; i++) {
        const t = (i / steps) * TAU;
        const env = 0.62 + 0.38 * Math.cos(envelope * t + time * 0.35);
        const r =
          half * 0.985 *
          (radius + amplitude * amp * env * swell * Math.sin(waves * t + phase));
        const a = t + spin - Math.PI / 2;
        const x = half + r * Math.cos(a);
        const y = half + r * Math.sin(a);
        i ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
      }
      ctx.stroke();
    }
  });
};

/**
 * pattern:     bands to draw; changing it folds the old rosette and opens the new one
 * colors:      one stroke colour per band (module-level constant)
 * interactive: the weave opens and closes with the pointer
 */
const Rosette = ({ pattern, colors, interactive = false, className = "" }) => {
  const canvasRef = useRef(null);
  const target = useRef(pattern);

  useEffect(() => {
    target.current = pattern;
    canvasRef.current?.dispatchEvent(new Event("patternchange"));
  }, [pattern]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const still = reducedMotion();
    let current = target.current;
    let size = 0;
    let frame = 0;
    let visible = false;
    let previous = 0;
    let time = 0;
    let drawn = still ? 1 : 0;
    let open = 1; // 1 = fully open, 0 = folded into plain circles
    let swell = 1;
    let swellTarget = 1;

    const paint = () =>
      drawPattern(ctx, size, current, colors, {
        amp: easeOut(open),
        drawn: easeOut(drawn),
        time,
        swell,
      });

    const tick = (now) => {
      const dt = Math.min(0.05, (now - (previous || now)) / 1000);
      previous = now;
      time += dt;
      drawn = Math.min(1, drawn + dt / 2.4);
      if (current !== target.current) {
        open -= dt / 0.28;
        if (open <= 0) {
          open = 0;
          current = target.current;
        }
      } else {
        open = Math.min(1, open + dt / 0.8);
      }
      swell += (swellTarget - swell) * Math.min(1, dt * 4);
      paint();
      frame = requestAnimationFrame(tick);
    };

    const start = () => {
      if (still || frame || !visible) return;
      previous = 0;
      frame = requestAnimationFrame(tick);
    };
    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
    };

    const resize = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      size = canvas.clientWidth;
      canvas.width = canvas.height = Math.round(size * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      paint();
    };
    const onPattern = () => {
      if (!still) return;
      current = target.current;
      paint();
    };
    const onPointer = (e) => {
      const box = canvas.getBoundingClientRect();
      const distance = Math.hypot(
        e.clientX - box.left - box.width / 2,
        e.clientY - box.top - box.height / 2
      );
      swellTarget = 0.45 + Math.min(1, distance / box.width) * 0.65;
    };

    const sizes = new ResizeObserver(resize);
    const views = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      visible ? start() : stop();
    });
    sizes.observe(canvas);
    views.observe(canvas);
    canvas.addEventListener("patternchange", onPattern);
    if (interactive && !still) window.addEventListener("pointermove", onPointer);

    return () => {
      stop();
      sizes.disconnect();
      views.disconnect();
      canvas.removeEventListener("patternchange", onPattern);
      window.removeEventListener("pointermove", onPointer);
    };
  }, [colors, interactive]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`block w-full aspect-square ${className}`}
    />
  );
};

export default Rosette;
