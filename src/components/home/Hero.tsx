"use client";

import { useRef, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import {
  fadeInLeft,
  fadeInUp,
  fadeTransition,
  staggerContainer,
} from "@/lib/motion";
import { siteConfig } from "@/data/site";

/* ─── Particle system ─── */
interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  alpha: number;
}

function useParticles(
  canvasRef: React.RefObject<HTMLCanvasElement | null>,
  count = 60
) {
  const particles = useRef<Particle[]>([]);
  const raf = useRef<number>(0);

  const init = useCallback(
    (w: number, h: number) => {
      particles.current = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        r: Math.random() * 1.8 + 0.5,
        alpha: Math.random() * 0.5 + 0.1,
      }));
    },
    [count]
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      init(rect.width, rect.height);
    };

    resize();
    window.addEventListener("resize", resize);

    const draw = () => {
      const w = canvas.getBoundingClientRect().width;
      const h = canvas.getBoundingClientRect().height;
      ctx.clearRect(0, 0, w, h);

      const pts = particles.current;

      // Draw connections
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const dx = pts[i].x - pts[j].x;
          const dy = pts[i].y - pts[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(0, 217, 255, ${0.08 * (1 - dist / 120)})`;
            ctx.lineWidth = 0.5;
            ctx.moveTo(pts[i].x, pts[i].y);
            ctx.lineTo(pts[j].x, pts[j].y);
            ctx.stroke();
          }
        }
      }

      // Draw particles
      for (const p of pts) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0, 217, 255, ${p.alpha})`;
        ctx.fill();
      }

      raf.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(raf.current);
      window.removeEventListener("resize", resize);
    };
  }, [canvasRef, init]);
}

/* ─── Stats data ─── */
const stats = [
  { value: "50+", label: "Enterprise Clients" },
  { value: "100+", label: "Database Projects" },
  { value: "25+", label: "AI Solutions" },
  { value: "99.9%", label: "System Reliability" },
];

const trustedLogos = [
  "Microsoft",
  "AWS",
  "Google Cloud",
  "Oracle",
  "Snowflake",
  "Databricks",
];

/* ─── Component ─── */
export function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useParticles(canvasRef, 55);

  return (
    <section
      id="hero"
      className="hero-section relative w-full overflow-hidden"
      style={{ minHeight: "100vh", background: "#071224" }}
    >
      {/* ─── Background Video ─── */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          poster="/images/hero-holographic-globe.webp"
          className="h-full w-full object-cover"
          style={{ opacity: 0.45 }}
        >
          <source
            src="/images/hero/hero-holographic-globe.mp4"
            type="video/mp4"
          />
        </video>
      </div>

      {/* ─── Dark overlay ─── */}
      <div
        className="absolute inset-0 z-[1]"
        style={{
          background:
            "linear-gradient(180deg, rgba(7,18,36,0.82) 0%, rgba(7,18,36,0.72) 50%, rgba(7,18,36,0.92) 100%)",
        }}
      />

      {/* ─── Radial blue glow ─── */}
      <div
        className="absolute z-[2] rounded-full hero-glow-pulse"
        style={{
          width: "700px",
          height: "700px",
          top: "15%",
          right: "5%",
          background:
            "radial-gradient(circle, rgba(0,191,255,0.12) 0%, rgba(0,191,255,0.04) 40%, transparent 70%)",
          filter: "blur(60px)",
        }}
      />

      {/* ─── Particle canvas ─── */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 z-[3] pointer-events-none"
        style={{ width: "100%", height: "100%" }}
        aria-hidden="true"
      />

      {/* ─── Cinematic vignette ─── */}
      <div
        className="absolute inset-0 z-[4] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 50%, rgba(7,18,36,0.7) 100%)",
        }}
      />

      {/* ─── Grid overlay ─── */}
      <div className="hero-grid-bg z-[3]" aria-hidden="true" />

      {/* ─── Main content ─── */}
      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-6 pb-32 pt-28 lg:px-16">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="max-w-[660px]"
        >
          {/* Label */}
          <motion.p
            variants={fadeInLeft}
            transition={fadeTransition(0, 0.7)}
            className="hero-label mb-6 text-[13px] font-semibold uppercase tracking-[0.25em]"
            style={{ color: "#00D9FF" }}
          >
            {siteConfig.tagline}
          </motion.p>

          {/* Heading */}
          <motion.h1
            variants={fadeInLeft}
            transition={fadeTransition(0.1, 0.8)}
            className="hero-heading text-[2.75rem] font-extrabold leading-[1.08] tracking-tight text-white sm:text-[3.5rem] lg:text-[4rem] xl:text-[4.25rem]"
          >
            Enterprise AI &amp;
            <br />
            Database MCP
            <br />
            Solutions
          </motion.h1>

          {/* Description */}
          <motion.p
            variants={fadeInLeft}
            transition={fadeTransition(0.2, 0.7)}
            className="mt-8 max-w-[560px] text-lg leading-relaxed sm:text-xl"
            style={{ color: "#B8C4D6" }}
          >
            {siteConfig.name} delivers enterprise-grade AI chatbots,
            all-database MCP integrations, vector database deployments,
            intelligent data migrations, and real-time AI anomaly detection —
            powering the next generation of data-driven enterprises.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={fadeInUp}
            transition={fadeTransition(0.35, 0.6)}
            className="mt-12 flex flex-wrap gap-4"
          >
            <motion.a
              href="/contact"
              className="hero-btn-primary group relative inline-flex cursor-pointer items-center gap-2.5 overflow-hidden rounded-full px-8 py-4 text-[15px] font-semibold text-white"
              whileHover={{ y: -4, scale: 1.03 }}
              whileTap={{ y: 0, scale: 0.97 }}
              transition={{ type: "spring", stiffness: 400, damping: 25 }}
            >
              <span className="relative z-10">Get Started</span>
              <ArrowRight className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" />
            </motion.a>
            <motion.a
              href="/contact"
              className="hero-btn-secondary group relative inline-flex cursor-pointer items-center gap-2 overflow-hidden rounded-full px-8 py-4 text-[15px] font-semibold text-white"
              whileHover={{ y: -3, scale: 1.03 }}
              whileTap={{ y: 0, scale: 0.97 }}
              transition={{ type: "spring", stiffness: 400, damping: 25 }}
            >
              <span className="relative z-10">Contact Us</span>
              <ArrowRight className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </motion.a>
          </motion.div>
        </motion.div>

        {/* ─── Trust section ─── */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="hero-trust-panel mt-20 lg:mt-24"
        >
          {/* Stats */}
          <div className="hero-trust-glass rounded-2xl px-6 py-6 sm:px-10 sm:py-7">
            <div className="grid grid-cols-2 gap-6 sm:grid-cols-4 sm:gap-8">
              {stats.map((s) => (
                <div key={s.label} className="text-center">
                  <p
                    className="text-2xl font-bold sm:text-3xl"
                    style={{ color: "#00D9FF" }}
                  >
                    {s.value}
                  </p>
                  <p
                    className="mt-1 text-xs font-medium uppercase tracking-wider sm:text-sm"
                    style={{ color: "#8899B4" }}
                  >
                    {s.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Trusted logos */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 sm:gap-x-12">
            <span
              className="text-xs font-medium uppercase tracking-widest"
              style={{ color: "#5A6A82" }}
            >
              Trusted by
            </span>
            {trustedLogos.map((name) => (
              <span
                key={name}
                className="hero-trusted-logo text-sm font-medium sm:text-[15px]"
                style={{ color: "#4A5B73" }}
              >
                {name}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
