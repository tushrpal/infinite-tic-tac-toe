import Link from "next/link";
import { ROUTES } from "@/lib/constants";
import { PrivateMatchCard } from "@/components/challenges/PrivateMatchCard";
import { ScreenBackdrop } from "@/components/ui/ScreenBackdrop";
import { getOnlineModeInfo } from "@/lib/gameModes";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { KEYWORD_CLUSTERS } from "@/lib/seo/keywords";
import { PUBLIC_ROUTES } from "@/lib/seo/config";
import type { GameMode } from "@/ws/types";
import {
  ModeTileSurface,
  toneVars,
  type ModeToneName,
  type ModeTileVariant,
  type ModeLogo,
} from "@/components/play/ModeTile";
import { MODE_LOGOS } from "@/components/play/modeLogos";
import { GamepadIcon, BookIcon } from "@/components/play/ModeIcons";

export const metadata = buildPageMetadata({
  title: "Play",
  description:
    "Choose how to play Infinite Tic-Tac-Toe — ranked matchmaking, online quick play, practice vs AI bots, 2-player on one device, or private rooms with friends.",
  path: PUBLIC_ROUTES.play,
  keywords: [
    ...KEYWORD_CLUSTERS.primary,
    ...KEYWORD_CLUSTERS.competitive,
    ...KEYWORD_CLUSTERS.social,
    ...KEYWORD_CLUSTERS.practice,
  ],
});

export default function PlayPage() {
  const sliding = getOnlineModeInfo("MODE_1");
  const expanding = getOnlineModeInfo("MODE_2");

  return (
    <main className="space-scope relative isolate flex-1 flex flex-col items-center px-4 py-10 sm:py-14">
      <ScreenBackdrop image="playBg" dim={0.45} />
      <div className="w-full max-w-4xl">
        {/* Header */}
        <div className="mb-7 text-center sm:mb-10">
          <h1 className="mb-2 font-display text-3xl font-bold sm:text-4xl">
            Play Infinite Tic-Tac-Toe
          </h1>
          <p className="text-text-secondary">Choose a mode and start playing</p>
        </div>

        {/* Primary queues — the two biggest, brightest cards */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4">
          <ModeLinkCard
            href={ROUTES.PLAY_ONLINE}
            tone="quick"
            logo={MODE_LOGOS.quick}
            title="Quick Play"
            badge="Online"
            description="Find a random opponent and start instantly."
            cta="Play now"
            variant="hero"
            priority
          />
          <ModeLinkCard
            href={ROUTES.PLAY_RANKED}
            tone="ranked"
            logo={MODE_LOGOS.ranked}
            title="Ranked Match"
            badge="Competitive"
            description="Earn points and climb the leaderboard."
            cta="Find match"
            variant="hero"
            priority
          />
        </div>

        {/* Every other mode. Private Match and Practice sit last. */}
        <div className="mt-3 grid grid-cols-2 gap-3 sm:mt-4 sm:grid-cols-4 sm:gap-4">
          <ModeLinkCard
            href={ROUTES.PLAY_ROOMS}
            tone="friends"
            logo={MODE_LOGOS.friends}
            title="Play with Friends"
            description="Create a room and challenge your friends."
            cta="Create room"
          />
          <ModeLinkCard
            href={ROUTES.PLAY_LOCAL}
            tone="local"
            logo={MODE_LOGOS.local}
            title="2 Players, One Device"
            description="Play on the same device with a friend."
            cta="Play now"
          />
          <PrivateMatchCard />
          <ModeLinkCard
            href={ROUTES.PLAY_PRACTICE}
            tone="practice"
            logo={MODE_LOGOS.practice}
            title="Practice Mode"
            description="Sharpen your skills against AI bots."
            cta="Start practice"
          />
        </div>

        {/* How to play + the two online rule-sets, side by side on desktop */}
        <div className="mt-3 grid gap-3 sm:mt-4 sm:grid-cols-5 sm:gap-4">
          <Link
            href={ROUTES.HOW_TO_PLAY as any}
            className="group block sm:col-span-2"
          >
            <div
              style={toneVars("neutral")}
              className="mode-card flex h-full items-center gap-4 p-4 sm:p-5"
            >
              <div className="mode-icon flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-white">
                <BookIcon />
              </div>
              <div className="min-w-0">
                <h3 className="font-display font-semibold text-text-primary">
                  How to Play
                </h3>
                <p className="mt-0.5 text-xs text-text-secondary">
                  Learn the rules, game modes and strategies.
                </p>
              </div>
              <span
                aria-hidden="true"
                className="ml-auto text-text-secondary transition-transform group-hover:translate-x-0.5 group-hover:text-white"
              >
                →
              </span>
            </div>
          </Link>

          <div className="glass-panel p-4 sm:col-span-3 sm:p-5">
            <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold">
              <GamepadIcon className="h-4 w-4 text-accent-primary" />
              Game Modes
            </h3>
            <div className="grid gap-4 text-sm sm:grid-cols-2">
              <ModeInfoCard mode="MODE_1" info={sliding} />
              <ModeInfoCard mode="MODE_2" info={expanding} />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

function ModeInfoCard({
  mode,
  info,
}: {
  mode: GameMode;
  info: ReturnType<typeof getOnlineModeInfo>;
}) {
  return (
    <div>
      <span
        className={
          mode === "MODE_1"
            ? "font-semibold text-playerX-primary"
            : "font-semibold text-playerO-primary"
        }
      >
        {info.icon} {info.label}
      </span>
      <p className="mt-1 text-text-secondary">{info.longDescription}</p>
    </div>
  );
}

/** A mode card that navigates on click, wrapping the shared tile surface. */
function ModeLinkCard({
  href,
  tone,
  logo,
  title,
  description,
  cta,
  badge,
  variant,
  priority,
}: {
  href: string;
  tone: ModeToneName;
  logo: ModeLogo;
  title: string;
  description: string;
  cta: string;
  badge?: string;
  variant?: ModeTileVariant;
  priority?: boolean;
}) {
  return (
    <Link href={href as any} className="group block h-full">
      <ModeTileSurface
        tone={tone}
        logo={logo}
        title={title}
        description={description}
        cta={cta}
        badge={badge}
        variant={variant}
        priority={priority}
      />
    </Link>
  );
}
