"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { faqs } from "@/data/faqs";
import { AnimatedSection } from "@/components/ui/AnimatedSection";

export function FaqAccordion() {
  const [openId, setOpenId] = useState<string | null>(faqs[0]?.id ?? null);

  return (
  <>
    <AnimatedSection>
      <p className="mb-10 text-center text-lg text-slate-600">
        Common questions about our AI, Database MCP, and enterprise data services.
      </p>
    </AnimatedSection>

    <div className="space-y-3">
      {faqs.map((faq, i) => (
        <AnimatedSection key={faq.id} delay={i * 0.05}>
          <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
            <button
              type="button"
              onClick={() => setOpenId(openId === faq.id ? null : faq.id)}
              className="flex w-full items-center justify-between gap-4 p-5 text-left font-medium text-slate-900 hover:bg-slate-50 transition-colors"
              aria-expanded={openId === faq.id}
            >
              {faq.question}
              <ChevronDown
                className={`h-5 w-5 shrink-0 text-slate-400 transition-transform ${
                  openId === faq.id ? "rotate-180" : ""
                }`}
              />
            </button>
            <AnimatePresence>
              {openId === faq.id && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="border-t border-slate-100 px-5 pb-5 pt-3 text-slate-600 leading-relaxed">
                    {faq.answer}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </AnimatedSection>
      ))}
    </div>
  </>
  );
}
