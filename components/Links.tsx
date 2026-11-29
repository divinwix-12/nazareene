"use client";

import Link from "next/link";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { useRef } from "react";
import { useGo } from "./Transition";
import { Arrow } from "./Mark";

const MotionLink = motion.create(Link);

function useNavClick(href: string, external?: boolean) {
  const go = useGo();
  return (e: React.MouseEvent) => {
    if (external || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    if (href.startsWith("#")) return;
    e.preventDefault();
    go(href);
  };
}

/** Internal link that plays the curtain transition. */
export function TLink({
  href,
  className,
  children,
  ...rest
}: { href: string; className?: string; children: React.ReactNode } & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href">) {
  const onClick = useNavClick(href);
  return (
    <Link href={href} className={className} onClick={onClick} {...rest}>
      {children}
    </Link>
  );
}

/** Pill button with arrow dot and a magnetic pull towards the pointer. */
export function Btn({
  href,
  children,
  variant = "",
  external = false,
  small = false,
}: {
  href: string;
  children: React.ReactNode;
  variant?: "" | "btn--light" | "btn--gold" | "btn--ghost";
  external?: boolean;
  small?: boolean;
}) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLAnchorElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 220, damping: 18, mass: 0.6 });
  const y = useSpring(my, { stiffness: 220, damping: 18, mass: 0.6 });
  const onClick = useNavClick(href, external);

  const onMove = (e: React.PointerEvent) => {
    if (reduced || e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    mx.set((e.clientX - (r.left + r.width / 2)) * 0.22);
    my.set((e.clientY - (r.top + r.height / 2)) * 0.32);
  };
  const reset = () => {
    mx.set(0);
    my.set(0);
  };

  const cls = `btn ${variant} ${small ? "btn--sm" : ""}`.trim();
  const inner = (
    <>
      {children}
      <span className="btn__dot">
        <Arrow />
      </span>
    </>
  );

  if (external) {
    return (
      <motion.a ref={ref} href={href} className={cls} target="_blank" rel="noopener" style={{ x, y }} onPointerMove={onMove} onPointerLeave={reset}>
        {inner}
      </motion.a>
    );
  }
  return (
    <MotionLink ref={ref} href={href} className={cls} onClick={onClick} style={{ x, y }} onPointerMove={onMove} onPointerLeave={reset}>
      {inner}
    </MotionLink>
  );
}
