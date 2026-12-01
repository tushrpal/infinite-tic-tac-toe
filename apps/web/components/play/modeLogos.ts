import type { ModeLogo } from "./ModeTile";

/**
 * Illustrated neon logos for each play mode. Dimensions are the intrinsic size
 * of the compressed WebP in /public/assets/modes so Next/Image can reserve
 * space without layout shift.
 */
export const MODE_LOGOS = {
  quick: { src: "/assets/modes/mode-quick.webp", width: 480, height: 322 },
  ranked: { src: "/assets/modes/mode-ranked.webp", width: 480, height: 434 },
  friends: { src: "/assets/modes/mode-friends.webp", width: 480, height: 388 },
  local: { src: "/assets/modes/mode-local.webp", width: 480, height: 375 },
  private: { src: "/assets/modes/mode-private.webp", width: 480, height: 420 },
  practice: { src: "/assets/modes/mode-practice.webp", width: 480, height: 394 },
} satisfies Record<string, ModeLogo>;
