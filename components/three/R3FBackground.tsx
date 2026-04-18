"use client";

import dynamic from "next/dynamic";
import type { ReactNode } from "react";

export const HeroSceneLazy = dynamic(() => import("./HeroScene"), {
  ssr: false,
  loading: () => <SceneFallback />,
});

export const ContactOrbLazy = dynamic(() => import("./ContactOrb"), {
  ssr: false,
  loading: () => <SceneFallback />,
});

function SceneFallback({ children }: { children?: ReactNode }) {
  return (
    <div className="absolute inset-0 gradient-radial-dark flex items-center justify-center">
      {children}
    </div>
  );
}
