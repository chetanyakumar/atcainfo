"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  portfolioProjects,
  portfolioFilters,
} from "@/data/portfolio";
import { InteractiveCardLink } from "@/components/ui/InteractiveCard";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface PortfolioProps {
  limit?: number;
}

export function Portfolio({ limit }: PortfolioProps) {
  const [filter, setFilter] = useState<string>("all");

  const filtered =
    filter === "all"
      ? portfolioProjects
      : portfolioProjects.filter((p) => p.category === filter);

  const displayed = limit ? filtered.slice(0, limit) : filtered;

  return (
    <section className="py-16 sm:py-24 bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Our Portfolio"
          title="Featured Enterprise Projects"
          description="Real-world case studies across AI, MCP integrations, and data migrations."
        />

        {!limit && (
          <div className="mb-10 flex flex-wrap justify-center gap-2">
            {portfolioFilters.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                className={`rounded-full px-5 py-2 text-sm font-medium transition-all duration-300 ${
                  filter === f.id
                    ? "bg-slate-900 text-white shadow-lg"
                    : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        )}

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {displayed.map((project, i) => (
            <InteractiveCardLink
              key={project.slug}
              href={`/portfolio/${project.slug}`}
              delay={i * 0.08}
              className="group overflow-hidden"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-slate-900/0 transition-colors duration-300 group-hover:bg-slate-900/20" />
                <div className="absolute right-4 top-4 rounded-full bg-white/90 p-2 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <ArrowUpRight className="h-5 w-5 text-slate-900" />
                </div>
              </div>
              <div className="p-6">
                <p className="mb-2 text-sm font-semibold text-cyan-600">
                  {project.categoryLabel}
                </p>
                <h3 className="font-semibold text-slate-900 leading-snug transition-colors duration-300 group-hover:text-cyan-600">
                  {project.title}
                </h3>
              </div>
            </InteractiveCardLink>
          ))}
        </div>

        {limit && (
          <div className="mt-10 text-center">
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition-colors duration-300 hover:bg-slate-800"
            >
              View All Projects
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
