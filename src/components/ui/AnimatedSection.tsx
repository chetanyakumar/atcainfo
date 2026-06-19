"use client";

import { type ReactNode } from "react";
import { motion } from "framer-motion";
import { fadeInUp, fadeTransition, defaultViewport } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface AnimatedSectionProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export function AnimatedSection({
  children,
  className,
  delay = 0,
}: AnimatedSectionProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={defaultViewport}
      variants={fadeInUp}
      transition={fadeTransition(delay)}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}
