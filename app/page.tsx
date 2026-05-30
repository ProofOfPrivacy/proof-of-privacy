import Link from "next/link";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Ripple } from "@/components/Ripple";
import { PartnerGrid } from "@/components/PartnerGrid";
import { APPLY_URL } from "@/lib/config";

export default function Home() {
  return (
    <div className="bg-proof-black text-proof-cream min-h-screen">
      <Nav variant="dark" />

      {/* HERO ─────────────────────────────────────────────────────── */}
      <section className="relative">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 pt-16 pb-8">
          <div className="flex items-center gap-3 mb-6">
            <span className="inline-block w-2 h-2 rounded-full bg-proof-coral animate-pulse" />
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-proof-cream/70">
              Applications Open · Cohort 1
            </span>
          </div>

          <Ripple variant="dark" className="h-[280px] sm:h-[340px] md:h-[420px]" />

          <h1 className="font-display font-black tracking-[-0.04em] leading-[0.88] mt-6 text-[18vw] sm:text-[14vw] md:text-[11rem] lg:text-[14rem]">
            PROOF<span className="text-proof-coral">.</span>
          </h1>

          <div className="grid md:grid-cols-3 gap-6 mt-6 text-sm font-mono text-proof-cream/80">
            <span>One proof. Infinite scale.</span>
            <span>Starknet Accelerator</span>
            <span className="md:text-right">starknet.io/proof</span>
          </div>
        </div>
      </section>

      {/* SIGNAL ─────────────────────────────────────────────────────── */}
      <section className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 py-24">
          <div className="grid md:grid-cols-12 gap-10 items-end">
            <div className="md:col-span-7">
              <p className="text-xs font-mono uppercase tracking-[0.2em] text-proof-cream/60 mb-6">
                The signal
              </p>
              <h2 className="font-display font-bold tracking-[-0.03em] leading-[1.05] text-4xl md:text-5xl lg:text-6xl">
                Proof turns selected founders into{" "}
                <span className="text-proof-coral">investable signals.</span>
              </h2>
            </div>
            <div className="md:col-span-5">
              <p className="text-lg text-proof-cream/75 leading-relaxed">
                Selection is the product. A founder who passes Proof carries a
                signal worth investor time, capital, and attention. We run a
                tight, high-intensity programme on Starknet — built to produce
                category-defining teams, not certificates.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href={APPLY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-proof-cream text-black font-semibold px-6 py-3 hover:bg-white transition-colors"
                >
                  Apply to Proof <span aria-hidden>→</span>
                </a>
                <Link
                  href="/privacy"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 text-proof-cream font-semibold px-6 py-3 hover:bg-white/5 transition-colors"
                >
                  Cohort 1: Proof of Privacy
                </Link>
              </div>
            </div>
          </div>

          {/* Stat strip */}
          <div className="grid grid-cols-2 md:grid-cols-4 mt-20 border-t border-white/10">
            {[
              { k: "12", v: "Weeks intensive" },
              { k: "13+", v: "Investor partners" },
              { k: "1", v: "Demo Week" },
              { k: "∞", v: "Network access" },
            ].map((s) => (
              <div
                key={s.v}
                className="py-10 px-2 border-r last:border-r-0 border-white/10"
              >
                <div className="font-display font-bold text-5xl md:text-6xl tracking-[-0.04em] leading-none">
                  {s.k}
                </div>
                <div className="mt-3 text-xs font-mono uppercase tracking-widest text-proof-cream/60">
                  {s.v}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROGRAMME ───────────────────────────────────────────────────── */}
      <section id="programme" className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 py-24">
          <div className="flex items-end justify-between flex-wrap gap-4 mb-14">
            <div>
              <p className="text-xs font-mono uppercase tracking-[0.2em] text-proof-cream/60 mb-4">
                The programme
              </p>
              <h2 className="font-display font-bold tracking-[-0.03em] text-4xl md:text-5xl leading-[1.05] max-w-2xl">
                An execution system, not a lecture series.
              </h2>
            </div>
            <p className="text-sm text-proof-cream/70 max-w-md">
              Each week is structured around one goal: remove the bottleneck
              between where you are and where you need to be. Ship. Validate.
              Fundraise.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-px bg-white/10">
            {PILLARS.map((p) => (
              <div key={p.title} className="bg-proof-black p-8 lg:p-10">
                <div className="text-xs font-mono uppercase tracking-widest text-proof-coral mb-6">
                  {p.kicker}
                </div>
                <h3 className="font-display font-bold text-2xl md:text-3xl tracking-tight leading-tight mb-4">
                  {p.title}
                </h3>
                <p className="text-proof-cream/70 text-sm leading-relaxed mb-6">
                  {p.body}
                </p>
                <ul className="space-y-2">
                  {p.tags.map((t) => (
                    <li
                      key={t}
                      className="text-xs font-mono text-proof-cream/60 flex items-center gap-2"
                    >
                      <span className="w-1 h-1 rounded-full bg-proof-coral" />
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Details strip */}
          <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-10">
            {DETAILS.map((d) => (
              <div key={d.label} className="border-t border-white/10 pt-5">
                <div className="text-xs font-mono uppercase tracking-widest text-proof-cream/60">
                  {d.label}
                </div>
                <div className="mt-2 font-display font-semibold text-lg">
                  {d.value}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INVESTOR NETWORK ─────────────────────────────────────────────── */}
      <section id="network" className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 py-24">
          <div className="grid md:grid-cols-12 gap-10 items-end mb-14">
            <div className="md:col-span-7">
              <p className="text-xs font-mono uppercase tracking-[0.2em] text-proof-cream/60 mb-4">
                The network
              </p>
              <h2 className="font-display font-bold tracking-[-0.03em] text-4xl md:text-5xl leading-[1.05]">
                A curated investor network paying attention to Starknet.
              </h2>
            </div>
            <p className="md:col-span-5 text-proof-cream/75">
              Low volume. High signal. Proof founders are introduced thesis-first
              — the right investor for the stage, vertical, and narrative, not a
              cold round-robin.
            </p>
          </div>
          <PartnerGrid variant="dark" />
        </div>
      </section>

      {/* COHORT 1 CTA ────────────────────────────────────────────────── */}
      <section className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 py-24">
          <div className="grid md:grid-cols-12 gap-10 items-center">
            <div className="md:col-span-7">
              <p className="text-xs font-mono uppercase tracking-[0.2em] text-proof-coral mb-4">
                Cohort 1 — now open
              </p>
              <h2 className="font-display font-bold tracking-[-0.03em] text-4xl md:text-5xl leading-[1.05]">
                Proof of Privacy.
              </h2>
              <p className="text-proof-cream/75 max-w-xl mt-5">
                The first Proof cohort focuses on ZK and privacy-preserving
                applications built on Starknet. Confidential payments,
                private identity, programmable disclosure — teams using Starknet
                where its STARK roots matter most.
              </p>
              <Link
                href="/privacy"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-proof-coral text-white font-semibold px-6 py-3 hover:opacity-90 transition-opacity"
              >
                Visit Proof of Privacy <span aria-hidden>→</span>
              </Link>
            </div>
            <div className="md:col-span-5">
              <Ripple variant="dark" className="h-[260px]" />
            </div>
          </div>
        </div>
      </section>

      {/* FAQ ─────────────────────────────────────────────────────────── */}
      <section id="faq" className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 py-24">
          <p className="text-xs font-mono uppercase tracking-[0.2em] text-proof-cream/60 mb-4">
            FAQ
          </p>
          <h2 className="font-display font-bold tracking-[-0.03em] text-4xl md:text-5xl leading-[1.05] mb-14">
            Questions, answered.
          </h2>
          <div className="divide-y divide-white/10 border-y border-white/10">
            {FAQ.map((f, i) => (
              <details key={i} className="group py-6 cursor-pointer">
                <summary className="flex items-center justify-between gap-6 list-none">
                  <span className="font-display font-semibold text-lg md:text-xl pr-8">
                    {f.q}
                  </span>
                  <span className="text-proof-coral text-2xl group-open:rotate-45 transition-transform">
                    +
                  </span>
                </summary>
                <p className="mt-4 text-proof-cream/75 leading-relaxed max-w-3xl">
                  {f.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA ───────────────────────────────────────────────────── */}
      <section className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 py-32 text-center">
          <p className="text-xs font-mono uppercase tracking-[0.2em] text-proof-cream/60 mb-6">
            One proof. Infinite scale.
          </p>
          <h2 className="font-display font-black tracking-[-0.04em] text-5xl md:text-7xl lg:text-8xl leading-[0.95] mb-10">
            Build on Starknet.
            <br />
            <span className="text-proof-coral">Built to last.</span>
          </h2>
          <a
            href={APPLY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-proof-cream text-black font-semibold px-8 py-4 text-lg hover:bg-white transition-colors"
          >
            Apply now <span aria-hidden>→</span>
          </a>
        </div>
      </section>

      <Footer variant="dark" />
    </div>
  );
}

const PILLARS = [
  {
    kicker: "01 · Ship",
    title: "Production-ready, fast.",
    body: "Build in weeks what most teams take quarters to do. Hard gates, AI-accelerated workflows, and weekly accountability force execution over polish.",
    tags: ["AI-powered dev", "Weekly gates", "Production focus"],
  },
  {
    kicker: "02 · Validate",
    title: "Real users. Real signals.",
    body: "ICP discovery and user interviews. Stop building for nobody. Define the ideal customer, talk to them, return with evidence rather than assumption.",
    tags: ["ICP discovery", "User interviews", "Market validation"],
  },
  {
    kicker: "03 · Fundraise",
    title: "Investor-ready from day one.",
    body: "Fundraising is a process. Pitches sharpened from week one, momentum narrative built in public, intros made thesis-first to our investor network.",
    tags: ["Pitch prep", "VC introductions", "Momentum narrative"],
  },
];

const DETAILS = [
  { label: "Duration", value: "12 weeks" },
  { label: "Format", value: "Remote-first, high-intensity" },
  { label: "Cohort", value: "Small & selective" },
  { label: "Demo", value: "IRL investor showcase" },
];

const FAQ = [
  {
    q: "Who should apply to Proof?",
    a: "Founders with a working product migrating to Starknet, and new or experienced founders building on Starknet from the ground up. We value speed, accountability, and the ability to talk to users. A sharp idea, a working product or strong MVP, and the appetite to move fast — that is the bar.",
  },
  {
    q: "What does the programme look like week to week?",
    a: "Each week has a single focus — shipping, validation, or fundraising readiness. A masterclass from a world-class operator or investor. A constraint discovery session to identify your single biggest bottleneck. An accountability check-in with hard gates. Remote-first, high-intensity, no coasting.",
  },
  {
    q: "Is there equity or funding involved?",
    a: "Details on any pre-seed investment will be announced with the official Cohort 1 launch. The goal of Proof is to make every founding team investable — either raising external capital from our network after the programme, or building real revenue without needing VC.",
  },
  {
    q: "Do I need to be building on Starknet already?",
    a: "Not necessarily, but you need a clear reason Starknet is the right home for your product. We work with teams migrating from other chains and teams starting fresh. By the end of the programme your product must be live and production-ready on Starknet.",
  },
  {
    q: "When does Cohort 1 — Proof of Privacy — start?",
    a: "Applications are open now and reviewed on a rolling basis. Cohort size is intentionally small. Visit the Proof of Privacy page for full details on the ZK and privacy focus, partner network, and programme calendar.",
  },
  {
    q: "How is Proof different from a typical accelerator?",
    a: "Most accelerators are education programmes with a demo day at the end. Proof is an execution system. We measure weekly constraints removed, users acquired, and capital raised — not decks submitted. What most programmes take six months to deliver, we expect in six weeks.",
  },
];
