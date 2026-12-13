"use client";

import React, { useEffect, useRef } from "react";

interface Star {
  x: number;
  y: number;
  z: number; // 3 depth layers (~0.26, ~0.55, ~0.88)
  radius: number;
  baseAlpha: number;
  tint: string;
  twinklePhase: number;
  twinkleSpeed: number;
  twinkleAmp: number;
  isAnchor: boolean;
}

interface ShootingStar {
  active: boolean;
  x: number;
  y: number;
  vx: number;
  vy: number;
  length: number;
  life: number;
  maxLife: number;
}

function createRng(seed: number) {
  let state = seed >>> 0;
  return () => {
    state += 0x6d2b79f5;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function wrapCoord(value: number, min: number, span: number): number {
  return ((((value - min) % span) + span) % span) + min;
}

function drawEllipticalPuff(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  rx: number,
  ry: number,
  angle: number,
  rgb: string,
  alpha: number
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.scale(rx, ry);

  const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
  grad.addColorStop(0, `rgba(${rgb}, ${alpha.toFixed(4)})`);
  grad.addColorStop(0.28, `rgba(${rgb}, ${(alpha * 0.62).toFixed(4)})`);
  grad.addColorStop(0.58, `rgba(${rgb}, ${(alpha * 0.22).toFixed(4)})`);
  grad.addColorStop(0.84, `rgba(${rgb}, ${(alpha * 0.045).toFixed(4)})`);
  grad.addColorStop(1, `rgba(${rgb}, 0)`);

  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(0, 0, 1, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function SpaceBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = Math.max(1, window.innerWidth);
    let height = Math.max(1, window.innerHeight);
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const nebulaPad = 64;
    const nebulaCanvas = document.createElement("canvas");
    const nebulaCtx = nebulaCanvas.getContext("2d");

    const mouse = {
      tx: 0,
      ty: 0,
      cx: 0,
      cy: 0,
    };

    // Natural blackbody star tints: blue-white, pure white, warm gold, soft amber
    const starTints = [
      "191, 219, 254", // blue-white (O/B)
      "147, 197, 253", // crisp sapphire-white (B/A)
      "248, 250, 252", // pure white (A/F)
      "241, 245, 249", // neutral starlight white (F)
      "254, 243, 199", // warm golden-cream (G)
      "253, 230, 138", // warm gold (G/K)
      "253, 186, 116", // soft amber (K)
    ];

    const stars: Star[] = [];

    const renderNebula = () => {
      if (!nebulaCtx) return;

      const nw = width + nebulaPad * 2;
      const nh = height + nebulaPad * 2;
      nebulaCanvas.width = Math.floor(nw * dpr);
      nebulaCanvas.height = Math.floor(nh * dpr);
      nebulaCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const rng = createRng(420917);
      const minDim = Math.min(nw, nh);
      const maxDim = Math.max(nw, nh);

      // 1. Pitch-deep cosmos backdrop (#020308 -> #040712 -> #010206)
      const backdrop = nebulaCtx.createLinearGradient(0, 0, nw, nh);
      backdrop.addColorStop(0, "#020308");
      backdrop.addColorStop(0.5, "#040712");
      backdrop.addColorStop(1, "#010206");
      nebulaCtx.globalCompositeOperation = "source-over";
      nebulaCtx.fillStyle = backdrop;
      nebulaCtx.fillRect(0, 0, nw, nh);

      // Diagonal Milky Way band spine (lower-left -> upper-right with gentle organic curve)
      const spineAngle = Math.atan2(0.14 * nh - 0.88 * nh, 0.96 * nw - 0.04 * nw);
      const spineNormalX = -Math.sin(spineAngle);
      const spineNormalY = Math.cos(spineAngle);

      const getSpinePoint = (t: number) => {
        const bx = nw * (0.04 + 0.92 * t);
        const by = nh * (0.88 - 0.74 * t);
        const wave = Math.sin(t * Math.PI * 1.5 - 0.35) * nh * 0.045;
        return {
          x: bx + spineNormalX * wave,
          y: by + spineNormalY * wave,
        };
      };

      const gaussianRand = () => {
        const u = Math.max(1e-6, rng());
        const v = rng();
        return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
      };

      // 2. Multi-layered volumetric nebula clouds ("lighter" at gentle 0.025–0.075 alphas)
      nebulaCtx.globalCompositeOperation = "lighter";

      const outerColors = ["37, 99, 235", "79, 70, 229"];
      for (let i = 0; i < 32; i++) {
        const t = -0.06 + rng() * 1.12;
        const p = getSpinePoint(t);
        const offset = gaussianRand() * minDim * 0.14;
        const x = p.x + spineNormalX * offset;
        const y = p.y + spineNormalY * offset;
        const rx = maxDim * (0.16 + rng() * 0.18);
        const ry = minDim * (0.09 + rng() * 0.11);
        const angle = spineAngle + (rng() - 0.5) * 0.45;
        const rgb = outerColors[Math.floor(rng() * outerColors.length)];
        const alpha = 0.025 + rng() * 0.022;
        drawEllipticalPuff(nebulaCtx, x, y, rx, ry, angle, rgb, alpha);
      }

      const midColors = ["37, 99, 235", "79, 70, 229", "109, 40, 217"];
      for (let i = 0; i < 46; i++) {
        const t = rng();
        const p = getSpinePoint(t);
        const offset = gaussianRand() * minDim * 0.085;
        const x = p.x + spineNormalX * offset;
        const y = p.y + spineNormalY * offset;
        const rx = maxDim * (0.09 + rng() * 0.12);
        const ry = minDim * (0.045 + rng() * 0.07);
        const angle = spineAngle + (rng() - 0.5) * 0.55;
        const rgb = midColors[Math.floor(rng() * midColors.length)];
        const alpha = 0.03 + rng() * 0.032;
        drawEllipticalPuff(nebulaCtx, x, y, rx, ry, angle, rgb, alpha);
      }

      // Warm golden-cream starlight core haze near the band spine
      const coreColors = ["251, 191, 36", "254, 243, 199"];
      for (let i = 0; i < 28; i++) {
        const t = 0.18 + rng() * 0.64;
        const p = getSpinePoint(t);
        const offset = gaussianRand() * minDim * 0.045;
        const x = p.x + spineNormalX * offset;
        const y = p.y + spineNormalY * offset;
        const rx = maxDim * (0.06 + rng() * 0.09);
        const ry = minDim * (0.025 + rng() * 0.042);
        const angle = spineAngle + (rng() - 0.5) * 0.35;
        const rgb = coreColors[Math.floor(rng() * coreColors.length)];
        const alpha = 0.025 + rng() * 0.026;
        drawEllipticalPuff(nebulaCtx, x, y, rx, ry, angle, rgb, alpha);
      }

      // Fine luminous star-forming wisps
      const wispColors = [
        "37, 99, 235",
        "79, 70, 229",
        "109, 40, 217",
        "254, 243, 199",
      ];
      for (let i = 0; i < 30; i++) {
        const t = 0.05 + rng() * 0.9;
        const p = getSpinePoint(t);
        const offset = gaussianRand() * minDim * 0.065;
        const x = p.x + spineNormalX * offset;
        const y = p.y + spineNormalY * offset;
        const rx = maxDim * (0.045 + rng() * 0.065);
        const ry = minDim * (0.018 + rng() * 0.032);
        const angle = spineAngle + (rng() - 0.5) * 0.7;
        const rgb = wispColors[Math.floor(rng() * wispColors.length)];
        const alpha = 0.035 + rng() * 0.04; // up to 0.075
        drawEllipticalPuff(nebulaCtx, x, y, rx, ry, angle, rgb, alpha);
      }

      // 3. Dark dust-rift absorption pockets (Great Rift molecular lanes)
      nebulaCtx.globalCompositeOperation = "source-over";
      for (let i = 0; i < 38; i++) {
        const t = 0.04 + rng() * 0.92;
        const p = getSpinePoint(t);
        const offset = gaussianRand() * minDim * 0.038;
        const x = p.x + spineNormalX * offset;
        const y = p.y + spineNormalY * offset;
        const rx = maxDim * (0.045 + rng() * 0.085);
        const ry = minDim * (0.012 + rng() * 0.026);
        const angle = spineAngle + (rng() - 0.5) * 0.32;

        nebulaCtx.save();
        nebulaCtx.translate(x, y);
        nebulaCtx.rotate(angle);
        nebulaCtx.scale(rx, ry);
        const dust = nebulaCtx.createRadialGradient(0, 0, 0, 0, 0, 1);
        dust.addColorStop(0, "rgba(2, 3, 8, 0.45)");
        dust.addColorStop(0.45, "rgba(2, 3, 8, 0.24)");
        dust.addColorStop(0.78, "rgba(2, 3, 8, 0.07)");
        dust.addColorStop(1, "rgba(2, 3, 8, 0)");
        nebulaCtx.fillStyle = dust;
        nebulaCtx.beginPath();
        nebulaCtx.arc(0, 0, 1, 0, Math.PI * 2);
        nebulaCtx.fill();
        nebulaCtx.restore();
      }

      // 4. Hundreds of faint distant unresolved background stardust pinpoints
      const dustStarCount = Math.min(1100, Math.max(680, Math.floor((nw * nh) / 2100)));
      const dustTints = [
        "248, 250, 252",
        "226, 232, 240",
        "191, 219, 254",
        "254, 243, 199",
        "253, 230, 138",
      ];

      for (let i = 0; i < dustStarCount; i++) {
        let sx: number;
        let sy: number;
        let alpha: number;

        if (rng() < 0.78) {
          // Concentrated gently along the Milky Way core
          const t = rng();
          const p = getSpinePoint(t);
          const spread = gaussianRand() * minDim * 0.11;
          sx = p.x + spineNormalX * spread;
          sy = p.y + spineNormalY * spread;
          alpha = 0.08 + rng() * 0.34;
        } else {
          sx = rng() * nw;
          sy = rng() * nh;
          alpha = 0.06 + rng() * 0.22;
        }

        const radius = 0.35 + rng() * 0.6;
        const tint = dustTints[Math.floor(rng() * dustTints.length)];
        nebulaCtx.fillStyle = `rgba(${tint}, ${alpha.toFixed(3)})`;
        nebulaCtx.beginPath();
        nebulaCtx.arc(sx, sy, radius, 0, Math.PI * 2);
        nebulaCtx.fill();
      }

      // Subtle outer corner vignette so UI edges stay deeply grounded
      const vignette = nebulaCtx.createRadialGradient(
        nw * 0.5,
        nh * 0.5,
        minDim * 0.25,
        nw * 0.5,
        nh * 0.5,
        maxDim * 0.78
      );
      vignette.addColorStop(0, "rgba(1, 2, 6, 0)");
      vignette.addColorStop(1, "rgba(1, 2, 6, 0.52)");
      nebulaCtx.fillStyle = vignette;
      nebulaCtx.fillRect(0, 0, nw, nh);
    };

    const initStars = () => {
      stars.length = 0;
      const rng = createRng(88421 + Math.round(width * 0.1));
      const count = Math.min(480, Math.max(280, Math.floor((width * height) / 3100)));
      const depthLayers = [0.26, 0.55, 0.88];

      const wrapSpanX = width + 48;
      const wrapSpanY = height + 48;

      for (let i = 0; i < count; i++) {
        // Weight slightly toward far/mid layers, keeping rich near-field stars
        const roll = rng();
        const layerIdx = roll < 0.44 ? 0 : roll < 0.78 ? 1 : 2;
        const z = depthLayers[layerIdx] + (rng() - 0.5) * 0.12;

        const radius =
          layerIdx === 0
            ? 0.55 + rng() * 0.45
            : layerIdx === 1
              ? 0.85 + rng() * 0.55
              : 1.15 + rng() * 0.75;

        const baseAlpha =
          layerIdx === 0
            ? 0.24 + rng() * 0.34
            : layerIdx === 1
              ? 0.42 + rng() * 0.36
              : 0.62 + rng() * 0.34;

        stars.push({
          x: -24 + rng() * wrapSpanX,
          y: -24 + rng() * wrapSpanY,
          z,
          radius,
          baseAlpha,
          tint: starTints[Math.floor(rng() * starTints.length)],
          twinklePhase: rng() * Math.PI * 2,
          twinkleSpeed: 0.65 + rng() * 1.45,
          twinkleAmp: 0.08 + rng() * 0.16,
          isAnchor: false,
        });
      }

      // Mark brightest ~16 foreground stars as anchor stars for 3px-5px optical glow halos
      const sortedIndices = stars
        .map((star, idx) => ({ idx, score: star.z * 0.8 + star.radius * 0.6 + star.baseAlpha * 0.4 }))
        .sort((a, b) => b.score - a.score)
        .slice(0, 16);

      for (let i = 0; i < sortedIndices.length; i++) {
        const star = stars[sortedIndices[i].idx];
        star.isAnchor = true;
        star.radius = Math.max(star.radius, 1.45);
        star.baseAlpha = Math.max(star.baseAlpha, 0.82);
      }
    };

    const resize = () => {
      width = Math.max(1, window.innerWidth);
      height = Math.max(1, window.innerHeight);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      renderNebula();
      initStars();
    };

    resize();

    const onMouseMove = (e: MouseEvent) => {
      if (prefersReduced) return;
      mouse.tx = e.clientX / Math.max(1, width) - 0.5;
      mouse.ty = e.clientY / Math.max(1, height) - 0.5;
    };

    const onMouseLeave = () => {
      mouse.tx = 0;
      mouse.ty = 0;
    };

    let currentScrollY = window.scrollY || 0;
    const onScroll = () => {
      currentScrollY = window.scrollY || 0;
    };

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("mouseleave", onMouseLeave);
    window.addEventListener("scroll", onScroll, { passive: true });

    const shootingStar: ShootingStar = {
      active: false,
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      length: 90,
      life: 0,
      maxLife: 0.9,
    };
    let nextShootingStarAt = 4.5 + Math.random() * 6;
    let lastTime = performance.now();
    let elapsed = 0;
    let rafId = 0;

    const renderFrame = (now: number) => {
      const dt = prefersReduced ? 0 : Math.min(0.05, Math.max(0, (now - lastTime) / 1000));
      lastTime = now;
      elapsed += dt;

      if (!prefersReduced) {
        mouse.cx += (mouse.tx - mouse.cx) * 0.045;
        mouse.cy += (mouse.ty - mouse.cy) * 0.045;
      }

      // Draw pre-rendered Hubble Milky Way nebula backdrop with subtle clamped parallax
      const nebOffsetX = Math.max(-nebulaPad * 2, Math.min(0, -nebulaPad - mouse.cx * 14));
      const nebOffsetY = Math.max(
        -nebulaPad * 2,
        Math.min(0, -nebulaPad - mouse.cy * 10 - Math.min(nebulaPad * 0.75, currentScrollY * 0.012))
      );
      ctx.drawImage(
        nebulaCanvas,
        nebOffsetX,
        nebOffsetY,
        width + nebulaPad * 2,
        height + nebulaPad * 2
      );

      // Smooth gentle cosmic drift + mouse parallax + scroll parallax shift
      const wrapSpanX = width + 48;
      const wrapSpanY = height + 48;
      const driftX = elapsed * 5.2;
      const driftY = elapsed * -2.6;

      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        const rawX = s.x + driftX * s.z - mouse.cx * s.z * 48;
        const rawY = s.y + driftY * s.z - mouse.cy * s.z * 36 - currentScrollY * s.z * 0.08;

        const sx = wrapCoord(rawX, -24, wrapSpanX);
        const sy = wrapCoord(rawY, -24, wrapSpanY);

        if (sx < -12 || sx > width + 12 || sy < -12 || sy > height + 12) {
          continue;
        }

        const twinkle = prefersReduced
          ? 0
          : Math.sin(elapsed * s.twinkleSpeed + s.twinklePhase) * s.twinkleAmp;
        const alpha = Math.min(0.98, Math.max(0.1, s.baseAlpha + twinkle));

        if (s.isAnchor) {
          // Crisp 3px-5px optical glow halo on brightest ~16 anchor stars
          const haloRadius = Math.min(5, Math.max(3, s.radius * 2.5));
          const halo = ctx.createRadialGradient(sx, sy, 0, sx, sy, haloRadius);
          halo.addColorStop(0, `rgba(${s.tint}, ${(alpha * 0.56).toFixed(3)})`);
          halo.addColorStop(0.42, `rgba(${s.tint}, ${(alpha * 0.18).toFixed(3)})`);
          halo.addColorStop(1, `rgba(${s.tint}, 0)`);

          ctx.fillStyle = halo;
          ctx.beginPath();
          ctx.arc(sx, sy, haloRadius, 0, Math.PI * 2);
          ctx.fill();

          // Gleaming pinpoint core
          ctx.fillStyle = `rgba(248, 250, 252, ${Math.min(0.98, alpha + 0.08).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(sx, sy, Math.max(0.9, s.radius * 0.72), 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = `rgba(${s.tint}, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(sx, sy, s.radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Occasional delicate shooting star
      if (!prefersReduced) {
        if (!shootingStar.active && elapsed >= nextShootingStarAt) {
          shootingStar.active = true;
          shootingStar.x = width * (0.15 + Math.random() * 0.6);
          shootingStar.y = height * (0.06 + Math.random() * 0.32);
          const angle = Math.PI * (0.16 + Math.random() * 0.14);
          const speed = 520 + Math.random() * 240;
          shootingStar.vx = Math.cos(angle) * speed;
          shootingStar.vy = Math.sin(angle) * speed;
          shootingStar.length = 75 + Math.random() * 55;
          shootingStar.life = 0;
          shootingStar.maxLife = 0.75 + Math.random() * 0.35;
        }

        if (shootingStar.active) {
          shootingStar.life += dt;
          shootingStar.x += shootingStar.vx * dt;
          shootingStar.y += shootingStar.vy * dt;

          const progress = shootingStar.life / shootingStar.maxLife;
          if (progress >= 1) {
            shootingStar.active = false;
            nextShootingStarAt = elapsed + 7 + Math.random() * 8;
          } else {
            const envelope = Math.sin(progress * Math.PI);
            const speedMag = Math.hypot(shootingStar.vx, shootingStar.vy);
            const tailX = shootingStar.x - (shootingStar.vx / speedMag) * shootingStar.length;
            const tailY = shootingStar.y - (shootingStar.vy / speedMag) * shootingStar.length;

            const streak = ctx.createLinearGradient(tailX, tailY, shootingStar.x, shootingStar.y);
            streak.addColorStop(0, "rgba(248, 250, 252, 0)");
            streak.addColorStop(0.65, `rgba(191, 219, 254, ${(envelope * 0.42).toFixed(3)})`);
            streak.addColorStop(1, `rgba(255, 255, 255, ${(envelope * 0.85).toFixed(3)})`);

            ctx.strokeStyle = streak;
            ctx.lineWidth = 1.15;
            ctx.beginPath();
            ctx.moveTo(tailX, tailY);
            ctx.lineTo(shootingStar.x, shootingStar.y);
            ctx.stroke();

            ctx.fillStyle = `rgba(255, 255, 255, ${(envelope * 0.9).toFixed(3)})`;
            ctx.beginPath();
            ctx.arc(shootingStar.x, shootingStar.y, 1.1, 0, Math.PI * 2);
            ctx.fill();
          }
        }

        rafId = requestAnimationFrame(renderFrame);
      }
    };

    if (prefersReduced) {
      renderFrame(performance.now());
    } else {
      rafId = requestAnimationFrame(renderFrame);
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
