import { ContactForm } from "@/components/forms/ContactForm";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface ContactSectionProps {
  /** kept for backwards compat — always renders centered now */
  layout?: "split" | "centered";
}

export function ContactSection({ layout: _layout }: ContactSectionProps) {
  void _layout;

  return (
    <section id="contact" className="bg-slate-50 py-16 sm:py-20">
      <div className="mx-auto flex w-full max-w-4xl flex-col items-center justify-center px-4 sm:px-6 lg:px-8">
        {/* ─── Heading ─── */}
        <div className="w-full text-center">
          <SectionHeading
            eyebrow="Contact Us"
            title="Let's Build Something Intelligent Together"
            description="Tell us about your project and we'll respond within one business day."
            className="mb-10 md:mb-14"
          />
        </div>

        {/* ─── Form card ─── */}
        <div className="contact-form-card w-full rounded-3xl border border-slate-200/80 bg-white/80 p-8 shadow-xl shadow-slate-900/[0.04] backdrop-blur-md sm:p-10 md:p-12">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
