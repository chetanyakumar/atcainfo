"use client";

import { useMemo, useSyncExternalStore } from "react";

const PARTICLE_COUNT = 22;

function subscribe(onStoreChange: () => void) {
  const motionQuery = window.matchMedia("(prefers-reduced-motion: no-preference)");
  const desktopQuery = window.matchMedia("(min-width: 768px)");

  const handler = () => onStoreChange();
  motionQuery.addEventListener("change", handler);
  desktopQuery.addEventListener("change", handler);

  return () => {
    motionQuery.removeEventListener("change", handler);
    desktopQuery.removeEventListener("change", handler);
  };
}

function getParticleSnapshot() {
  return (
    window.matchMedia("(min-width: 768px)").matches &&
    window.matchMedia("(prefers-reduced-motion: no-preference)").matches
  );
}

function getParticleServerSnapshot() {
  return false;
}

function FloatingParticles() {
  const particles = useMemo(
    () =>
      Array.from({ length: PARTICLE_COUNT }, (_, i) => ({
        left: `${(i * 17 + 5) % 98}%`,
        top: `${(i * 29 + 8) % 96}%`,
        delay: `${(i % 7) * 0.65}s`,
        duration: `${12 + (i % 4) * 2.5}s`,
        size: 2 + (i % 2),
        opacity: 0.25 + (i % 3) * 0.12,
      })),
    []
  );

  return (
    <div className="site-ambient__particles">
      {particles.map((p, i) => (
        <span
          key={i}
          className="site-ambient__particle"
          style={{
            left: p.left,
            top: p.top,
            width: p.size,
            height: p.size,
            opacity: p.opacity,
            animationDuration: p.duration,
            animationDelay: p.delay,
          }}
        />
      ))}
    </div>
  );
}

/**
 * Site-wide ambient background — CSS-only glow, grid, and optional particles.
 * Heavy effects (animated particles) only render on desktop with motion enabled.
 */
export function SiteAmbientBackground() {
  const showParticles = useSyncExternalStore(
    subscribe,
    getParticleSnapshot,
    getParticleServerSnapshot
  );

  return (
    <div className="site-ambient" aria-hidden="true">
      <div className="site-ambient__base" />
      <div className="site-ambient__glow site-ambient__glow--cyan" />
      <div className="site-ambient__glow site-ambient__glow--blue" />
      <div className="site-ambient__glow site-ambient__glow--depth" />
      <div className="site-ambient__grid" />
      {showParticles && <FloatingParticles />}
      <div className="site-ambient__vignette" />
    </div>
  );
}
