"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { navLinks } from "@/data/navigation";
import { siteConfig, getContactHref } from "@/data/site";
import { Button } from "@/components/ui/Button";
import { motionEase } from "@/lib/motion";
import { cn } from "@/lib/utils";

const MotionLink = motion.create(Link);

function NavLink({
  href,
  label,
  active,
  dark = false,
  onClick,
}: {
  href: string;
  label: string;
  active: boolean;
  dark?: boolean;
  onClick?: () => void;
}) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <MotionLink
      href={href}
      onClick={onClick}
      className={cn(
        "relative rounded-full px-4 py-2 text-sm font-medium transition-colors duration-300",
        dark
          ? active ? "text-white" : "text-white/70 hover:text-white"
          : active ? "text-white" : "text-slate-600 hover:text-slate-900"
      )}
      whileHover={
        prefersReducedMotion
          ? undefined
          : {
              boxShadow: active
                ? "0 0 20px rgba(6, 182, 212, 0.35)"
                : "0 0 18px rgba(6, 182, 212, 0.12)",
            }
      }
      whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
      transition={{ duration: 0.25, ease: motionEase }}
    >
      {active && (
        <motion.span
          layoutId="navbar-active-pill"
          className={cn(
            "absolute inset-0 rounded-full shadow-md",
            dark
              ? "bg-white/10 shadow-white/5"
              : "bg-slate-900 shadow-slate-900/20"
          )}
          transition={{ type: "spring", stiffness: 380, damping: 30 }}
        />
      )}
      <span className="relative z-10">{label}</span>
    </MotionLink>
  );
}

function MobileNavLink({
  href,
  label,
  active,
  dark = false,
  onClick,
}: {
  href: string;
  label: string;
  active: boolean;
  dark?: boolean;
  onClick?: () => void;
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={cn(
        "rounded-lg px-4 py-3 text-sm font-medium transition-all duration-300",
        dark
          ? active
            ? "bg-white/10 text-white shadow-md shadow-black/15"
            : "text-white/70 hover:bg-white/5 hover:text-white"
          : active
            ? "bg-slate-900 text-white shadow-md shadow-slate-900/15"
            : "text-slate-700 hover:bg-slate-100 hover:shadow-sm"
      )}
    >
      {label}
    </Link>
  );
}

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const contactHref = getContactHref(pathname);
  const prefersReducedMotion = useReducedMotion();
  const isHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  /* Navbar style depends on page + scroll state */
  const heroTransparent = isHome && !scrolled;

  return (
    <motion.header
      className={cn(
        "z-50 transition-colors duration-500",
        isHome
          ? "fixed top-0 left-0 right-0"
          : "sticky top-0",
        heroTransparent
          ? "bg-transparent border-b border-transparent"
          : isHome
            ? "bg-[#0a1628]/80 backdrop-blur-xl border-b border-white/10 shadow-lg shadow-black/20"
            : "bg-white/90 backdrop-blur-md border-b"
      )}
      animate={
        prefersReducedMotion
          ? { borderColor: "rgba(226, 232, 240, 0.8)" }
          : heroTransparent
            ? {
                borderColor: "rgba(255, 255, 255, 0)",
                boxShadow: "0 0 0 rgba(0, 0, 0, 0)",
              }
            : isHome
              ? {
                  borderColor: "rgba(255, 255, 255, 0.1)",
                  boxShadow: "0 8px 32px -8px rgba(0, 0, 0, 0.3)",
                }
              : {
                  borderColor: scrolled
                    ? "rgba(226, 232, 240, 0.95)"
                    : "rgba(226, 232, 240, 0.55)",
                  boxShadow: scrolled
                    ? "0 8px 32px -8px rgba(15, 23, 42, 0.12), 0 0 1px rgba(6, 182, 212, 0.08)"
                    : "0 0 0 rgba(0, 0, 0, 0)",
                }
      }
      transition={{ duration: 0.35, ease: motionEase }}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <MotionLink
          href="/"
          className={cn(
            "text-xl font-bold tracking-tight transition-colors duration-300",
            isHome
              ? "text-white hover:text-cyan-400"
              : "text-slate-900 hover:text-cyan-600"
          )}
          whileHover={prefersReducedMotion ? undefined : { scale: 1.02 }}
          whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
          transition={{ duration: 0.2, ease: motionEase }}
        >
          {siteConfig.name}
        </MotionLink>

        <div className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.href}
              href={link.href}
              label={link.label}
              active={isActive(link.href)}
              dark={isHome}
            />
          ))}
        </div>

        <div className="hidden lg:block">
          <Button href={contactHref} size="sm">Get Started</Button>
        </div>

        <motion.button
          type="button"
          className={cn("rounded-lg p-2 lg:hidden", isHome ? "text-white" : "text-slate-700")}
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          whileTap={prefersReducedMotion ? undefined : { scale: 0.92 }}
          transition={{ duration: 0.15 }}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </motion.button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: motionEase }}
            className={cn(
              "border-t lg:hidden",
              isHome
                ? "border-white/10 bg-[#0a1628]/95 backdrop-blur-xl"
                : "border-slate-200 bg-white"
            )}
          >
            <div className="flex flex-col gap-1 px-4 py-4">
              {navLinks.map((link) => (
                <MobileNavLink
                  key={link.href}
                  href={link.href}
                  label={link.label}
                  active={isActive(link.href)}
                  dark={isHome}
                  onClick={() => setOpen(false)}
                />
              ))}
              <Button href={contactHref} className="mt-2 w-full">
                Get Started
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
