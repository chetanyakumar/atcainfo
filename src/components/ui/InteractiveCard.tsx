"use client";

import { type ReactNode } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  fadeInUp,
  defaultViewport,
  fadeTransition,
} from "@/lib/motion";
import { cn } from "@/lib/utils";

const MotionLink = motion.create(Link);

interface InteractiveCardProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

/**
 * Scroll-reveal card with hover lift, 3D tilt, and cyan glow border.
 */
export function InteractiveCard({
  children,
  className,
  delay = 0,
}: InteractiveCardProps) {
  const prefersReducedMotion = useReducedMotion();

  const hoverMotion = prefersReducedMotion
    ? { y: -4, scale: 1.01 }
    : {
        y: -10,
        rotateX: 6,
        rotateY: -6,
        scale: 1.02,
        borderColor: "rgba(6, 182, 212, 0.55)",
        boxShadow:
          "0 24px 48px -14px rgba(6, 182, 212, 0.28), 0 0 24px rgba(6, 182, 212, 0.14)",
      };

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={defaultViewport}
      variants={fadeInUp}
      transition={fadeTransition(delay, 0.55)}
      whileHover={hoverMotion}
      style={{
        transformPerspective: 1200,
        transformStyle: "preserve-3d",
        borderColor: "rgb(226 232 240)",
      }}
      className={cn(
        "rounded-2xl border bg-white shadow-sm",
        "transition-[border-color,box-shadow] duration-300 ease-out",
        className
      )}
    >
      {children}
    </motion.div>
  );
}

interface InteractiveCardLinkProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  href: string;
}

/** Portfolio-style card — motion wrapper around Next.js Link */
export function InteractiveCardLink({
  children,
  className,
  delay = 0,
  href,
}: InteractiveCardLinkProps) {
  const prefersReducedMotion = useReducedMotion();

  const hoverMotion = prefersReducedMotion
    ? { y: -4, scale: 1.01 }
    : {
        y: -10,
        rotateX: 5,
        rotateY: -5,
        scale: 1.02,
        borderColor: "rgba(6, 182, 212, 0.55)",
        boxShadow:
          "0 24px 48px -14px rgba(6, 182, 212, 0.28), 0 0 24px rgba(6, 182, 212, 0.14)",
      };

  return (
    <MotionLink
      href={href}
      initial="hidden"
      whileInView="visible"
      viewport={defaultViewport}
      variants={fadeInUp}
      transition={fadeTransition(delay, 0.55)}
      whileHover={hoverMotion}
      style={{
        transformPerspective: 1200,
        transformStyle: "preserve-3d",
        borderColor: "rgb(226 232 240)",
      }}
      className={cn(
        "block rounded-2xl border bg-white shadow-sm",
        "transition-[border-color,box-shadow] duration-300 ease-out",
        className
      )}
    >
      {children}
    </MotionLink>
  );
}
