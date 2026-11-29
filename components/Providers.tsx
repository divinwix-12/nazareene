"use client";

import { ReactLenis } from "lenis/react";
import { MotionConfig, useReducedMotion } from "framer-motion";
import { TransitionProvider } from "./Transition";

export function Providers({ children }: { children: React.ReactNode }) {
  const reduced = useReducedMotion();
  return (
    <MotionConfig reducedMotion="user">
      <ReactLenis root options={{ lerp: 0.1, smoothWheel: !reduced, wheelMultiplier: 0.95 }}>
        <TransitionProvider>{children}</TransitionProvider>
      </ReactLenis>
    </MotionConfig>
  );
}
