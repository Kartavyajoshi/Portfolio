"use client";

import React, { useEffect, useRef } from "react";

interface Star3D {
  x: number; // normalized spread around origin (-1.5 .. 1.5)
  y: number;
  z: number; // depth (0.05 .. 1.0)
  pz: number;
  size: number;
  tint: string;
}

export function SpaceBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const pointer = {
      x: width * 0.5,
      y: height * 0.4,
      targetOffsetX: 0,
      targetOffsetY: 0,
      offsetX: 0,
      offsetY: 0,
      active: false,
    };

    let lastScrollY = window.scrollY || 0;
    let scrollBoost = 0;

    const starTints = [
      "248, 250, 252",
      "226, 232, 240",
      "186, 230, 253",
      "203, 213, 225",
    ];

    const stars: Star3D[] = [];

    const createStar = (randomZ: boolean): Star3D => {
      const z = randomZ ? 0.10 + Math.random() * 0.90 : 0.94 + Math.random() * 0.06;
      return {
        x: (Math.random() - 0.5) * 1.8,
        y: (Math.random() - 0.5) * 1.25,
        z,
        pz: z,
        size: 0.75 + Math.random() * 1.2,
        tint: starTints[Math.floor(Math.random() * starTints.length)],
      };
    };

    const initStars = () => {
      stars.length = 0;
      const count = Math.min(420, Math.max(180, Math.floor((width * height) / 3600)));
      for (let i = 0; i < count; i++) {
        stars.push(createStar(true));
      }
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initStars();
    };

    resize();

    const onMouseMove = (e: MouseEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
      if (!prefersReduced) {
        pointer.targetOffsetX = (e.clientX / width - 0.5) * 110;
        pointer.targetOffsetY = (e.clientY / height - 0.5) * 80;
      }
    };

    const onMouseLeave = () => {
      pointer.active = false;
      pointer.targetOffsetX = 0;
      pointer.targetOffsetY = 0;
    };

    const onScroll = () => {
      if (prefersReduced) return;
      const currentY = window.scrollY || 0;
      const delta = Math.abs(currentY - lastScrollY);
      lastScrollY = currentY;
      scrollBoost = Math.min(0.012, scrollBoost + delta * 0.000045);
    };

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("mouseleave", onMouseLeave);
    window.addEventListener("scroll", onScroll, { passive: true });

    let rafId = 0;
    const render = () => {
      // Deep-cosmos radial backdrop (#0c1733 top-center glow -> #050a18 -> #020308 edges)
      const bg = ctx.createRadialGradient(
        width * 0.5 + pointer.offsetX * 0.4,
        height * 0.22 + pointer.offsetY * 0.3,
        0,
        width * 0.5,
        height * 0.48,
        Math.max(width, height) * 0.85
      );
      bg.addColorStop(0, "#0c1733");
      bg.addColorStop(0.48, "#050a18");
      bg.addColorStop(1, "#020308");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, width, height);

      if (!prefersReduced) {
        pointer.offsetX += (pointer.targetOffsetX - pointer.offsetX) * 0.045;
        pointer.offsetY += (pointer.targetOffsetY - pointer.offsetY) * 0.045;
        scrollBoost *= 0.92;
      }

      const cx = width * 0.5 - pointer.offsetX;
      const cy = height * 0.45 - pointer.offsetY;
      const focal = Math.max(width, height) * 0.62;
      const baseSpeed = prefersReduced ? 0 : 0.00075 + scrollBoost;

      const foregroundStars: Array<{
        sx: number;
        sy: number;
        radius: number;
        alpha: number;
        tint: string;
      }> = [];

      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        s.pz = s.z;
        s.z -= baseSpeed;

        if (s.z <= 0.06) {
          const fresh = createStar(false);
          s.x = fresh.x;
          s.y = fresh.y;
          s.z = fresh.z;
          s.pz = fresh.z;
        }

        const sx = cx + (s.x / s.z) * focal;
        const sy = cy + (s.y / s.z) * focal;

        if (sx < -40 || sx > width + 40 || sy < -40 || sy > height + 40) {
          continue;
        }

        const depthRatio = 1 - s.z;
        const radius = Math.max(0.45, s.size * (0.45 + depthRatio * 1.25));
        const alpha = Math.min(0.94, 0.16 + depthRatio * 0.78);

        // Crisp subtle warp trail only while actively scrolling
        if (scrollBoost > 0.0012 && !prefersReduced) {
          const px = cx + (s.x / s.pz) * focal;
          const py = cy + (s.y / s.pz) * focal;
          ctx.strokeStyle = `rgba(${s.tint}, ${(alpha * 0.45).toFixed(3)})`;
          ctx.lineWidth = radius * 0.85;
          ctx.beginPath();
          ctx.moveTo(px, py);
          ctx.lineTo(sx, sy);
          ctx.stroke();
        }

        ctx.fillStyle = `rgba(${s.tint}, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(sx, sy, radius, 0, Math.PI * 2);
        ctx.fill();

        if (depthRatio > 0.30) {
          foregroundStars.push({ sx, sy, radius, alpha, tint: s.tint });
        }
      }

      // Subtle 3px-5px radial light halos on the top ~18 largest foreground anchor stars
      if (foregroundStars.length > 0) {
        const anchorStars = [...foregroundStars]
          .sort((a, b) => b.radius - a.radius)
          .slice(0, 18);

        for (let i = 0; i < anchorStars.length; i++) {
          const star = anchorStars[i];
          const haloRadius = Math.min(6.8, Math.max(3.6, star.radius * 2.6));
          const halo = ctx.createRadialGradient(
            star.sx,
            star.sy,
            0,
            star.sx,
            star.sy,
            haloRadius
          );
          halo.addColorStop(0, `rgba(${star.tint}, ${(star.alpha * 0.46).toFixed(3)})`);
          halo.addColorStop(0.45, `rgba(186, 230, 253, ${(star.alpha * 0.16).toFixed(3)})`);
          halo.addColorStop(1, `rgba(${star.tint}, 0)`);
          ctx.fillStyle = halo;
          ctx.beginPath();
          ctx.arc(star.sx, star.sy, haloRadius, 0, Math.PI * 2);
          ctx.fill();

          // Crisp gleaming core
          ctx.fillStyle = `rgba(248, 250, 252, ${Math.min(0.98, star.alpha + 0.08).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(star.sx, star.sy, Math.max(0.9, star.radius * 0.72), 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Ambient constellation mesh (idle ~0.07 sky-slate, brightening to ~0.28 sky-blue near cursor)
      if (foregroundStars.length > 1) {
        for (let i = 0; i < foregroundStars.length; i++) {
          const a = foregroundStars[i];

          if (pointer.active) {
            const pDist = Math.hypot(a.sx - pointer.x, a.sy - pointer.y);
            if (pDist < 180) {
              const pFactor = Math.pow(1 - pDist / 180, 1.35);
              const pAlpha = pFactor * 0.18;
              if (pAlpha > 0.015) {
                ctx.lineWidth = 0.6;
                ctx.strokeStyle = `rgba(125, 211, 252, ${pAlpha.toFixed(3)})`;
                ctx.beginPath();
                ctx.moveTo(a.sx, a.sy);
                ctx.lineTo(pointer.x, pointer.y);
                ctx.stroke();
              }
            }
          }

          for (let j = i + 1; j < foregroundStars.length; j++) {
            const b = foregroundStars[j];
            const pairDist = Math.hypot(a.sx - b.sx, a.sy - b.sy);
            if (pairDist < 130) {
              const edgeFade = Math.min(1, (130 - pairDist) / 36);
              let cursorFactor = 0;

              if (pointer.active) {
                const mx = (a.sx + b.sx) * 0.5;
                const my = (a.sy + b.sy) * 0.5;
                const cursorDist = Math.hypot(mx - pointer.x, my - pointer.y);
                if (cursorDist < 180) {
                  cursorFactor = Math.pow(1 - cursorDist / 180, 1.25);
                }
              }

              const r = Math.round(148 + (125 - 148) * cursorFactor);
              const g = Math.round(163 + (211 - 163) * cursorFactor);
              const bCol = Math.round(184 + (252 - 184) * cursorFactor);
              const lineAlpha = (0.07 + (0.28 - 0.07) * cursorFactor) * edgeFade;

              if (lineAlpha > 0.01) {
                ctx.lineWidth = 0.65 + cursorFactor * 0.35;
                ctx.strokeStyle = `rgba(${r}, ${g}, ${bCol}, ${lineAlpha.toFixed(3)})`;
                ctx.beginPath();
                ctx.moveTo(a.sx, a.sy);
                ctx.lineTo(b.sx, b.sy);
                ctx.stroke();
              }
            }
          }
        }
      }

      if (!prefersReduced) {
        rafId = requestAnimationFrame(render);
      }
    };

    if (prefersReduced) {
      render();
    } else {
      rafId = requestAnimationFrame(render);
    }

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseleave", onMouseLeave);
      window.removeEventListener("scroll", onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none"
    />
  );
}
