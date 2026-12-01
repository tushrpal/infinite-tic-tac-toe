"use client";

/**
 * PrivateMatchCard
 * Play-menu entry point that opens PrivateMatchModal to create a shareable match code.
 * Shares the mode-card look with the rest of the play menu (emerald tone).
 */

import { useState } from "react";
import { PrivateMatchModal } from "./PrivateMatchModal";
import { ModeTileSurface } from "@/components/play/ModeTile";
import { MODE_LOGOS } from "@/components/play/modeLogos";

export function PrivateMatchCard() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="group block h-full w-full text-left"
      >
        <ModeTileSurface
          tone="private"
          logo={MODE_LOGOS.private}
          title="Private Match"
          description="Generate a shareable code and play with anyone."
          cta="Create Code"
        />
      </button>

      <PrivateMatchModal isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </>
  );
}
