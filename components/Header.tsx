"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useLenis } from "lenis/react";
import { NAV, SITE } from "@/lib/content";
import { Mark } from "./Mark";
import { Btn, TLink } from "./Links";

const norm = (p: string) => (p.endsWith("/") ? p : p + "/");

export function Header() {
  const pathname = usePathname();
  const onLight = norm(pathname) !== "/";
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const last = useRef(0);
  const lenis = useLenis();

  useMotionValueEvent(scrollY, "change", (y) => {
    setScrolled(y > 40);
    if (!open) {
      if (y > 300 && y > last.current + 2) setHidden(true);
      else if (y < last.current - 2) setHidden(false);
    }
    last.current = y;
  });

  useEffect(() => {
    setOpen(false);
    setHidden(false);
  }, [pathname]);

  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", open);
    if (open) lenis?.stop();
    else lenis?.start();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, lenis]);

  const cls = ["site-header", onLight && "on-light", scrolled && "is-scrolled"].filter(Boolean).join(" ");

  return (
    <>
      <motion.header
        className={cls}
        animate={{ y: hidden && !open ? "-100%" : "0%" }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="wrap site-header__inner">
          <TLink className="brand" href="/" aria-label="Church of the Nazarene Gatenga, home">
            <Mark className="brand__mark" />
            <span className="brand__text">
              <span className="brand__name">{SITE.name}</span>
              <span className="brand__sub">Church of the Nazarene</span>
            </span>
          </TLink>
          <nav className="nav" aria-label="Main">
            {NAV.map((n) => (
              <TLink key={n.href} href={n.href} aria-current={norm(pathname) === n.href ? "page" : undefined}>
                <span>{n.label}</span>
              </TLink>
            ))}
          </nav>
          <div className="header-cta">
            <Btn href="/visit/" small>
              Plan a visit
            </Btn>
            <button
              className="menu-toggle"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label="Menu"
              onClick={() => setOpen((o) => !o)}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="mobile-menu"
            initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
            exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          >
            <nav aria-label="Mobile">
              {NAV.map((n, i) => (
                <TLink key={n.href} href={n.href} onClickCapture={() => setOpen(false)}>
                  <motion.span
                    initial={{ y: "110%" }}
                    animate={{ y: "0%" }}
                    exit={{ y: "110%" }}
                    transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.15 + i * 0.05 }}
                  >
                    {n.label}
                  </motion.span>
                  <small>0{i + 1}</small>
                </TLink>
              ))}
            </nav>
            <div className="mobile-menu__foot">
              <span>
                Gatenga, Kicukiro
                <br />
                Kigali, Rwanda
              </span>
              <a href={SITE.instagram} target="_blank" rel="noopener">
                {SITE.instagramHandle}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
