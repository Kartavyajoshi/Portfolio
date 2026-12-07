"use client";

import React, { useEffect, useRef } from "react";

interface Star3D {
  x: number;
  y: number;
  z: number;
  pz: number;
  size: number;
  tint: string;
}

interface ForegroundStar {
  sx: number;
  sy: number;
  radius: number;
  alpha: number;
  tint: string;
}

const STAR_TINTS = [
  "248, 250, 252",
  "226, 232, 240",
  "186, 230, 253",
  "203, 213, 225",
] as const;

/**
 * Renders the deep-space twilight backdrop and faint diagonal Milky Way band
 * behind the starfield and planetary eclipse horizon.
 */
function drawMilkyWayBackdrop(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  offsetX: number,
  offsetY: number
) {
  // Base deep-space radial void (#0c1733 upper nebula -> #050a18 -> #020307)
  const baseGrad = ctx.createRadialGradient(
    width * 0.5 + offsetX * 0.35,
    height * 0.28 + offsetY * 0.25,
    0,
    width * 0.5,
    height * 0.52,
    Math.max(width, height) * 0.9
  );
  baseGrad.addColorStop(0, "#0c1733");
  baseGrad.addColorStop(0.45, "#050914");
  baseGrad.addColorStop(1, "#020307");
  ctx.fillStyle = baseGrad;
  ctx.fillRect(0, 0, width, height);

  // Subtle diagonal Milky Way galactic plane dust & starlight veil
  ctx.save();
  ctx.translate(width * 0.5 + offsetX * 0.2, height * 0.42 + offsetY * 0.18);
  ctx.rotate(-0.34);
  const bandSpan = Math.max(width, height) * 1.35;
  const bandHeight = Math.max(width, height) * 0.36;
  const milkyWay = ctx.createLinearGradient(0, -bandHeight, 0, bandHeight);
  milkyWay.addColorStop(0, "rgba(2, 3, 7, 0)");
  milkyWay.addColorStop(0.28, "rgba(12, 23, 51, 0.22)");
  milkyWay.addColorStop(0.46, "rgba(56, 189, 248, 0.045)");
  milkyWay.addColorStop(0.54, "rgba(186, 230, 253, 0.05)");
  milkyWay.addColorStop(0.72, "rgba(12, 23, 51, 0.20)");
  milkyWay.addColorStop(1, "rgba(2, 3, 7, 0)");
  ctx.fillStyle = milkyWay;
  ctx.fillRect(-bandSpan, -bandHeight, bandSpan * 2, bandHeight * 2);

  // Faint galactic core haze near upper-center sky
  const coreHaze = ctx.createRadialGradient(
    -width * 0.06,
    -height * 0.04,
    0,
    -width * 0.06,
    -height * 0.04,
    bandHeight * 1.1
  );
  coreHaze.addColorStop(0, "rgba(186, 230, 253, 0.045)");
  coreHaze.addColorStop(0.45, "rgba(12, 23, 51, 0.16)");
  coreHaze.addColorStop(1, "rgba(2, 3, 7, 0)");
  ctx.fillStyle = coreHaze;
  ctx.fillRect(-bandSpan, -bandHeight, bandSpan * 2, bandHeight * 2);
  ctx.restore();
}

/**
 * Renders the curved cosmic planetary eclipse silhouette and luminous atmospheric
 * corona crescent across the lower horizon, scrolling smoothly upward with scrollY * 0.14.
 */
function drawPlanetaryEclipse(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  scrollY: number,
  offsetX: number,
  offsetY: number
) {
  const planetR = Math.max(width * 0.96, height * 1.42);
  const apexY = height * 0.76 - scrollY * 0.14 - offsetY * 0.1;
  const cx = width * 0.52 - offsetX * 0.14;
  const cy = apexY + planetR;

  // Skip drawing if the planet has scrolled completely above the viewport
  if (cy + planetR < -180) return;

  // 1. Outer atmospheric corona scatter behind the dark planet limb
  const outerHalo = ctx.createRadialGradient(
    cx,
    cy,
    planetR - 4,
    cx,
    cy,
    planetR + 175
  );
  outerHalo.addColorStop(0, "rgba(186, 230, 253, 0.26)");
  outerHalo.addColorStop(0.08, "rgba(56, 189, 248, 0.18)");
  outerHalo.addColorStop(0.26, "rgba(12, 23, 51, 0.45)");
  outerHalo.addColorStop(0.62, "rgba(12, 23, 51, 0.14)");
  outerHalo.addColorStop(1, "rgba(2, 3, 7, 0)");

  ctx.fillStyle = outerHalo;
  ctx.beginPath();
  ctx.arc(cx, cy, planetR + 175, 0, Math.PI * 2);
  ctx.fill();

  // 2. Directional eclipse apex bloom (soft ice-blue crescent light above the upper arc)
  const apexBloomRadiusX = Math.min(width * 0.52, 680);
  const apexBloom = ctx.createRadialGradient(
    cx,
    apexY + 12,
    4,
    cx,
    apexY + 28,
    apexBloomRadiusX
  );
  apexBloom.addColorStop(0, "rgba(186, 230, 253, 0.22)");
  apexBloom.addColorStop(0.24, "rgba(56, 189, 248, 0.11)");
  apexBloom.addColorStop(0.58, "rgba(12, 23, 51, 0.18)");
  apexBloom.addColorStop(1, "rgba(2, 3, 7, 0)");

  ctx.fillStyle = apexBloom;
  ctx.beginPath();
  ctx.arc(cx, apexY + 28, apexBloomRadiusX, 0, Math.PI * 2);
  ctx.fill();

  // 3. Solid dark obsidian sphere occulting deep-space stars behind it
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, planetR, 0, Math.PI * 2);
  ctx.clip();

  const bodyFill = ctx.createRadialGradient(
    cx,
    apexY + 18,
    0,
    cx,
    cy,
    planetR
  );
  bodyFill.addColorStop(0, "#050b1a");
  bodyFill.addColorStop(0.12, "#030610");
  bodyFill.addColorStop(0.32, "#020307");
  bodyFill.addColorStop(1, "#020307");
  ctx.fillStyle = bodyFill;
  ctx.fillRect(0, 0, width, height);

  // Subtle internal horizon scatter just inside the upper limb
  const innerLimb = ctx.createRadialGradient(
    cx,
    cy,
    Math.max(0, planetR - 22),
    cx,
    cy,
    planetR
  );
  innerLimb.addColorStop(0, "rgba(2, 3, 7, 0)");
  innerLimb.addColorStop(0.75, "rgba(12, 23, 51, 0.35)");
  innerLimb.addColorStop(1, "rgba(56, 189, 248, 0.22)");
  ctx.fillStyle = innerLimb;
  ctx.beginPath();
  ctx.arc(cx, cy, planetR, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // 4. Sharp glowing atmospheric corona crescent along the upper arc
  const arcHalfSpan = Math.min(Math.PI * 0.26, Math.asin(Math.min(0.95, width * 0.68 / planetR)));
  const startAngle = -Math.PI * 0.5 - arcHalfSpan;
  const endAngle = -Math.PI * 0.5 + arcHalfSpan;

  const chordLeft = cx - Math.sin(arcHalfSpan) * planetR;
  const chordRight = cx + Math.sin(arcHalfSpan) * planetR;

  // Soft outer rim glow
  const softRimGrad = ctx.createLinearGradient(chordLeft, apexY, chordRight, apexY);
  softRimGrad.addColorStop(0, "rgba(12, 23, 51, 0)");
  softRimGrad.addColorStop(0.18, "rgba(56, 189, 248, 0.14)");
  softRimGrad.addColorStop(0.5, "rgba(186, 230, 253, 0.42)");
  softRimGrad.addColorStop(0.82, "rgba(56, 189, 248, 0.14)");
  softRimGrad.addColorStop(1, "rgba(12, 23, 51, 0)");

  ctx.save();
  ctx.lineCap = "round";
  ctx.strokeStyle = softRimGrad;
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.arc(cx, cy, planetR, startAngle, endAngle);
  ctx.stroke();

  // Crisp luminous eclipse corona filament
  const sharpRimGrad = ctx.createLinearGradient(chordLeft, apexY, chordRight, apexY);
  sharpRimGrad.addColorStop(0, "rgba(12, 23, 51, 0)");
  sharpRimGrad.addColorStop(0.16, "rgba(56, 189, 248, 0.35)");
  sharpRimGrad.addColorStop(0.38, "rgba(186, 230, 253, 0.82)");
  sharpRimGrad.addColorStop(0.5, "rgba(240, 249, 255, 0.96)");
  sharpRimGrad.addColorStop(0.62, "rgba(186, 230, 253, 0.82)");
  sharpRimGrad.addColorStop(0.84, "rgba(56, 189, 248, 0.35)");
  sharpRimGrad.addColorStop(1, "rgba(12, 23, 51, 0)");

  ctx.strokeStyle = sharpRimGrad;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(cx, cy, planetR, startAngle, endAngle);
  ctx.stroke();

  // Razor-thin specular inner edge
  const hairlineGrad = ctx.createLinearGradient(chordLeft, apexY, chordRight, apexY);
  hairlineGrad.addColorStop(0, "rgba(186, 230, 253, 0)");
  hairlineGrad.addColorStop(0.3, "rgba(186, 230, 253, 0.45)");
  hairlineGrad.addColorStop(0.5, "rgba(255, 255, 255, 0.92)");
  hairlineGrad.addColorStop(0.7, "rgba(186, 230, 253, 0.45)");
  hairlineGrad.addColorStop(1, "rgba(186, 230, 253, 0)");

  ctx.strokeStyle = hairlineGrad;
  ctx.lineWidth = 0.85;
  ctx.beginPath();
  ctx.arc(
    cx,
    cy,
    planetR - 0.5,
    -Math.PI * 0.5 - arcHalfSpan * 0.75,
    -Math.PI * 0.5 + arcHalfSpan * 0.75
  );
  ctx.stroke();
  ctx.restore();
}

export function SpaceBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let prefersReduced = motionQuery.matches;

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

    const stars: Star3D[] = [];

    const createStar = (randomZ: boolean): Star3D => {
      const z = randomZ ? 0.1 + Math.random() * 0.9 : 0.94 + Math.random() * 0.06;
      return {
        x: (Math.random() - 0.5) * 1.85,
        y: (Math.random() - 0.5) * 1.3,
        z,
        pz: z,
        size: 0.75 + Math.random() * 1.25,
        tint: STAR_TINTS[Math.floor(Math.random() * STAR_TINTS.length)],
      };
    };

    const initStars = () => {
      stars.length = 0;
      const count = Math.min(440, Math.max(190, Math.floor((width * height) / 3400)));
      for (let i = 0; i < count; i++) {
        stars.push(createStar(true));
      }
    };

    let rafId = 0;

    const render = () => {
      const currentScrollY = window.scrollY || 0;

      if (!prefersReduced) {
        pointer.offsetX += (pointer.targetOffsetX - pointer.offsetX) * 0.045;
        pointer.offsetY += (pointer.targetOffsetY - pointer.offsetY) * 0.045;
        scrollBoost *= 0.92;
      }

      drawMilkyWayBackdrop(ctx, width, height, pointer.offsetX, pointer.offsetY);

      const cx = width * 0.5 - pointer.offsetX;
      const cy = height * 0.44 - pointer.offsetY;
      const focal = Math.max(width, height) * 0.62;
      const baseSpeed = prefersReduced ? 0 : 0.00075 + scrollBoost;

      const foregroundStars: ForegroundStar[] = [];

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
        const radius = Math.max(0.45, s.size * (0.45 + depthRatio * 1.28));
        const alpha = Math.min(0.95, 0.18 + depthRatio * 0.77);

        // Subtle 3D warp trail while scrolling
        if (scrollBoost > 0.001 && !prefersReduced) {
          const px = cx + (s.x / s.pz) * focal;
          const py = cy + (s.y / s.pz) * focal;
          ctx.strokeStyle = `rgba(${s.tint}, ${(alpha * 0.48).toFixed(3)})`;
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

        if (depthRatio > 0.3) {
          foregroundStars.push({ sx, sy, radius, alpha, tint: s.tint });
        }
      }

      // Crisp radial star halos on the top ~20 brightest anchor stars
      if (foregroundStars.length > 0) {
        const anchorStars = [...foregroundStars]
          .sort((a, b) => b.radius - a.radius)
          .slice(0, 20);

        for (let i = 0; i < anchorStars.length; i++) {
          const star = anchorStars[i];
          const haloRadius = Math.min(7.5, Math.max(3.8, star.radius * 2.8));
          const halo = ctx.createRadialGradient(
            star.sx,
            star.sy,
            0,
            star.sx,
            star.sy,
            haloRadius
          );
          halo.addColorStop(0, `rgba(${star.tint}, ${(star.alpha * 0.5).toFixed(3)})`);
          halo.addColorStop(0.45, `rgba(186, 230, 253, ${(star.alpha * 0.18).toFixed(3)})`);
          halo.addColorStop(1, `rgba(${star.tint}, 0)`);
          ctx.fillStyle = halo;
          ctx.beginPath();
          ctx.arc(star.sx, star.sy, haloRadius, 0, Math.PI * 2);
          ctx.fill();

          // Whisper-thin optical diffraction cross on the 6 brightest anchor stars
          if (i < 6) {
            const spikeLen = haloRadius * 1.15;
            ctx.strokeStyle = `rgba(224, 242, 254, ${(star.alpha * 0.24).toFixed(3)})`;
            ctx.lineWidth = 0.6;
            ctx.beginPath();
            ctx.moveTo(star.sx - spikeLen, star.sy);
            ctx.lineTo(star.sx + spikeLen, star.sy);
            ctx.moveTo(star.sx, star.sy - spikeLen);
            ctx.lineTo(star.sx, star.sy + spikeLen);
            ctx.stroke();
          }

          // Crisp gleaming core
          ctx.fillStyle = `rgba(248, 250, 252, ${Math.min(0.98, star.alpha + 0.08).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(star.sx, star.sy, Math.max(0.9, star.radius * 0.72), 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Whisper-thin 3D constellation mesh (0.08 ambient, 0.30 near cursor)
      if (foregroundStars.length > 1) {
        for (let i = 0; i < foregroundStars.length; i++) {
          const a = foregroundStars[i];

          if (pointer.active && !prefersReduced) {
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

              if (pointer.active && !prefersReduced) {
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
              const lineAlpha = (0.08 + (0.3 - 0.08) * cursorFactor) * edgeFade;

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

      // Curved Planetary Eclipse Limb in foreground of distant stars
      drawPlanetaryEclipse(
        ctx,
        width,
        height,
        prefersReduced ? 0 : currentScrollY,
        prefersReduced ? 0 : pointer.offsetX,
        prefersReduced ? 0 : pointer.offsetY
      );

      if (!prefersReduced) {
        rafId = requestAnimationFrame(render);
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
      if (prefersReduced) {
        render();
      }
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

    const onMotionChange = (e: MediaQueryListEvent) => {
      prefersReduced = e.matches;
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
      if (prefersReduced) {
        pointer.offsetX = 0;
        pointer.offsetY = 0;
        pointer.targetOffsetX = 0;
        pointer.targetOffsetY = 0;
        scrollBoost = 0;
        render();
      } else {
        rafId = requestAnimationFrame(render);
      }
    };

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("mouseleave", onMouseLeave);
    window.addEventListener("scroll", onScroll, { passive: true });
    motionQuery.addEventListener("change", onMotionChange);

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
      motionQuery.removeEventListener("change", onMotionChange);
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
