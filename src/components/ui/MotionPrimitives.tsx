"use client";

import React, { useEffect, useRef, useState } from "react";

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  yOffset?: number;
}

export function Reveal({
  children,
  delay = 0,
  className = "",
  yOffset = 24,
}: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      const raf = requestAnimationFrame(() => {
        setReducedMotion(true);
        setVisible(true);
      });
      return () => cancelAnimationFrame(raf);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.05, rootMargin: "0px 0px -20px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const cinemaEase = "750ms cubic-bezier(0.16, 1, 0.3, 1)";

  return (
    <div
      ref={ref}
      className={className}
      style={
        reducedMotion
          ? {
              opacity: 1,
              filter: "blur(0px)",
              transform: "translateY(0px) scale(1)",
            }
          : {
              opacity: visible ? 1 : 0,
              filter: visible ? "blur(0px)" : "blur(6px)",
              transform: visible
                ? "translateY(0px) scale(1)"
                : `translateY(${yOffset}px) scale(0.975)`,
              transition: `opacity ${cinemaEase} ${delay}ms, transform ${cinemaEase} ${delay}ms, filter ${cinemaEase} ${delay}ms`,
              willChange: visible ? "auto" : "opacity, transform, filter",
            }
      }
    >
      {children}
    </div>
  );
}

interface ParallaxStageProps {
  children: React.ReactNode;
  className?: string;
}

export function ParallaxStage({ children, className = "" }: ParallaxStageProps) {
  const stageRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      el.style.transform = "none";
      return;
    }

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const effectiveHeight = Math.min(rect.height, vh * 0.85);
      const centerY = rect.top + effectiveHeight * 0.5;
      const startY = vh * 1.15;
      const endY = vh * 0.54;
      const raw = Math.min(1, Math.max(0, (startY - centerY) / (startY - endY)));
      const eased = 1 - Math.pow(1 - raw, 3);

      const scale = 0.96 + 0.04 * eased;
      const translateY = 14 * (1 - eased);

      el.style.transform = `translate3d(0, ${translateY.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`;
    };

    const onScrollOrResize = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={stageRef}
      className={`will-change-transform ${className}`}
      style={{ transform: "translate3d(0, 0px, 0) scale(1)" }}
    >
      {children}
    </div>
  );
}

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
}

export function SpotlightCard({ children, className = "" }: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [coords, setCoords] = useState({ x: 0, y: 0, active: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setCoords({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  const handleMouseLeave = () => {
    setCoords((prev) => ({ ...prev, active: false }));
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`clean-card relative overflow-hidden ${className}`}
    >
      {/* Animated cursor-tracking border trace (Raycast / Linear style) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] p-[1px] transition-opacity duration-300"
        style={{
          opacity: coords.active ? 1 : 0,
          background: `radial-gradient(280px circle at ${coords.x}px ${coords.y}px, rgba(255, 255, 255, 0.42), rgba(56, 189, 248, 0.25), transparent 62%)`,
          WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
          WebkitMaskComposite: "xor",
          mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
          maskComposite: "exclude",
        }}
      />
      {/* Subtle surface sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px transition-opacity duration-300"
        style={{
          opacity: coords.active ? 1 : 0,
          background: `radial-gradient(380px circle at ${coords.x}px ${coords.y}px, rgba(255, 255, 255, 0.045), transparent 55%)`,
        }}
      />
      <div className="relative z-10 h-full flex flex-col justify-between">
        {children}
      </div>
    </div>
  );
}

interface AnimatedCounterProps {
  target: number;
  decimals?: number;
  suffix?: string;
  duration?: number;
}

export function AnimatedCounter({
  target,
  decimals = 0,
  suffix = "",
  duration = 650,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [display, setDisplay] = useState(target.toFixed(decimals));
  const startedRef = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !startedRef.current) {
          startedRef.current = true;
          const start = performance.now();
          const step = (now: number) => {
            const elapsed = Math.min((now - start) / duration, 1);
            if (elapsed >= 0.96) {
              setDisplay(target.toFixed(decimals));
              return;
            }
            const eased = 1 - Math.pow(1 - elapsed, 3);
            setDisplay((target * eased).toFixed(decimals));
            requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target, decimals, duration]);

  return (
    <span ref={ref} className="tabular-nums">
      {display}
      {suffix}
    </span>
  );
}

export function ScrollProgress() {
  const barRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const bar = barRef.current;
    if (!bar) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let current = 0;
    let target = 0;
    let rafId = 0;

    const getProgress = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      if (scrollable <= 0) return 0;
      return Math.min(1, Math.max(0, window.scrollY / scrollable));
    };

    const tick = () => {
      rafId = 0;
      if (prefersReduced) {
        current = target;
      } else {
        current += (target - current) * 0.18;
      }

      if (Math.abs(target - current) < 0.0005) {
        current = target;
      } else {
        rafId = requestAnimationFrame(tick);
      }

      bar.style.transform = `scaleX(${current.toFixed(4)})`;
    };

    const onUpdate = () => {
      target = getProgress();
      if (!rafId) {
        rafId = requestAnimationFrame(tick);
      }
    };

    target = getProgress();
    current = target;
    bar.style.transform = `scaleX(${current.toFixed(4)})`;

    window.addEventListener("scroll", onUpdate, { passive: true });
    window.addEventListener("resize", onUpdate, { passive: true });

    return () => {
      window.removeEventListener("scroll", onUpdate);
      window.removeEventListener("resize", onUpdate);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[1.5px] z-50 pointer-events-none"
    >
      <div
        ref={barRef}
        className="h-full w-full origin-left bg-gradient-to-r from-indigo-400/40 via-sky-300/80 to-white/90 will-change-transform"
        style={{ transform: "scaleX(0)" }}
      />
    </div>
  );
}
