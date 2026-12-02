"use client";

import React, { useEffect, useRef } from "react";

interface DeepStar {
  x: number;
  y: number;
  z: number;
  size: number;
  alpha: number;
  phase: number;
  twinkleSpeed: number;
  color: string;
  hasFlare: boolean;
}

interface ShootingStar {
  x: number;
  y: number;
  vx: number;
  vy: number;
  length: number;
  life: number;
  maxLife: number;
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

    const mouse = { tx: 0, ty: 0, cx: 0, cy: 0 };
    let scrollTarget = window.scrollY || 0;
    let scrollCurrent = scrollTarget;
    const stars: DeepStar[] = [];
    let meteor: ShootingStar | null = null;
    let nextMeteorAt = performance.now() + 3600;

    // Offscreen pre-rendered volumetric Milky Way / Spiral Galaxy backdrop
    const nebulaCanvas = document.createElement("canvas");
    const nctx = nebulaCanvas.getContext("2d");

    const starPalette = [
      "248, 250, 252",
      "226, 232, 240",
      "186, 230, 253",
      "199, 210, 254",
      "253, 230, 138",
    ];

    const renderNebulaCache = () => {
      if (!nctx) return;
      nebulaCanvas.width = Math.max(1, Math.floor(width));
      nebulaCanvas.height = Math.max(1, Math.floor(height));
      nctx.clearRect(0, 0, width, height);

      // Deep space gradient base
      const base = nctx.createLinearGradient(0, 0, 0, height);
      base.addColorStop(0, "#020510");
      base.addColorStop(0.55, "#040817");
      base.addColorStop(1, "#02040c");
      nctx.fillStyle = base;
      nctx.fillRect(0, 0, width, height);

      // Volumetric tilted Milky Way cosmic band running diagonally
      nctx.save();
      nctx.translate(width * 0.56, height * 0.34);
      nctx.rotate(-0.42);

      // Outer sapphire/indigo galactic halo
      nctx.save();
      nctx.scale(1.9, 0.58);
      const halo = nctx.createRadialGradient(0, 0, 20, 0, 0, Math.max(width, height) * 0.45);
      halo.addColorStop(0, "rgba(56, 189, 248, 0.16)");
      halo.addColorStop(0.35, "rgba(79, 70, 229, 0.11)");
      halo.addColorStop(0.7, "rgba(30, 58, 138, 0.06)");
      halo.addColorStop(1, "rgba(2, 5, 16, 0)");
      nctx.fillStyle = halo;
      nctx.beginPath();
      nctx.arc(0, 0, Math.max(width, height) * 0.45, 0, Math.PI * 2);
      nctx.fill();
      nctx.restore();

      // Warm golden galactic bulge
      nctx.save();
      nctx.scale(1.4, 0.45);
      const core = nctx.createRadialGradient(0, 0, 0, 0, 0, Math.max(width, height) * 0.24);
      core.addColorStop(0, "rgba(254, 243, 199, 0.22)");
      core.addColorStop(0.3, "rgba(251, 191, 36, 0.13)");
      core.addColorStop(0.65, "rgba(217, 119, 6, 0.05)");
      core.addColorStop(1, "rgba(2, 5, 16, 0)");
      nctx.fillStyle = core;
      nctx.beginPath();
      nctx.arc(0, 0, Math.max(width, height) * 0.24, 0, Math.PI * 2);
      nctx.fill();
      nctx.restore();

      // Soft cosmic cloud puffs along galactic arm (smooth Gaussian-like radial clouds, not hard specks)
      for (let i = 0; i < 42; i++) {
        const t = (i / 42) * 2 - 1; // -1 .. 1 along band
        const cx = t * width * 0.52 + (Math.sin(i * 3.7) * 65);
        const cy = Math.sin(t * 2.2) * 42 + Math.cos(i * 5.1) * 48;
        const r = 70 + (i % 5) * 32;
        const cloud = nctx.createRadialGradient(cx, cy, 0, cx, cy, r);
        const isWarm = Math.abs(t) < 0.28;
        cloud.addColorStop(
          0,
          isWarm ? "rgba(251, 191, 36, 0.045)" : i % 2 === 0 ? "rgba(56, 189, 248, 0.05)" : "rgba(129, 140, 248, 0.045)"
        );
        cloud.addColorStop(1, "rgba(2, 5, 16, 0)");
        nctx.fillStyle = cloud;
        nctx.beginPath();
        nctx.arc(cx, cy, r, 0, Math.PI * 2);
        nctx.fill();
      }

      // Fine dusty star clusters concentrated along the spiral band
      for (let i = 0; i < 480; i++) {
        const spreadX = (Math.random() + Math.random() - 1) * width * 0.65;
        const spreadY = (Math.random() + Math.random() - 1) * height * 0.22;
        const distNorm = Math.min(1, Math.hypot(spreadX / (width * 0.5), spreadY / (height * 0.25)));
        const a = (1 - distNorm * 0.7) * (0.08 + Math.random() * 0.28);
        const radius = Math.random() < 0.15 ? 1.15 : 0.6;
        const col = distNorm < 0.3 ? "253, 230, 138" : Math.random() > 0.45 ? "186, 230, 253" : "248, 250, 252";
        nctx.fillStyle = `rgba(${col}, ${a.toFixed(3)})`;
        nctx.beginPath();
        nctx.arc(spreadX, spreadY, radius, 0, Math.PI * 2);
        nctx.fill();
      }

      nctx.restore();

      // Secondary deep indigo nebula pocket bottom-left
      const cornerGlow = nctx.createRadialGradient(width * 0.14, height * 0.85, 0, width * 0.14, height * 0.85, Math.max(width, height) * 0.4);
      cornerGlow.addColorStop(0, "rgba(37, 99, 235, 0.09)");
      cornerGlow.addColorStop(1, "rgba(2, 5, 16, 0)");
      nctx.fillStyle = cornerGlow;
      nctx.fillRect(0, 0, width, height);
    };

    const buildStars = () => {
      stars.length = 0;
      const count = Math.min(220, Math.max(100, Math.floor((width * height) / 8500)));
      for (let i = 0; i < count; i++) {
        const z = 0.25 + Math.random() * 0.75;
        const isBrightAnchor = i < 12;
        stars.push({
          x: Math.random() * width,
          y: Math.random() * height,
          z,
          size: isBrightAnchor ? 1.75 : z > 0.75 ? 1.15 : 0.7,
          alpha: isBrightAnchor ? 0.85 : 0.25 + z * 0.5,
          phase: Math.random() * Math.PI * 2,
          twinkleSpeed: 0.0007 + Math.random() * 0.0014,
          color: starPalette[Math.floor(Math.random() * starPalette.length)],
          hasFlare: isBrightAnchor,
        });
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
      renderNebulaCache();
      buildStars();
    };

    resize();

    const onMouseMove = (e: MouseEvent) => {
      if (prefersReduced) return;
      mouse.tx = (e.clientX / width - 0.5) * 20;
      mouse.ty = (e.clientY / height - 0.5) * 14;
    };

    const onScroll = () => {
      if (prefersReduced) return;
      scrollTarget = window.scrollY || 0;
    };

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });

    let rafId = 0;
    const render = (now: number) => {
      ctx.clearRect(0, 0, width, height);

      if (!prefersReduced) {
        mouse.cx += (mouse.tx - mouse.cx) * 0.035;
        mouse.cy += (mouse.ty - mouse.cy) * 0.035;
        scrollCurrent += (scrollTarget - scrollCurrent) * 0.06;
      }

      // Draw cached volumetric Galaxy backdrop with subtle depth shift
      ctx.drawImage(
        nebulaCanvas,
        -mouse.cx * 0.25,
        -mouse.cy * 0.25 - (scrollCurrent * 0.012),
        width + 10,
        height + 60
      );

      // Foreground twinkling stars + crisp astronomical 4-point flares + scroll parallax
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        const sx = ((s.x - mouse.cx * s.z) % width + width) % width;
        const sy = ((s.y - mouse.cy * s.z - scrollCurrent * s.z * 0.065) % height + height) % height;
        const twinkle = prefersReduced
          ? 1
          : 0.68 + 0.32 * Math.sin(now * s.twinkleSpeed + s.phase);
        const alpha = s.alpha * twinkle;

        ctx.fillStyle = `rgba(${s.color}, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(sx, sy, s.size, 0, Math.PI * 2);
        ctx.fill();

        if (s.hasFlare) {
          const flareLen = 7 + twinkle * 3;
          ctx.strokeStyle = `rgba(${s.color}, ${(alpha * 0.45).toFixed(3)})`;
          ctx.lineWidth = 0.75;
          ctx.beginPath();
          ctx.moveTo(sx - flareLen, sy);
          ctx.lineTo(sx + flareLen, sy);
          ctx.moveTo(sx, sy - flareLen);
          ctx.lineTo(sx, sy + flareLen);
          ctx.stroke();
        }
      }

      // Subtle occasional shooting star
      if (!prefersReduced) {
        if (!meteor && now > nextMeteorAt) {
          meteor = {
            x: width * (0.15 + Math.random() * 0.55),
            y: height * (0.06 + Math.random() * 0.22),
            vx: 10 + Math.random() * 4,
            vy: 4.2 + Math.random() * 2,
            length: 100 + Math.random() * 45,
            life: 0,
            maxLife: 42,
          };
          nextMeteorAt = now + 6000 + Math.random() * 5000;
        }

        if (meteor) {
          meteor.x += meteor.vx;
          meteor.y += meteor.vy;
          meteor.life += 1;

          const p = meteor.life / meteor.maxLife;
          const fade = p < 0.2 ? p / 0.2 : Math.max(0, 1 - (p - 0.2) / 0.8);
          const mag = Math.hypot(meteor.vx, meteor.vy);
          const tx = meteor.x - (meteor.vx / mag) * meteor.length;
          const ty = meteor.y - (meteor.vy / mag) * meteor.length;

          const grad = ctx.createLinearGradient(meteor.x, meteor.y, tx, ty);
          grad.addColorStop(0, `rgba(248, 250, 252, ${(0.85 * fade).toFixed(3)})`);
          grad.addColorStop(1, "rgba(56, 189, 248, 0)");

          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(meteor.x, meteor.y);
          ctx.lineTo(tx, ty);
          ctx.stroke();

          if (meteor.life >= meteor.maxLife) meteor = null;
        }
      }

      if (!prefersReduced) {
        rafId = requestAnimationFrame(render);
      }
    };

    if (prefersReduced) {
      render(0);
    } else {
      rafId = requestAnimationFrame(render);
    }

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);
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
