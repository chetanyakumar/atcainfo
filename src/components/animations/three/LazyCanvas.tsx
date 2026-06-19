"use client";

import dynamic from "next/dynamic";
import type { ComponentType } from "react";
import { CanvasLoader } from "./CanvasLoader";
import { cn } from "@/lib/utils";

/**
 * Lazy-load a Three.js scene component (no SSR).
 * Usage: const LazyScene = lazyThreeScene(() => import("./scenes/MyScene"), "MyScene");
 */
export function lazyThreeScene<P extends object = object>(
  loader: () => Promise<Record<string, ComponentType<P>>>,
  exportName: string
) {
  return dynamic(
    () => loader().then((mod) => mod[exportName]),
    { ssr: false, loading: () => <CanvasLoader /> }
  );
}

const HeroAmbientSceneLazy = dynamic(
  () => import("./scenes/HeroAmbientScene").then((m) => m.HeroAmbientScene),
  { ssr: false, loading: () => <CanvasLoader /> }
);

interface LazyHeroBackgroundProps {
  className?: string;
}

/** Hero particle background — lazy-loaded 3D canvas */
export function LazyHeroBackground({ className }: LazyHeroBackgroundProps) {
  return (
    <div className={cn("h-full w-full", className)}>
      <HeroAmbientSceneLazy />
    </div>
  );
}
