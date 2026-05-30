type RippleProps = {
  variant?: "dark" | "light";
  className?: string;
};

/**
 * The brand motif: a soft gradient ripple emanating outward from a coral dot.
 * Used as the hero background block.
 */
export function Ripple({ variant = "dark", className = "" }: RippleProps) {
  const ringStroke =
    variant === "dark" ? "rgba(156, 198, 189, 0.35)" : "rgba(0, 0, 0, 0.06)";
  return (
    <div
      className={`relative overflow-hidden rounded-3xl proof-arcs ${className}`}
    >
      {/* The originating coral dot */}
      <div className="absolute left-[18%] top-1/2 -translate-y-1/2 z-10">
        <div className="relative">
          <span
            className="absolute inset-0 ripple-ring rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(232,96,168,0.35) 0%, rgba(232,96,168,0) 70%)",
              width: 120,
              height: 120,
              left: -54,
              top: -54,
            }}
          />
          <span
            className="absolute inset-0 ripple-ring ripple-ring-delay-1 rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(232,96,168,0.3) 0%, rgba(232,96,168,0) 70%)",
              width: 120,
              height: 120,
              left: -54,
              top: -54,
            }}
          />
          <span
            className="absolute inset-0 ripple-ring ripple-ring-delay-2 rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(232,96,168,0.25) 0%, rgba(232,96,168,0) 70%)",
              width: 120,
              height: 120,
              left: -54,
              top: -54,
            }}
          />
          <span
            className="relative block w-3 h-3 rounded-full bg-proof-coral shadow-[0_0_24px_rgba(232,96,168,0.7)]"
          />
        </div>
      </div>

      {/* Subtle static concentric rings as SVG for crispness */}
      <svg
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 1000 600"
        preserveAspectRatio="none"
        aria-hidden
      >
        {[80, 160, 240, 320, 400, 480].map((r, i) => (
          <ellipse
            key={r}
            cx="180"
            cy="300"
            rx={r}
            ry={r * 0.95}
            fill="none"
            stroke={ringStroke}
            strokeWidth={1}
            opacity={1 - i * 0.1}
          />
        ))}
      </svg>
    </div>
  );
}

/**
 * A simpler ripple block (no dot) used as section backgrounds.
 */
export function RippleSurface({
  variant = "dark",
  className = "",
}: RippleProps) {
  const cls = variant === "dark" ? "proof-ripple" : "proof-ripple-light";
  return <div className={`${cls} rounded-3xl ${className}`} />;
}
