import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { services } from "@/data/services";
import { InteractiveCard } from "@/components/ui/InteractiveCard";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface ServicesProps {
  showAll?: boolean;
}

export function Services({ showAll = false }: ServicesProps) {
  const displayed = showAll ? services : services.slice(0, 6);

  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Our Services"
          title="What Solutions We Provide"
          description="End-to-end enterprise AI and data infrastructure services tailored to your business."
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {displayed.map((service, i) => (
            <InteractiveCard
              key={service.id}
              delay={i * 0.08}
              className="group flex h-full flex-col p-8"
            >
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-slate-900 text-cyan-400 transition-colors duration-300 group-hover:bg-cyan-500 group-hover:text-white">
                <service.icon className="h-7 w-7" />
              </div>
              <h3 className="mb-3 text-lg font-semibold text-slate-900">
                {service.title}
              </h3>
              <p className="mb-6 flex-grow text-sm leading-relaxed text-slate-600">
                {service.description}
              </p>
              <Link
                href={`/contact?service=${service.id}`}
                className="inline-flex items-center gap-1 text-sm font-semibold text-cyan-600 transition-colors duration-300 hover:text-cyan-500"
              >
                Learn more
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </InteractiveCard>
          ))}
        </div>
      </div>
    </section>
  );
}
