"use client";

import { type ReactNode } from "react";
import { motion, type HTMLMotionProps } from "framer-motion";
import { scaleIn, fadeTransition } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface ScaleInProps extends HTMLMotionProps<"div"> {
  children: ReactNode;
  delay?: number;
}

export function ScaleIn({ children, className, delay = 0, ...props }: ScaleInProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      variants={scaleIn}
      transition={fadeTransition(delay, 0.6)}
      className={cn(className)}
      {...props}
    >
      {children}
    </motion.div>
  );
}
