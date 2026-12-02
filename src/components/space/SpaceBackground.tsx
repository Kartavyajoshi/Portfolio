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
}

interface GalaxyParticle {
  angle: number;
  radius: number;
  armOffset: number;
  spreadY: number;
  size: number;
  color: string;
  alpha: number;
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

    const stars: DeepStar[] = [];
    const galaxyParticles: GalaxyParticle[] = [];
    let meteor: ShootingStar | null = null;
    let nextMeteorAt = performance.now() + 3500;

    const starColors = [
      "248, 250, 252", // crisp star white
      "226, 232, 240",
      "186, 230, 253", // pale ice blue
      "253, 230, 138", // warm starlight gold
    ];

    const buildScene = () => {
      stars.length = 0;
      galaxyParticles.length = 0;

      const starCount = Math.min(260, Math.max(110, Math.floor((width * height) / 7200)));
      for (let i = 0; i < starCount; i++) {
        const z = 0.2 + Math.random() * 0.8;
        stars.push({
          x: Math.random() * width,
          y: Math.random() * height,
          z,
          size: z > 0.9 ? 1.65 : z > 0.6 ? 1.1 : 0.7,
          alpha: 0.25 + z * 0.6,
          phase: Math.random() * Math.PI * 2,
          twinkleSpeed: 0.0008 + Math.random() * 0.0018,
          color: starColors[Math.floor(Math.random() * starColors.length)],
        });
      }

      // Build 3-arm tilted spiral galaxy cluster
      const armCount = 3;
      const particleCount = 680;
      const maxR = Math.max(width, height) * 0.42;

      for (let i = 0; i < particleCount; i++) {
        const t = Math.pow(Math.random(), 1.35); // denser near galactic core
        const radius = 12 + t * maxR;
        const arm = i % armCount;
        const armBase = (arm / armCount) * Math.PI * 2;
        const spiralTwist = t * 4.2;
        const scatter = (Math.random() - 0.5) * (0.45 + t * 0.85);
        const angle = armBase + spiralTwist + scatter;

        // Core stars glow warm gold/cream; outer arms shift sky-blue -> indigo
        let color = "147, 197, 253";
        if (t < 0.22) {
          color = "253, 224, 130"; // warm golden galactic core
        } else if (t < 0.48) {
          color = Math.random() > 0.4 ? "186, 230, 253" : "199, 210, 254";
        } else {
          color = Math.random() > 0.5 ? "96, 165, 250" : "129, 140, 248";
        }

        galaxyParticles.push({
          angle,
          radius,
          armOffset: (Math.random() - 0.5) * 28 * t,
          spreadY: (Math.random() - 0.5) * 18,
          size: t < 0.2 ? 1.8 : 0.8 + Math.random() * 1.4,
          color,
          alpha: (1 - t * 0.72) * (0.28 + Math.random() * 0.45),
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
      buildScene();
    };

    resize();

    const onMouseMove = (e: MouseEvent) => {
      if (prefersReduced) return;
      mouse.tx = (e.clientX / width - 0.5) * 24;
      mouse.ty = (e.clientY / height - 0.5) * 18;
    };

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMouseMove, { passive: true });

    let rafId = 0;
    const render = (now: number) => {
      // Deep space sky background
      ctx.fillStyle = "#030612";
      ctx.fillRect(0, 0, width, height);

      if (!prefersReduced) {
        mouse.cx += (mouse.tx - mouse.cx) * 0.035;
        mouse.cy += (mouse.ty - mouse.cy) * 0.035;
      }

      const gx = width * 0.62 - mouse.cx * 0.6;
      const gy = height * 0.42 - mouse.cy * 0.6;

      // Soft galactic nebula cloud behind spiral arms
      const outerNebula = ctx.createRadialGradient(gx, gy, 10, gx, gy, Math.max(width, height) * 0.55);
      outerNebula.addColorStop(0, "rgba(251, 191, 36, 0.11)");
      outerNebula.addColorStop(0.22, "rgba(56, 189, 248, 0.09)");
      outerNebula.addColorStop(0.55, "rgba(79, 70, 229, 0.06)");
      outerNebula.addColorStop(1, "rgba(3, 6, 18, 0)");
      ctx.fillStyle = outerNebula;
      ctx.fillRect(0, 0, width, height);

      // Secondary deep indigo cosmic dust cloud bottom-left
      const dustNebula = ctx.createRadialGradient(
        width * 0.2,
        height * 0.78,
        0,
        width * 0.2,
        height * 0.78,
        Math.max(width, height) * 0.42
      );
      dustNebula.addColorStop(0, "rgba(37, 99, 235, 0.08)");
      dustNebula.addColorStop(1, "rgba(3, 6, 18, 0)");
      ctx.fillStyle = dustNebula;
      ctx.fillRect(0, 0, width, height);

      // Slow galactic rotation angle
      const spin = prefersReduced ? 0 : now * 0.000045;
      const tilt = -0.34; // tilted galactic plane
      const cosTilt = Math.cos(tilt);
      const sinTilt = Math.sin(tilt);

      for (let i = 0; i < galaxyParticles.length; i++) {
        const p = galaxyParticles[i];
        const a = p.angle + spin;
        const localX = Math.cos(a) * p.radius + p.armOffset;
        const localY = Math.sin(a) * p.radius * 0.44 + p.spreadY;

        const px = gx + (localX * cosTilt - localY * sinTilt);
        const py = gy + (localX * sinTilt + localY * cosTilt);

        if (px < -10 || px > width + 10 || py < -10 || py > height + 10) continue;

        ctx.fillStyle = `rgba(${p.color}, ${p.alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(px, py, p.size, 0, Math.PI * 2);
        ctx.fill();
      }

      // Bright galactic core bloom
      const core = ctx.createRadialGradient(gx, gy, 0, gx, gy, 95);
      core.addColorStop(0, "rgba(255, 247, 224, 0.35)");
      core.addColorStop(0.35, "rgba(251, 191, 36, 0.14)");
      core.addColorStop(1, "rgba(3, 6, 18, 0)");
      ctx.fillStyle = core;
      ctx.beginPath();
      ctx.arc(gx, gy, 95, 0, Math.PI * 2);
      ctx.fill();

      // Deep-field twinkling parallax stars
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        const sx = (s.x - mouse.cx * s.z + width) % width;
        const sy = (s.y - mouse.cy * s.z + height) % height;
        const twinkle = prefersReduced
          ? 1
          : 0.65 + 0.35 * Math.sin(now * s.twinkleSpeed + s.phase);
        const alpha = s.alpha * twinkle;

        ctx.fillStyle = `rgba(${s.color}, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(sx, sy, s.size, 0, Math.PI * 2);
        ctx.fill();
      }

      // Occasional subtle shooting star
      if (!prefersReduced) {
        if (!meteor && now > nextMeteorAt) {
          meteor = {
            x: width * (0.15 + Math.random() * 0.6),
            y: height * (0.05 + Math.random() * 0.25),
            vx: 9 + Math.random() * 4,
            vy: 4 + Math.random() * 2.5,
            length: 90 + Math.random() * 50,
            life: 0,
            maxLife: 45,
          };
          nextMeteorAt = now + 5500 + Math.random() * 5000;
        }

        if (meteor) {
          meteor.x += meteor.vx;
          meteor.y += meteor.vy;
          meteor.life += 1;

          const progress = meteor.life / meteor.maxLife;
          const fade = progress < 0.2 ? progress / 0.2 : Math.max(0, 1 - (progress - 0.2) / 0.8);
          const mag = Math.hypot(meteor.vx, meteor.vy);
          const tailX = meteor.x - (meteor.vx / mag) * meteor.length;
          const tailY = meteor.y - (meteor.vy / mag) * meteor.length;

          const grad = ctx.createLinearGradient(meteor.x, meteor.y, tailX, tailY);
          grad.addColorStop(0, `rgba(248, 250, 252, ${(0.85 * fade).toFixed(3)})`);
          grad.addColorStop(1, "rgba(56, 189, 248, 0)");

          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(meteor.x, meteor.y);
          ctx.lineTo(tailX, tailY);
          ctx.stroke();

          if (meteor.life >= meteor.maxLife) {
            meteor = null;
          }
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
