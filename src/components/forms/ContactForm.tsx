"use client";

import { useState, FormEvent, type ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, AlertCircle } from "lucide-react";
import {
  isValidEmail,
  isValidPhone,
  isNonEmpty,
} from "@/lib/validation";
import { submitContactForm } from "@/lib/form-submissions";
import { Button } from "@/components/ui/Button";
import {
  fadeInUp,
  staggerContainer,
  defaultViewport,
  fadeTransition,
  motionEase,
} from "@/lib/motion";

interface FormData {
  name: string;
  email: string;
  phone: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
}

const inputBaseClass =
  "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 placeholder:text-slate-400 transition-all duration-300 ease-out focus:border-cyan-500 focus:outline-none";

function AnimatedField({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div variants={fadeInUp} transition={fadeTransition()} className={className}>
      {children}
    </motion.div>
  );
}

function AnimatedInput({
  id,
  type,
  value,
  onChange,
  placeholder,
  rows,
}: {
  id: string;
  type?: string;
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  rows?: number;
}) {
  const sharedProps = {
    id,
    value,
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      onChange(e.target.value),
    placeholder,
    className: inputBaseClass,
    whileFocus: {
      boxShadow:
        "0 0 0 3px rgba(6, 182, 212, 0.22), 0 0 20px rgba(6, 182, 212, 0.14)",
      borderColor: "#06b6d4",
    },
    transition: { duration: 0.25, ease: motionEase },
  };

  if (rows) {
    return <motion.textarea rows={rows} {...sharedProps} />;
  }

  return <motion.input type={type ?? "text"} {...sharedProps} />;
}

export function ContactForm() {
  const [form, setForm] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [success, setSuccess] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [loading, setLoading] = useState(false);

  const validate = (): FormErrors => {
    const newErrors: FormErrors = {};
    if (!isNonEmpty(form.name)) newErrors.name = "Please enter your name.";
    if (!form.email.trim()) newErrors.email = "Please enter your email.";
    else if (!isValidEmail(form.email))
      newErrors.email = "Please enter a valid email address.";
    if (!form.phone.trim()) newErrors.phone = "Please enter your phone number.";
    else if (!isValidPhone(form.phone))
      newErrors.phone = "Please enter a valid phone number (10–15 digits).";
    if (!isNonEmpty(form.message, 10))
      newErrors.message = "Message must be at least 10 characters.";
    return newErrors;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSuccess(false);
    setSubmitError("");
    const newErrors = validate();
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    setLoading(true);
    try {
      await submitContactForm(form);
      setSuccess(true);
      setForm({ name: "", email: "", phone: "", message: "" });
    } catch {
      setSubmitError(
        "Something went wrong. Please try again or email us at support@atcainfo.com."
      );
    } finally {
      setLoading(false);
    }
  };

  const updateField = (field: keyof FormData, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
    setSuccess(false);
    setSubmitError("");
  };

  return (
    <motion.form
      onSubmit={handleSubmit}
      className="space-y-5"
      noValidate
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={defaultViewport}
      transition={{ duration: 0.6, ease: motionEase }}
    >
      <motion.div
        className="grid gap-5 sm:grid-cols-2"
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={defaultViewport}
      >
        <AnimatedField>
          <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-slate-700">
            Name
          </label>
          <AnimatedInput
            id="name"
            value={form.name}
            onChange={(v) => updateField("name", v)}
            placeholder="Your name"
          />
          {errors.name && (
            <p className="mt-1 text-sm text-red-600" role="alert">{errors.name}</p>
          )}
        </AnimatedField>

        <AnimatedField>
          <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-slate-700">
            Email
          </label>
          <AnimatedInput
            id="email"
            type="email"
            value={form.email}
            onChange={(v) => updateField("email", v)}
            placeholder="your@email.com"
          />
          {errors.email && (
            <p className="mt-1 text-sm text-red-600" role="alert">{errors.email}</p>
          )}
        </AnimatedField>
      </motion.div>

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={defaultViewport}
        className="space-y-5"
      >
        <AnimatedField>
          <label htmlFor="phone" className="mb-1.5 block text-sm font-medium text-slate-700">
            Phone
          </label>
          <AnimatedInput
            id="phone"
            type="tel"
            value={form.phone}
            onChange={(v) => updateField("phone", v)}
            placeholder="Your phone number"
          />
          {errors.phone && (
            <p className="mt-1 text-sm text-red-600" role="alert">{errors.phone}</p>
          )}
        </AnimatedField>

        <AnimatedField>
          <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-slate-700">
            Message
          </label>
          <AnimatedInput
            id="message"
            rows={5}
            value={form.message}
            onChange={(v) => updateField("message", v)}
            placeholder="Tell us about your project..."
          />
          {errors.message && (
            <p className="mt-1 text-sm text-red-600" role="alert">{errors.message}</p>
          )}
        </AnimatedField>
      </motion.div>

      <AnimatePresence mode="wait">
        {success && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: motionEase }}
            className="flex items-start gap-2 rounded-xl bg-emerald-50 p-4 text-emerald-800"
            role="status"
          >
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" />
            <p className="text-sm">
              Thank you! Your message has been sent successfully. We&apos;ll get back to you shortly.
            </p>
          </motion.div>
        )}

        {submitError && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: motionEase }}
            className="flex items-start gap-2 rounded-xl bg-red-50 p-4 text-red-800"
            role="alert"
          >
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
            <p className="text-sm">{submitError}</p>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={defaultViewport}
        transition={fadeTransition(0.2, 0.5)}
      >
        <Button type="submit" size="lg" className="w-full" disabled={loading}>
          {loading ? "Sending..." : "Send Message"}
        </Button>
      </motion.div>
    </motion.form>
  );
}
