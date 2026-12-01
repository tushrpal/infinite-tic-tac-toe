import type { CSSProperties } from "react";
import Image from "next/image";

/**
 * Per-mode colour identity used across the play menu. Each key drives the
 * resting tint and the hover glow of a card so that a mode is recognisable by
 * colour (and its logo) before its label is even read.
 */
export type ModeToneName =
  | "quick"
  | "ranked"
  | "friends"
  | "local"
  | "private"
  | "practice"
  | "neutral";

type Tone = {
  /** Icon-chip gradient start (used by the few chip-style cards). */
  from: string;
  /** Icon-chip gradient end. */
  to: string;
  /** Border + resting sheen (rgba so it layers softly). */
  ring: string;
  /** Hover drop-shadow colour (rgba). */
  glow: string;
};

export const MODE_TONES: Record<ModeToneName, Tone> = {
  quick: {
    from: "#a855f7",
    to: "#6d28d9",
    ring: "rgba(99, 102, 241, 0.45)",
    glow: "rgba(99, 102, 241, 0.3)",
  },
  ranked: {
    from: "#fbbf24",
    to: "#ea580c",
    ring: "rgba(245, 158, 11, 0.5)",
    glow: "rgba(245, 158, 11, 0.28)",
  },
  friends: {
    from: "#22d3ee",
    to: "#2563eb",
    ring: "rgba(34, 211, 238, 0.45)",
    glow: "rgba(34, 211, 238, 0.28)",
  },
  local: {
    from: "#f472b6",
    to: "#be185d",
    ring: "rgba(236, 72, 153, 0.45)",
    glow: "rgba(236, 72, 153, 0.28)",
  },
  private: {
    from: "#34d399",
    to: "#059669",
    ring: "rgba(16, 185, 129, 0.45)",
    glow: "rgba(16, 185, 129, 0.26)",
  },
  practice: {
    from: "#c084fc",
    to: "#7c3aed",
    ring: "rgba(168, 85, 247, 0.45)",
    glow: "rgba(168, 85, 247, 0.28)",
  },
  neutral: {
    from: "#64748b",
    to: "#334155",
    ring: "rgba(148, 163, 184, 0.3)",
    glow: "rgba(148, 163, 184, 0.2)",
  },
};

/** Inline CSS variables the `.mode-card` / `.mode-icon` rules read from. */
export function toneVars(tone: ModeToneName): CSSProperties {
  const t = MODE_TONES[tone];
  return {
    "--mode-from": t.from,
    "--mode-to": t.to,
    "--mode-ring": t.ring,
    "--mode-glow": t.glow,
  } as CSSProperties;
}

export type ModeTileVariant = "hero" | "standard";

/** A mode's illustrated neon logo and its intrinsic size. */
export type ModeLogo = { src: string; width: number; height: number };

/**
 * The visual surface of a mode card — its neon logo, title, description and an
 * optional call to action. Presentation-only: callers wrap it in whatever is
 * interactive (a `Link` for navigation, a `button` for the private-match
 * modal), so the same look is shared by server and client cards.
 *
 * Logos are rendered with `mix-blend-mode: screen`: their black backdrop drops
 * out against the dark card and only the neon artwork glows through.
 */
export function ModeTileSurface({
  tone,
  logo,
  title,
  description,
  cta,
  badge,
  variant = "standard",
  priority = false,
}: {
  tone: ModeToneName;
  logo: ModeLogo;
  title: string;
  description: string;
  cta?: string;
  badge?: string;
  variant?: ModeTileVariant;
  priority?: boolean;
}) {
  const isHero = variant === "hero";

  return (
    <div
      style={toneVars(tone)}
      className={`mode-card flex h-full flex-col items-center text-center ${
        isHero ? "p-5 sm:p-6" : "p-4 sm:p-5"
      }`}
    >
      <div
        className={`flex w-full items-center justify-center ${
          isHero ? "h-20 sm:h-24" : "h-16 sm:h-20"
        }`}
      >
        <Image
          src={logo.src}
          alt=""
          width={logo.width}
          height={logo.height}
          priority={priority}
          sizes="(max-width: 640px) 45vw, 240px"
          className="mode-logo h-full w-auto object-contain"
        />
      </div>

      <h3
        className={`mt-2 font-display font-semibold leading-tight text-text-primary ${
          isHero ? "text-lg sm:text-2xl" : "text-sm sm:text-base"
        }`}
      >
        {title}
      </h3>

      {badge ? (
        <span className="mt-1 inline-block text-[0.68rem] font-semibold uppercase tracking-wide text-text-secondary">
          {badge}
        </span>
      ) : null}

      <p
        className={`mt-1.5 text-text-secondary ${
          isHero ? "text-xs sm:text-sm" : "hidden text-xs sm:block"
        }`}
      >
        {description}
      </p>

      {cta ? (
        <span
          className={`mt-auto inline-flex items-center justify-center gap-1.5 font-medium ${
            isHero ? "pt-4 text-sm text-white/90" : "pt-3 text-xs text-text-secondary"
          } transition-colors group-hover:text-white`}
        >
          {cta}
          <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">
            →
          </span>
        </span>
      ) : null}
    </div>
  );
}
