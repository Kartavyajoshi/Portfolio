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
    let nextMeteorAt = performance.now() + 3400;

    // Offscreen cached Andromeda-style Spiral Galaxy + Cosmic Nebula canvas
    const nebulaCanvas = document.createElement("canvas");
    const nctx = nebulaCanvas.getContext("2d");

    const starPalette = [
      "248, 250, 252",
      "226, 232, 240",
      "186, 230, 253",
      "216, 180, 254",
      "253, 230, 138",
    ];

    const renderNebulaCache = () => {
      if (!nctx) return;
      nebulaCanvas.width = Math.max(1, Math.floor(width));
      nebulaCanvas.height = Math.max(1, Math.floor(height));
      nctx.clearRect(0, 0, width, height);

      // Deep cosmic void base
      const base = nctx.createLinearGradient(0, 0, width, height);
      base.addColorStop(0, "#020309");
      base.addColorStop(0.55, "#030612");
      base.addColorStop(1, "#020308");
      nctx.fillStyle = base;
      nctx.fillRect(0, 0, width, height);

      // Anchor Spiral Galaxy asymmetrically to the right/upper quadrant so left typography reads effortlessly
      const gx = width * 0.72;
      const gy = height * 0.36;
      const maxDim = Math.max(width, height);

      nctx.save();
      nctx.translate(gx, gy);
      nctx.rotate(-0.46);
      nctx.scale(1.45, 0.62); // Inclined elliptical galactic plane

      // Broad ambient violet-indigo outer disc
      const outerHalo = nctx.createRadialGradient(0, 0, 10, 0, 0, maxDim * 0.56);
      outerHalo.addColorStop(0, "rgba(139, 92, 246, 0.22)");
      outerHalo.addColorStop(0.28, "rgba(56, 189, 248, 0.16)");
      outerHalo.addColorStop(0.6, "rgba(30, 58, 138, 0.08)");
      outerHalo.addColorStop(1, "rgba(2, 3, 9, 0)");
      nctx.fillStyle = outerHalo;
      nctx.beginPath();
      nctx.arc(0, 0, maxDim * 0.56, 0, Math.PI * 2);
      nctx.fill();

      // Two sweeping logarithmic spiral arms made of soft overlapping radial nebula wisps
      for (let arm = 0; arm < 2; arm++) {
        const armOffset = arm * Math.PI;
        for (let step = 0; step < 34; step++) {
          const t = step / 34;
          const r = 18 + t * maxDim * 0.44;
          const theta = armOffset + t * Math.PI * 1.95;
          const cx = Math.cos(theta) * r;
          const cy = Math.sin(theta) * r;
          const puffR = 38 + t * 95;

          const grad = nctx.createRadialGradient(cx, cy, 0, cx, cy, puffR);
          const alpha = (1 - t * 0.68) * 0.11;
          if (t < 0.25) {
            grad.addColorStop(0, `rgba(253, 224, 71, ${(alpha * 1.1).toFixed(3)})`);
          } else if (step % 2 === 0) {
            grad.addColorStop(0, `rgba(56, 189, 248, ${alpha.toFixed(3)})`);
          } else {
            grad.addColorStop(0, `rgba(167, 139, 250, ${alpha.toFixed(3)})`);
          }
          grad.addColorStop(1, "rgba(2, 3, 9, 0)");
          nctx.fillStyle = grad;
          nctx.beginPath();
          nctx.arc(cx, cy, puffR, 0, Math.PI * 2);
          nctx.fill();
        }
      }

      // Luminous golden galactic bulge core
      const bulge = nctx.createRadialGradient(0, 0, 0, 0, 0, maxDim * 0.19);
      bulge.addColorStop(0, "rgba(254, 249, 195, 0.34)");
      bulge.addColorStop(0.24, "rgba(251, 191, 36, 0.20)");
      bulge.addColorStop(0.55, "rgba(192, 132, 252, 0.08)");
      bulge.addColorStop(1, "rgba(2, 3, 9, 0)");
      nctx.fillStyle = bulge;
      nctx.beginPath();
      nctx.arc(0, 0, maxDim * 0.19, 0, Math.PI * 2);
      nctx.fill();

      // Fine spiral stardust knots along the spiral arms
      for (let i = 0; i < 620; i++) {
        const arm = i % 2;
        const t = Math.pow(Math.random(), 0.78);
        const r = 10 + t * maxDim * 0.48;
        const jitterTheta = (Math.random() - 0.5) * (0.55 + t * 0.45);
        const theta = arm * Math.PI + t * Math.PI * 2.0 + jitterTheta;
        const sx = Math.cos(theta) * r;
        const sy = Math.sin(theta) * r;
        const a = (1 - t * 0.72) * (0.12 + Math.random() * 0.45);
        const radius = Math.random() < 0.14 ? 1.25 : 0.65;
        const col =
          t < 0.22
            ? "254, 240, 138"
            : Math.random() > 0.45
              ? "186, 230, 253"
              : "221, 214, 254";
        nctx.fillStyle = `rgba(${col}, ${a.toFixed(3)})`;
        nctx.beginPath();
        nctx.arc(sx, sy, radius, 0, Math.PI * 2);
        nctx.fill();
      }

      nctx.restore();

      // Counterbalancing distant deep indigo pocket bottom-left
      const swGlow = nctx.createRadialGradient(
        width * 0.12,
        height * 0.88,
        0,
        width * 0.12,
        height * 0.88,
        maxDim * 0.42
      );
      swGlow.addColorStop(0, "rgba(56, 189, 248, 0.08)");
      swGlow.addColorStop(0.5, "rgba(99, 102, 241, 0.04)");
      swGlow.addColorStop(1, "rgba(2, 3, 9, 0)");
      nctx.fillStyle = swGlow;
      nctx.fillRect(0, 0, width, height);
    };

    const buildStars = () => {
      stars.length = 0;
      const count = Math.min(240, Math.max(110, Math.floor((width * height) / 7600)));
      for (let i = 0; i < count; i++) {
        const z = 0.25 + Math.random() * 0.75;
        const isBrightAnchor = i < 14;
        stars.push({
          x: Math.random() * width,
          y: Math.random() * height,
          z,
          size: isBrightAnchor ? 1.8 : z > 0.75 ? 1.2 : 0.7,
          alpha: isBrightAnchor ? 0.9 : 0.28 + z * 0.55,
          phase: Math.random() * Math.PI * 2,
          twinkleSpeed: 0.0008 + Math.random() * 0.0014,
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
      mouse.tx = (e.clientX / width - 0.5) * 22;
      mouse.ty = (e.clientY / height - 0.5) * 15;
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

      // Draw cached spiral galaxy backdrop with subtle parallax shift
      ctx.drawImage(
        nebulaCanvas,
        -mouse.cx * 0.24,
        -mouse.cy * 0.24 - scrollCurrent * 0.012,
        width + 12,
        height + 60
      );

      // Foreground twinkling stars + gentle slow cosmic drift + 4-point flares
      const drift = prefersReduced ? 0 : now * 0.0035;
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        const sx = ((s.x - mouse.cx * s.z - drift * s.z) % width + width) % width;
        const sy =
          ((s.y - mouse.cy * s.z - scrollCurrent * s.z * 0.065) % height + height) % height;
        const twinkle = prefersReduced
          ? 1
          : 0.65 + 0.35 * Math.sin(now * s.twinkleSpeed + s.phase);
        const alpha = s.alpha * twinkle;

        ctx.fillStyle = `rgba(${s.color}, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(sx, sy, s.size, 0, Math.PI * 2);
        ctx.fill();

        if (s.hasFlare) {
          const flareLen = 7.5 + twinkle * 3.5;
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

      // Subtle shooting star
      if (!prefersReduced) {
        if (!meteor && now > nextMeteorAt) {
          meteor = {
            x: width * (0.18 + Math.random() * 0.55),
            y: height * (0.06 + Math.random() * 0.22),
            vx: 11 + Math.random() * 4,
            vy: 4.5 + Math.random() * 2,
            length: 110 + Math.random() * 45,
            life: 0,
            maxLife: 40,
          };
          nextMeteorAt = now + 5500 + Math.random() * 5000;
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
          grad.addColorStop(0, `rgba(255, 255, 255, ${(0.9 * fade).toFixed(3)})`);
          grad.addColorStop(1, "rgba(186, 230, 253, 0)");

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
