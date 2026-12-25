"use client"
import React, { useEffect, useRef } from 'react'
export function NeonRippleBacklight() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId = 0;
    let width = 0;
    let height = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const pointer = {
      x: -9999,
      y: -9999,
      smoothX: -9999,
      smoothY: -9999,
      speed: 0,
      ripplePhase: 0,
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const nx = e.clientX - rect.left;
      const ny = e.clientY - rect.top;
      const dx = nx - pointer.x;
      const dy = ny - pointer.y;
      pointer.speed = Math.min(1, Math.hypot(dx, dy) / 35);
      pointer.x = nx;
      pointer.y = ny;
      pointer.ripplePhase += 0.35 + pointer.speed * 0.6;
    };

    const onPointerLeave = () => {
      pointer.x = -9999;
      pointer.y = -9999;
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    canvas.addEventListener("pointerleave", onPointerLeave);

    let t = 0;

    const render = () => {
      t += 0.016;
      ctx.clearRect(0, 0, width, height);

      // Smoothly follow cursor
      pointer.smoothX += (pointer.x - pointer.smoothX) * 0.12;
      pointer.smoothY += (pointer.y - pointer.smoothY) * 0.12;
      pointer.speed *= 0.92;

      const baseArcY = height * 0.56;
      const arcDepth = Math.min(width * 0.14, 150);

      // Build wave points across width
      const step = 6;
      const points: { x: number; y: number; energy: number }[] = [];

      for (let x = 0; x <= width + step; x += step) {
        const nx = (x / width) * 2 - 1; // -1 to 1
        // Gentle upward arch in the center
        const arch = (1 - nx * nx) * arcDepth;
        // Ambient wave motion
        const ambient =
          Math.sin(x * 0.008 + t * 1.6) * 8 +
          Math.cos(x * 0.017 - t * 1.1) * 4;

        // Distance from smoothed cursor
        const distToCursor = Math.hypot(x - pointer.smoothX, baseArcY - arch - pointer.smoothY);
        const influenceRadius = 240;
        const proximity = Math.max(0, 1 - distToCursor / influenceRadius);
        const smoothProx = proximity * proximity * (3 - 2 * proximity);

        // Ripple wave radiating from cursor proximity
        const ripple =
          Math.sin(distToCursor * 0.055 - t * 7 - pointer.ripplePhase * 0.25) *
          smoothProx *
          (14 + pointer.speed * 18);

        // Slight pull toward cursor Y
        const pull = (pointer.smoothY - (baseArcY - arch)) * smoothProx * 0.22;

        const y = baseArcY - arch + ambient + ripple + pull;
        points.push({ x, y, energy: smoothProx });
      }

      ctx.save();
      ctx.globalCompositeOperation = "lighter";

      const drawCurve = (lineWidth: number, strokeStyle: string | CanvasGradient, blur: number) => {
        ctx.beginPath();
        points.forEach((p, i) => {
          if (i === 0) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
        });
        ctx.lineWidth = lineWidth;
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        ctx.strokeStyle = strokeStyle;
        ctx.shadowColor = typeof strokeStyle === "string" ? strokeStyle : "#e85cff";
        ctx.shadowBlur = blur;
        ctx.stroke();
      };

      const grad = ctx.createLinearGradient(0, 0, width, 0);
      grad.addColorStop(0, "rgba(255, 154, 118, 0.15)");
      grad.addColorStop(0.25, "rgba(255, 94, 180, 0.85)");
      grad.addColorStop(0.5, "rgba(255, 190, 140, 0.95)");
      grad.addColorStop(0.75, "rgba(196, 85, 255, 0.85)");
      grad.addColorStop(1, "rgba(255, 154, 118, 0.15)");

      // Outer neon bloom
      drawCurve(26, "rgba(217, 70, 239, 0.22)", 42);
      // Mid neon glow
      drawCurve(10, grad, 20);
      // Bright hot core
      drawCurve(3, "rgba(255, 240, 248, 0.9)", 8);

      ctx.restore();
      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerleave", onPointerLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 h-full w-full bg-[#070709]"
    />
  );
}
const notfound = () => {
  return (
    <div className='h-screen w-screen flex justify-center items-center'>
      <NeonRippleBacklight />
    </div>
  )
}

export default notfound

