import { Wordmark } from "./Wordmark";
import { SITE } from "@/lib/config";

type Props = {
  variant?: "dark" | "light";
};

export function Footer({ variant = "dark" }: Props) {
  const border = variant === "dark" ? "border-white/10" : "border-black/10";
  const muted = variant === "dark" ? "text-proof-cream/60" : "text-black/55";
  return (
    <footer className={`border-t ${border} mt-32`}>
      <div className="mx-auto max-w-7xl px-6 lg:px-10 py-14 grid gap-10 md:grid-cols-4">
        <div className="md:col-span-2 space-y-4">
          <Wordmark size="md" />
          <p className={`text-sm max-w-sm ${muted}`}>
            Proof turns selected founders into investable signals. A Starknet
            programme for the next generation of category-defining teams.
          </p>
        </div>
        <div className="space-y-3">
          <p className="text-xs font-mono tracking-widest uppercase">
            Programme
          </p>
          <ul className={`space-y-2 text-sm ${muted}`}>
            <li>
              <a href="#programme" className="hover:text-current">
                How it works
              </a>
            </li>
            <li>
              <a href="#network" className="hover:text-current">
                Investor network
              </a>
            </li>
            <li>
              <a href="/privacy" className="hover:text-current">
                Proof of Privacy
              </a>
            </li>
          </ul>
        </div>
        <div className="space-y-3">
          <p className="text-xs font-mono tracking-widest uppercase">Contact</p>
          <ul className={`space-y-2 text-sm ${muted}`}>
            <li>
              <a href={SITE.contact} className="hover:text-current">
                proof@starknet.io
              </a>
            </li>
            <li>
              <a
                href={SITE.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-current"
              >
                @Starknet
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div
        className={`border-t ${border} py-5 text-xs font-mono ${muted} flex flex-col sm:flex-row gap-2 items-center justify-between mx-auto max-w-7xl px-6 lg:px-10`}
      >
        <span>© {new Date().getFullYear()} Starknet Foundation</span>
        <span className="tracking-widest uppercase">
          One proof. Infinite scale.
        </span>
      </div>
    </footer>
  );
}
