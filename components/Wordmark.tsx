import Link from "next/link";

type Props = {
  href?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
};

/**
 * The PROOF. wordmark. Renders inline with the period as a coloured dot to
 * preserve the brand motif (the period is the source of the ripple).
 */
export function Wordmark({ href = "/", size = "md", className = "" }: Props) {
  const sizes: Record<NonNullable<Props["size"]>, string> = {
    sm: "text-xl tracking-[-0.02em]",
    md: "text-2xl tracking-[-0.02em]",
    lg: "text-3xl tracking-[-0.02em]",
  };

  const body = (
    <span
      className={`font-display font-extrabold leading-none ${sizes[size]} ${className}`}
    >
      PROOF<span className="text-proof-coral">.</span>
    </span>
  );

  if (!href) return body;
  return (
    <Link href={href} aria-label="Proof — home" className="inline-block">
      {body}
    </Link>
  );
}
