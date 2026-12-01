"use client";

/**
 * AccountLinkingBannerWrapper
 * App-wide nudge for anonymous players to link an account, dismissible per browser
 */

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { usePlayer } from "@/components/providers/PlayerProvider";
import { AccountLinkingBanner } from "./AccountLinkingBanner";

const DISMISS_KEY = "infinite-ttt-linking-banner-dismissed";

export function AccountLinkingBannerWrapper() {
  const { player, isLoading } = usePlayer();
  const router = useRouter();
  const [dismissed, setDismissed] = useState<boolean | null>(null);

  useEffect(() => {
    try {
      setDismissed(localStorage.getItem(DISMISS_KEY) === "true");
    } catch {
      setDismissed(false);
    }
  }, []);

  if (isLoading || dismissed !== false || !player?.isAnonymous) return null;

  const handleDismiss = () => {
    setDismissed(true);
    try {
      localStorage.setItem(DISMISS_KEY, "true");
    } catch {
      // Ignore storage errors (private browsing, storage disabled, etc.)
    }
  };

  return (
    // Floating (fixed) overlay rather than an in-flow block. The banner only
    // appears after an async player check resolves; when it lived in the normal
    // flow between the nav and the page it pushed the hero down on arrival,
    // which Lighthouse scored as ~0.18 Cumulative Layout Shift. As a fixed card
    // it never reflows the content above it, so CLS stays ~0. It clears the
    // mobile bottom nav (bottom-[4.5rem]) and sits lower on desktop.
    <div className="pointer-events-none fixed inset-x-0 bottom-[4.5rem] z-40 px-4 md:bottom-4">
      <div className="pointer-events-auto mx-auto w-full max-w-md rounded-lg bg-surface-elevated/95 shadow-xl backdrop-blur supports-[backdrop-filter]:bg-surface-elevated/80">
        <AccountLinkingBanner
          onLinkClick={() => router.push("/profile")}
          onDismiss={handleDismiss}
        />
      </div>
    </div>
  );
}
