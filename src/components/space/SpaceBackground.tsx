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
      const z = randomZ ? 0.08 + Math.random() * 0.92 : 0.95 + Math.random() * 0.05;
      return {
        x: (Math.random() - 0.5) * 2.4,
        y: (Math.random() - 0.5) * 2.4,
        z,
        pz: z,
        size: 0.7 + Math.random() * 1.15,
        tint: starTints[Math.floor(Math.random() * starTints.length)],
      };
    };

    const initStars = () => {
      stars.length = 0;
      const count = Math.min(260, Math.max(120, Math.floor((width * height) / 7200)));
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
      // Pure obsidian cosmic backdrop with subtle radial horizon depth
      const bg = ctx.createRadialGradient(
        width * 0.5 + pointer.offsetX * 0.4,
        height * 0.35 + pointer.offsetY * 0.4,
        0,
        width * 0.5,
        height * 0.5,
        Math.max(width, height) * 0.8
      );
      bg.addColorStop(0, "#080d1a");
      bg.addColorStop(0.5, "#040710");
      bg.addColorStop(1, "#020307");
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

      const projectedNearPointer: Array<{ sx: number; sy: number; dist: number }> = [];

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
        const alpha = Math.min(0.92, 0.14 + depthRatio * 0.78);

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

        if (pointer.active && depthRatio > 0.25) {
          const dist = Math.hypot(sx - pointer.x, sy - pointer.y);
          if (dist < 175) {
            projectedNearPointer.push({ sx, sy, dist });
          }
        }
      }

      // Precision astronomical constellation lines near pointer
      if (pointer.active && projectedNearPointer.length > 1) {
        ctx.lineWidth = 0.65;
        for (let i = 0; i < projectedNearPointer.length; i++) {
          const a = projectedNearPointer[i];
          const pAlpha = (1 - a.dist / 175) * 0.16;
          if (pAlpha > 0.02) {
            ctx.strokeStyle = `rgba(125, 211, 252, ${pAlpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(a.sx, a.sy);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.stroke();
          }

          for (let j = i + 1; j < projectedNearPointer.length; j++) {
            const b = projectedNearPointer[j];
            const pairDist = Math.hypot(a.sx - b.sx, a.sy - b.sy);
            if (pairDist < 105) {
              const pairAlpha = (1 - pairDist / 105) * 0.18;
              ctx.strokeStyle = `rgba(148, 163, 184, ${pairAlpha.toFixed(3)})`;
              ctx.beginPath();
              ctx.moveTo(a.sx, a.sy);
              ctx.lineTo(b.sx, b.sy);
              ctx.stroke();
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
