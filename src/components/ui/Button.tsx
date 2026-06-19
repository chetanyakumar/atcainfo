"use client";

import { forwardRef } from "react";
import Link from "next/link";
import { motion, useReducedMotion, type HTMLMotionProps } from "framer-motion";
import { motionEase } from "@/lib/motion";
import { cn } from "@/lib/utils";

const MotionLink = motion.create(Link);

type Variant = "primary" | "secondary" | "outline" | "ghost";
type Size = "sm" | "md" | "lg";

type ButtonProps = Omit<HTMLMotionProps<"button">, "ref"> & {
  variant?: Variant;
  size?: Size;
  href?: string;
};

const variants: Record<Variant, string> = {
  primary:
    "bg-cyan-500 text-white shadow-lg shadow-cyan-500/25 hover:bg-cyan-400",
  secondary:
    "bg-slate-800 text-white shadow-lg shadow-slate-900/20 hover:bg-slate-700",
  outline:
    "border-2 border-cyan-500 text-cyan-600 hover:bg-cyan-50 bg-white",
  ghost: "text-slate-700 hover:bg-slate-100",
};

const hoverGlow: Record<Variant, { boxShadow: string }> = {
  primary: {
    boxShadow:
      "0 12px 28px -8px rgba(6, 182, 212, 0.55), 0 0 20px rgba(6, 182, 212, 0.35)",
  },
  secondary: {
    boxShadow:
      "0 12px 28px -8px rgba(15, 23, 42, 0.35), 0 0 16px rgba(15, 23, 42, 0.12)",
  },
  outline: {
    boxShadow:
      "0 8px 24px -8px rgba(6, 182, 212, 0.3), 0 0 16px rgba(6, 182, 212, 0.15)",
  },
  ghost: { boxShadow: "0 4px 12px -4px rgba(15, 23, 42, 0.08)" },
};

const sizes: Record<Size, string> = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-2.5 text-sm",
  lg: "px-8 py-3.5 text-base",
};

const motionTransition = { duration: 0.28, ease: motionEase };

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", href, children, ...props }, ref) => {
    const prefersReducedMotion = useReducedMotion();

    const hoverMotion = prefersReducedMotion
      ? { y: -1 }
      : { y: -3, scale: 1.02, ...hoverGlow[variant] };

    const tapMotion = prefersReducedMotion ? {} : { y: 0, scale: 0.98 };

    const classes = cn(
      "inline-flex items-center justify-center gap-2 rounded-full font-semibold",
      "transition-colors duration-300",
      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:ring-offset-2",
      "disabled:opacity-50 disabled:pointer-events-none",
      variants[variant],
      sizes[size],
      className
    );

    if (href) {
      return (
        <MotionLink
          href={href}
          className={classes}
          whileHover={hoverMotion}
          whileTap={tapMotion}
          transition={motionTransition}
        >
          {children}
        </MotionLink>
      );
    }

    return (
      <motion.button
        ref={ref}
        className={classes}
        whileHover={hoverMotion}
        whileTap={tapMotion}
        transition={motionTransition}
        {...props}
      >
        {children}
      </motion.button>
    );
  }
);

Button.displayName = "Button";
