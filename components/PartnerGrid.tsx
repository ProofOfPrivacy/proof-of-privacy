import { PARTNERS } from "@/lib/config";
import { PartnerLogo } from "./PartnerLogo";

type Props = {
  variant?: "dark" | "light";
};

/**
 * Investor partner grid. Drop logo PNG/SVGs into `/public/partners/` named
 * `<slug>.png` matching the PARTNERS list in lib/config.ts. Missing logos
 * fall back to the partner's name rendered in Poppins so the page still
 * looks intentional before logos are added.
 */
export function PartnerGrid({ variant = "light" }: Props) {
  const tileBase =
    variant === "dark"
      ? "bg-white/[0.03] border-white/10 hover:border-white/30"
      : "bg-white border-black/8 hover:border-black/30";
  const labelTone = variant === "dark" ? "text-proof-cream" : "text-black";

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-px">
      {PARTNERS.map((p) => (
        <div
          key={p.slug}
          className={`group relative aspect-[3/2] flex items-center justify-center border ${tileBase} transition-colors`}
        >
          <PartnerLogo slug={p.slug} name={p.name} variant={variant} />
          <span
            className={`absolute bottom-2 left-3 right-3 text-[10px] font-mono uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity ${labelTone}`}
          >
            {p.name}
          </span>
        </div>
      ))}
      <div
        className={`aspect-[3/2] flex items-center justify-center border ${tileBase} text-xs font-mono uppercase tracking-widest ${labelTone}`}
      >
        + More to come
      </div>
    </div>
  );
}
