import Link from "next/link";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { RippleSurface } from "@/components/Ripple";
import { PartnerGrid } from "@/components/PartnerGrid";
import { APPLY_URL_PRIVACY } from "@/lib/config";

export const metadata = {
  title: "Proof of Privacy — Cohort 1 · Proof.",
  description:
    "The first Proof cohort. ZK and privacy-preserving applications on Starknet.",
};

export default function PrivacyPage() {
  return (
    <div data-theme="privacy" className="bg-proof-cream text-black min-h-screen">
      <Nav
        variant="light"
        programLabel="Cohort 1"
        applyHref={APPLY_URL_PRIVACY}
        links={[
          { label: "Programme", href: "#programme" },
          { label: "Network", href: "#network" },
          { label: "Apply", href: "#apply" },
          { label: "Proof", href: "/" },
        ]}
      />

      {/* HERO ─────────────────────────────────────────────────────── */}
      <section>
        <div className="mx-auto max-w-7xl px-6 lg:px-10 pt-16 pb-12">
          <div className="grid lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3 mb-8">
                <span className="w-2.5 h-2.5 rounded-full bg-proof-coral" />
                <span className="text-xs font-mono uppercase tracking-[0.2em] text-black/70">
                  A Proof programme · Cohort 1
                </span>
              </div>

              <h1 className="font-display font-bold tracking-[-0.035em] leading-[0.95] text-5xl sm:text-6xl md:text-7xl lg:text-[6.5rem]">
                Proof of
                <br />
                <span className="text-proof-coral">Privacy.</span>
              </h1>

              <p className="mt-8 text-lg md:text-xl text-black/70 max-w-xl leading-relaxed">
                The first Proof cohort. A focused programme for founders
                building ZK and privacy-preserving applications on Starknet —
                where STARKs matter most.
              </p>

              <div className="mt-10 flex flex-wrap gap-4">
                <a
                  href={APPLY_URL_PRIVACY}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-black text-proof-cream font-semibold px-6 py-3 hover:bg-black/85 transition-colors"
                >
                  Apply to Cohort 1 <span aria-hidden>→</span>
                </a>
                <a
                  href="#programme"
                  className="inline-flex items-center gap-2 rounded-full border border-black/15 text-black font-semibold px-6 py-3 hover:bg-black/5 transition-colors"
                >
                  See the programme
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <RippleSurface
                variant="light"
                className="h-[260px] sm:h-[320px] md:h-[380px] lg:h-[440px] border border-black/5 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.25)]"
              />
            </div>
          </div>

          {/* Sub-strip */}
          <div className="grid grid-cols-2 md:grid-cols-4 mt-20 border-t border-black/10">
            {[
              { k: "12", v: "Weeks" },
              { k: "ZK", v: "Privacy-first focus" },
              { k: "13+", v: "Investor partners" },
              { k: "1", v: "Demo Week" },
            ].map((s) => (
              <div
                key={s.v}
                className="py-8 px-2 border-r last:border-r-0 border-black/10"
              >
                <div className="font-display font-bold text-4xl md:text-5xl tracking-[-0.04em] leading-none">
                  {s.k}
                </div>
                <div className="mt-3 text-xs font-mono uppercase tracking-widest text-black/60">
                  {s.v}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROGRAMME ───────────────────────────────────────────────────── */}
      <section
        id="programme"
        className="border-t border-black/10 bg-proof-light-green/40"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-10 py-24">
          <div className="grid lg:grid-cols-12 gap-10 mb-14">
            <div className="lg:col-span-5">
              <p className="text-xs font-mono uppercase tracking-[0.2em] text-black/60 mb-4">
                The programme
              </p>
              <h2 className="font-display font-bold tracking-[-0.03em] text-4xl md:text-5xl leading-[1.05]">
                Built for builders of private systems.
              </h2>
            </div>
            <div className="lg:col-span-7 self-end">
              <p className="text-black/75 text-lg leading-relaxed">
                A 12-week intensive. Each week is structured around removing the
                single biggest constraint between your team and a credible, live,
                privacy-preserving product on Starknet — backed by a curated
                investor network.
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-px bg-black/8">
            {PROGRAMME.map((p) => (
              <div key={p.title} className="bg-proof-cream p-8 lg:p-10">
                <div className="text-xs font-mono uppercase tracking-widest text-proof-coral mb-6">
                  {p.kicker}
                </div>
                <h3 className="font-display font-bold text-2xl md:text-3xl tracking-tight leading-tight mb-4">
                  {p.title}
                </h3>
                <p className="text-black/70 text-sm leading-relaxed">
                  {p.body}
                </p>
              </div>
            ))}
          </div>

          {/* Who we're looking for */}
          <div className="mt-20 grid md:grid-cols-2 gap-px bg-black/8">
            {WHO.map((w) => (
              <div key={w.title} className="bg-proof-cream p-8 lg:p-10">
                <div className="text-xs font-mono uppercase tracking-widest text-black/55 mb-4">
                  {w.kicker}
                </div>
                <h3 className="font-display font-bold text-2xl md:text-3xl tracking-tight leading-tight mb-3">
                  {w.title}
                </h3>
                <p className="text-black/70 text-sm leading-relaxed">{w.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INVESTOR NETWORK ─────────────────────────────────────────────── */}
      <section id="network" className="border-t border-black/10">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 py-24">
          <div className="grid lg:grid-cols-12 gap-10 mb-14 items-end">
            <div className="lg:col-span-7">
              <p className="text-xs font-mono uppercase tracking-[0.2em] text-black/60 mb-4">
                The network
              </p>
              <h2 className="font-display font-bold tracking-[-0.03em] text-4xl md:text-5xl leading-[1.05]">
                Investors paying attention to Starknet.
              </h2>
            </div>
            <p className="lg:col-span-5 text-black/70">
              Cohort 1 founders are introduced thesis-first to a curated group
              of funds with active interest in ZK, privacy-preserving primitives,
              and the next wave of credible-on-chain consumer products.
            </p>
          </div>
          <PartnerGrid variant="light" />
        </div>
      </section>

      {/* APPLY ────────────────────────────────────────────────────────── */}
      <section
        id="apply"
        className="border-t border-black/10"
        style={{
          background:
            "linear-gradient(180deg, var(--proof-cream) 0%, var(--proof-light-green) 100%)",
        }}
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-10 py-28 text-center">
          <p className="text-xs font-mono uppercase tracking-[0.2em] text-black/60 mb-5">
            Call for applications
          </p>
          <h2 className="font-display font-black tracking-[-0.04em] text-5xl md:text-7xl leading-[0.95] mb-8">
            Build the privacy
            <br />
            layer of the chain.
          </h2>
          <p className="max-w-2xl mx-auto text-black/75 text-lg mb-10">
            Applications are open for Proof of Privacy, Cohort 1. We review on a
            rolling basis. Cohort size is intentionally small — every team gets
            the attention it deserves.
          </p>
          <a
            href={APPLY_URL_PRIVACY}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-black text-proof-cream font-semibold px-8 py-4 text-lg hover:bg-black/85 transition-colors"
          >
            Open application <span aria-hidden>→</span>
          </a>
          <p className="mt-8 text-xs font-mono uppercase tracking-widest text-black/55">
            Not sure if you qualify? Apply anyway — every application is reviewed.
          </p>
          <div className="mt-16">
            <Link
              href="/"
              className="text-sm font-mono uppercase tracking-widest text-black/60 hover:text-black"
            >
              ← Back to Proof.
            </Link>
          </div>
        </div>
      </section>

      <Footer variant="light" />
    </div>
  );
}

const PROGRAMME = [
  {
    kicker: "01 · Build",
    title: "ZK-native shipping.",
    body: "Hard deadlines and AI-accelerated workflows to take a privacy primitive from prototype to production on Starknet in weeks, not quarters.",
  },
  {
    kicker: "02 · Validate",
    title: "Users over assumptions.",
    body: "Find the audience that actually needs privacy — regulated builders, confidential payments, private identity, on-chain disclosure. Interviews, not surveys.",
  },
  {
    kicker: "03 · Fundraise",
    title: "A clear path to capital.",
    body: "Thesis-aligned investor introductions. A sharpened pitch and momentum narrative. Demo Week in front of funds already paying attention to Starknet.",
  },
];

const WHO = [
  {
    kicker: "Profile 01",
    title: "Building on Starknet from day one.",
    body: "A new or experienced founding team with a privacy thesis worth backing — confidential payments, private identity, programmable disclosure, ZK-secured data infrastructure. STARK-native by design.",
  },
  {
    kicker: "Profile 02",
    title: "Migrating to a privacy-capable home.",
    body: "An existing product with initial traction looking for a chain whose cryptographic guarantees fit the use case. We help you migrate cleanly and re-position the product for a ZK-aware audience.",
  },
];
