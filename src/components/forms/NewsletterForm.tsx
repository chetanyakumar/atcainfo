"use client";

import { useState, FormEvent } from "react";
import { Send, CheckCircle2, AlertCircle } from "lucide-react";
import { isValidEmail } from "@/lib/validation";
import { submitNewsletter } from "@/lib/form-submissions";

interface NewsletterFormProps {
  variant?: "inline" | "footer";
  className?: string;
}

export function NewsletterForm({ variant = "inline", className }: NewsletterFormProps) {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess(false);

    if (!email.trim()) {
      setError("Please enter your email address.");
      return;
    }
    if (!isValidEmail(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    setLoading(true);
    try {
      await submitNewsletter(email);
      setSuccess(true);
      setEmail("");
    } catch {
      setError("Subscription failed. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  const isFooter = variant === "footer";

  return (
    <div className={className}>
      <form onSubmit={handleSubmit} className="relative">
        <input
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            setError("");
            setSuccess(false);
          }}
          placeholder="Enter your email"
          className={`w-full rounded-full border-0 py-3 pl-5 pr-14 text-sm shadow-inner focus:outline-none focus:ring-2 focus:ring-cyan-400 ${
            isFooter
              ? "bg-white/10 text-white placeholder:text-slate-400"
              : "bg-white text-slate-900 placeholder:text-slate-400"
          }`}
          aria-label="Email for newsletter"
        />
        <button
          type="submit"
          disabled={loading}
          className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full p-2 text-cyan-500 transition-colors hover:bg-cyan-50 disabled:opacity-50"
          aria-label="Subscribe"
        >
          <Send className="h-5 w-5" />
        </button>
      </form>
      {error && (
        <p className="mt-2 flex items-center gap-1 text-sm text-red-400" role="alert">
          <AlertCircle className="h-4 w-4 shrink-0" />
          {error}
        </p>
      )}
      {success && (
        <p className="mt-2 flex items-center gap-1 text-sm text-emerald-400" role="status">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          Thank you! You&apos;ve been subscribed successfully.
        </p>
      )}
    </div>
  );
}
