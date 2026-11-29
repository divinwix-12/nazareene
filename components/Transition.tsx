"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { animate, motion, useReducedMotion } from "framer-motion";
import { useLenis } from "lenis/react";
import { MarkGroup } from "./Mark";

type Phase = "boot" | "preload" | "cover" | "covered" | "reveal" | "idle";

const TransitionContext = createContext<{ ready: boolean; go: (href: string) => void }>({
  ready: true,
  go: () => {},
});

/** `ready` turns true once the curtain lifts, so page intros can play. */
export const usePageReady = () => useContext(TransitionContext).ready;
export const useGo = () => useContext(TransitionContext).go;

const EASE = [0.76, 0, 0.24, 1] as const;
const SHOWN = "inset(0% 0% 0% 0%)";
const BELOW = "inset(100% 0% 0% 0%)";
const ABOVE = "inset(0% 0% 100% 0%)";

const norm = (p: string) => (p.endsWith("/") ? p : p + "/");
/** "/ministries/#worship" → "/ministries/" (the path the router reports) */
const pathOf = (href: string) => norm(href.split("#")[0].split("?")[0] || "/");
/** "/ministries/#worship" → "worship" */
const hashOf = (href: string) => (href.includes("#") ? href.split("#")[1] : "");

export function TransitionProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const lenis = useLenis();
  const reduced = useReducedMotion();
  const [phase, setPhase] = useState<Phase>("boot");
  const [ready, setReady] = useState(false);
  const target = useRef<string | null>(null);

  // first load: full preloader once per session, a quick reveal afterwards
  useEffect(() => {
    let first = false;
    try {
      first = !sessionStorage.getItem("nz-visited");
      sessionStorage.setItem("nz-visited", "1");
    } catch {
      /* storage blocked */
    }
    setPhase(first && !reduced ? "preload" : "reveal");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (phase === "boot" || phase === "preload" || phase === "cover") lenis?.stop();
    if (phase === "reveal") {
      const t = setTimeout(() => setReady(true), 250);
      return () => clearTimeout(t);
    }
    if (phase === "idle") lenis?.start();
  }, [phase, lenis]);

  // jump to the top, or to a #section if the link had one
  const scrollToTarget = useCallback(
    (hash: string, smooth: boolean) => {
      const el = hash ? document.getElementById(decodeURIComponent(hash)) : null;
      if (el) {
        if (lenis) lenis.scrollTo(el, { offset: -100, immediate: !smooth, force: true });
        else window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 100, behavior: smooth ? "smooth" : "auto" });
      } else {
        if (lenis) lenis.scrollTo(0, { immediate: !smooth, force: true });
        else window.scrollTo({ top: 0, behavior: smooth ? "smooth" : "auto" });
      }
    },
    [lenis]
  );

  // once the new route has rendered under the curtain, lift it
  useEffect(() => {
    if (phase === "covered" && target.current && norm(pathname) === pathOf(target.current)) {
      const hash = hashOf(target.current);
      target.current = null;
      // let the new page lay out before measuring a #section
      requestAnimationFrame(() => {
        scrollToTarget(hash, false);
        setPhase("reveal");
      });
    }
  }, [pathname, phase, scrollToTarget]);

  // safety net: never leave the curtain down (slow network, failed navigation…)
  useEffect(() => {
    if (phase !== "covered") return;
    const t = setTimeout(() => {
      target.current = null;
      setPhase("reveal");
    }, 4000);
    return () => clearTimeout(t);
  }, [phase]);

  const go = useCallback(
    (href: string) => {
      if (pathOf(href) === norm(pathname)) {
        // same page: just scroll (to the #section if there is one)
        scrollToTarget(hashOf(href), true);
        return;
      }
      if (reduced) {
        router.push(href);
        return;
      }
      target.current = href;
      setReady(false);
      setPhase("cover");
    },
    [pathname, router, reduced, scrollToTarget]
  );

  const onCurtainDone = () => {
    if (phase === "cover") {
      setPhase("covered");
      router.push(target.current || "/");
    } else if (phase === "reveal") {
      setPhase("idle");
    }
  };

  const clip =
    phase === "cover" ? [BELOW, SHOWN] : phase === "reveal" ? ABOVE : phase === "idle" ? ABOVE : SHOWN;

  return (
    <TransitionContext.Provider value={{ ready, go }}>
      {children}
      <motion.div
        className="curtain"
        aria-hidden="true"
        initial={false}
        animate={{ clipPath: clip }}
        transition={{ duration: phase === "cover" ? 0.75 : reduced ? 0.2 : 1, ease: EASE, delay: phase === "reveal" ? 0.1 : 0 }}
        onAnimationComplete={onCurtainDone}
        style={{ pointerEvents: phase === "idle" ? "none" : "auto", visibility: phase === "idle" ? "hidden" : "visible" }}
      >
        <Preloader phase={phase} onDone={() => setPhase("reveal")} />
      </motion.div>
    </TransitionContext.Provider>
  );
}

function Preloader({ phase, onDone }: { phase: Phase; onDone: () => void }) {
  const preload = phase === "preload";
  const [count, setCount] = useState(0);
  const markOut = phase === "reveal" || phase === "idle";

  useEffect(() => {
    if (!preload) return;
    const c = animate(0, 100, {
      duration: 1.8,
      ease: [0.65, 0, 0.35, 1],
      onUpdate: (v) => setCount(Math.round(v)),
      onComplete: () => setTimeout(onDone, 350),
    });
    return () => c.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [preload]);

  const ease = [0.22, 1, 0.36, 1] as const;
  return (
    <>
      <motion.svg
        className="curtain__mark"
        viewBox="0 0 149 126"
        fill="currentColor"
        aria-hidden="true"
        animate={{ opacity: markOut ? 0 : 1, scale: markOut ? 0.9 : 1, y: markOut ? -10 : 0 }}
        transition={{ duration: 0.4 }}
      >
        <motion.g
          style={{ fill: "var(--mk-bible, currentColor)" }}
          initial={{ y: 26, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: preload ? 0.9 : 0.3, ease, delay: preload ? 0.1 : 0 }}
        >
          <MarkGroup part="bible" />
        </motion.g>
        <motion.g
          style={{ fill: "var(--mk-cross, currentColor)", originX: "50%", originY: "0%" }}
          initial={{ y: -40, rotate: -20, opacity: 0 }}
          animate={{ y: 0, rotate: 0, opacity: 1 }}
          transition={{ duration: preload ? 0.9 : 0.3, ease: [0.34, 1.56, 0.64, 1], delay: preload ? 0.45 : 0 }}
        >
          <MarkGroup part="cross" />
        </motion.g>
        <motion.g
          style={{ fill: "var(--mk-dove, currentColor)", originX: "50%", originY: "100%" }}
          initial={{ y: 30, scale: 0.5, opacity: 0 }}
          animate={{ y: 0, scale: 1, opacity: 1 }}
          transition={{ duration: preload ? 1.1 : 0.3, ease, delay: preload ? 0.7 : 0 }}
        >
          <MarkGroup part="dove" />
        </motion.g>
      </motion.svg>
      <motion.div
        className="curtain__word"
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: preload ? 1 : 0, y: preload ? 0 : 14 }}
        transition={{ duration: 0.6 }}
      >
        <span className="curtain__verse">“Your word is a lamp to my feet, and a light for my path.” Psalm 119:105</span>
        <span className="curtain__count">{String(count).padStart(3, "0")}</span>
      </motion.div>
    </>
  );
}
