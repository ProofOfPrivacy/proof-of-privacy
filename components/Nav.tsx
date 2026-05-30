"use client";

import Link from "next/link";
import { useState } from "react";
import { Wordmark } from "./Wordmark";
import { APPLY_URL } from "@/lib/config";

type Props = {
  variant?: "dark" | "light";
  links?: { label: string; href: string }[];
  applyHref?: string;
  programLabel?: string;
};

export function Nav({
  variant = "dark",
  links,
  applyHref = APPLY_URL,
  programLabel,
}: Props) {
  const [open, setOpen] = useState(false);
  const defaultLinks = [
    { label: "Programme", href: "#programme" },
    { label: "Network", href: "#network" },
    { label: "FAQ", href: "#faq" },
    { label: "Proof of Privacy", href: "/privacy" },
  ];
  const navLinks = links ?? defaultLinks;

  const borderTone = variant === "dark" ? "border-white/10" : "border-black/10";
  const linkTone =
    variant === "dark"
      ? "text-proof-cream/80 hover:text-proof-cream"
      : "text-black/70 hover:text-black";
  const ctaTone =
    variant === "dark"
      ? "bg-proof-cream text-black hover:bg-white"
      : "bg-black text-proof-cream hover:bg-black/85";

  return (
    <header
      className={`sticky top-0 z-50 backdrop-blur-md border-b ${borderTone}`}
      style={{
        background:
          variant === "dark" ? "rgba(0,0,0,0.7)" : "rgba(239,234,224,0.85)",
      }}
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Wordmark size="sm" />
          {programLabel && (
            <span
              className={`hidden sm:inline-block text-[11px] font-mono tracking-widest uppercase px-2 py-1 rounded-full border ${borderTone}`}
            >
              {programLabel}
            </span>
          )}
        </div>

        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`text-sm font-medium ${linkTone} transition-colors`}
            >
              {l.label}
            </Link>
          ))}
          <a
            href={applyHref}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-2 text-sm font-semibold rounded-full px-5 py-2 transition-colors ${ctaTone}`}
          >
            Apply <span aria-hidden>→</span>
          </a>
        </nav>

        <button
          aria-label="Menu"
          className={`md:hidden ${linkTone}`}
          onClick={() => setOpen(!open)}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path
              d="M3 6h18M3 12h18M3 18h18"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </div>

      {open && (
        <div className={`md:hidden border-t ${borderTone} px-6 py-4 space-y-3`}>
          {navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`block text-sm font-medium ${linkTone}`}
              onClick={() => setOpen(false)}
            >
              {l.label}
            </Link>
          ))}
          <a
            href={applyHref}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-2 text-sm font-semibold rounded-full px-5 py-2 ${ctaTone}`}
          >
            Apply <span aria-hidden>→</span>
          </a>
        </div>
      )}
    </header>
  );
}
