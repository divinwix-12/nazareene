"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  animate,
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  type MotionValue,
  type Variants,
} from "framer-motion";
import { usePageReady } from "./Transition";

export const EASE_OUT = [0.22, 1, 0.36, 1] as const;
const VIEW = { once: true, margin: "0px 0px -12% 0px" } as const;

/* ---------------------------------------------------------
   Reveal: fade + rise when scrolled into view
--------------------------------------------------------- */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 40,
  intro = false,
  as = "div",
  style,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  intro?: boolean;
  as?: "div" | "span" | "p" | "li" | "section";
  style?: React.CSSProperties;
}) {
  const ready = usePageReady();
  const M = motion[as];
  const hidden = { opacity: 0, y };
  const shown = { opacity: 1, y: 0, transition: { duration: 1.1, ease: EASE_OUT, delay: delay + (intro ? 0.35 : 0) } };
  return intro ? (
    <M className={className} style={style} initial={hidden} animate={ready ? shown : hidden}>
      {children}
    </M>
  ) : (
    <M className={className} style={style} initial={hidden} whileInView={shown} viewport={VIEW}>
      {children}
    </M>
  );
}

/* Staggered groups */
const groupV: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.09 } } };
const itemV: Variants = {
  hidden: { opacity: 0, y: 46 },
  show: { opacity: 1, y: 0, transition: { duration: 1.1, ease: EASE_OUT } },
};

export function RevealGroup({
  children,
  className,
  as = "div",
  id,
}: {
  children: React.ReactNode;
  className?: string;
  as?: "div" | "ul" | "ol";
  id?: string;
}) {
  const M = motion[as];
  return (
    <M id={id} className={className} variants={groupV} initial="hidden" whileInView="show" viewport={VIEW}>
      {children}
    </M>
  );
}

export function RevealItem({
  children,
  className,
  as = "div",
  ...rest
}: { children: React.ReactNode; className?: string; as?: "div" | "li" } & Record<string, unknown>) {
  const M = motion[as];
  return (
    <M className={className} variants={itemV} {...rest}>
      {children}
    </M>
  );
}

/* ---------------------------------------------------------
   SplitText: each word slides up out of a mask.
   Write *word* to set it in the serif italic accent.
--------------------------------------------------------- */
const splitV: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.045 } } };
const wordV: Variants = {
  hidden: { y: "110%" },
  show: { y: "0%", transition: { duration: 1.05, ease: [0.16, 1, 0.3, 1] } },
};

export function SplitText({
  text,
  as = "h2",
  className,
  accent = "accent",
  intro = false,
  id,
}: {
  text: string;
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
  accent?: "accent" | "gold";
  intro?: boolean;
  id?: string;
}) {
  const ready = usePageReady();
  const M = motion[as];
  // tokens: split on spaces, keeping *accent* runs
  const parts = text.split(/(\*[^*]+\*)/g).filter(Boolean);
  const words: { w: string; acc: boolean }[] = [];
  parts.forEach((p) => {
    const acc = p.startsWith("*") && p.endsWith("*");
    p.replace(/\*/g, "")
      .split(/\s+/)
      .filter(Boolean)
      .forEach((w) => words.push({ w, acc }));
  });
  const anim = intro ? { initial: "hidden", animate: ready ? "show" : "hidden" } : { initial: "hidden", whileInView: "show", viewport: VIEW };

  return (
    <M id={id} className={className} variants={splitV} {...anim} aria-label={text.replace(/\*/g, "")}>
      {words.map((t, i) => (
        <Fragment key={i}>
          <span className="word-mask" aria-hidden="true">
            <motion.span className="word-inner" variants={wordV}>
              {t.acc ? <em className={`serif ${accent}`}>{t.w}</em> : t.w}
            </motion.span>
          </span>
          {i < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </M>
  );
}

/* ---------------------------------------------------------
   WordFill: words light up one by one as you scroll
--------------------------------------------------------- */
export function WordFill({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 45%"] });
  const words = text.split(/\s+/);
  return (
    <p ref={ref} className={className}>
      {words.map((w, i) => (
        <Fragment key={i}>
          <FillWord progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
            {w}
          </FillWord>{" "}
        </Fragment>
      ))}
    </p>
  );
}
function FillWord({ progress, range, children }: { progress: MotionValue<number>; range: [number, number]; children: React.ReactNode }) {
  const opacity = useTransform(progress, range, [0.16, 1]);
  return <motion.span style={{ opacity }}>{children}</motion.span>;
}

/* ---------------------------------------------------------
   Media: rounded image with clip reveal, parallax and the
   house black & white treatment (colour on hover)
--------------------------------------------------------- */
export function Media({
  src,
  alt,
  className = "",
  parallax = true,
  reveal = true,
  tint = false,
  priority = false,
  sizes = "(max-width: 860px) 100vw, 50vw",
  delay = 0,
  style,
  children,
}: {
  src: string;
  alt: string;
  className?: string;
  parallax?: boolean;
  reveal?: boolean;
  tint?: boolean;
  priority?: boolean;
  sizes?: string;
  delay?: number;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-3.5%", "3.5%"]); // gentle: photos are only 1080px
  const clipHidden = "inset(100% 0% 0% 0% round var(--radius))";
  const clipShown = "inset(0% 0% 0% 0% round var(--radius))";

  return (
    <motion.figure
      ref={ref}
      className={`media ${className}`}
      data-tint={tint ? "" : undefined}
      style={style}
      initial={reveal ? { clipPath: clipHidden } : false}
      whileInView={reveal ? { clipPath: clipShown } : undefined}
      viewport={VIEW}
      transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1], delay }}
    >
      <motion.div
        className={parallax ? "media__parallax" : "media__fill"}
        style={parallax ? { y } : undefined}
        initial={reveal ? { scale: 1.08 } : false}
        whileInView={reveal ? { scale: 1 } : undefined}
        viewport={VIEW}
        transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1], delay }}
      >
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} />
      </motion.div>
      {children}
    </motion.figure>
  );
}

/* ---------------------------------------------------------
   Counter
--------------------------------------------------------- */
export function Counter({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const reduced = useReducedMotion();
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    if (reduced) return setN(value);
    const c = animate(0, value, { duration: 2.4, ease: [0.33, 1, 0.68, 1], onUpdate: (v) => setN(Math.round(v)) });
    return () => c.stop();
  }, [inView, value, reduced]);
  return (
    <span ref={ref} aria-label={value.toLocaleString("en-US")}>
      {n.toLocaleString("en-US")}
    </span>
  );
}

/* ---------------------------------------------------------
   Marquee that speeds up and flips with scroll velocity
--------------------------------------------------------- */
const wrap = (min: number, max: number, v: number) => {
  const r = max - min;
  return ((((v - min) % r) + r) % r) + min;
};

export function Marquee({ children, speed = 2.2 }: { children: React.ReactNode; speed?: number }) {
  const reduced = useReducedMotion();
  const base = useMotionValue(0);
  const { scrollY } = useScroll();
  const velocity = useVelocity(scrollY);
  const smooth = useSpring(velocity, { damping: 50, stiffness: 400 });
  const factor = useTransform(smooth, [-1000, 0, 1000], [-5, 0, 5], { clamp: false });
  const x = useTransform(base, (v) => `${wrap(-33.333, 0, v)}%`);
  const dir = useRef(1);

  // scrolling down pushes the text left (faster), scrolling up reverses it
  useAnimationFrame((_, delta) => {
    if (reduced) return;
    const f = factor.get();
    if (f < 0) dir.current = -1;
    else if (f > 0) dir.current = 1;
    let move = dir.current * -speed * (delta / 1000);
    move += dir.current * move * f;
    base.set(base.get() + move);
  });

  return (
    <div className="marquee" aria-hidden="true">
      <motion.div className="marquee__track" style={{ x }}>
        {children}
        {children}
        {children}
      </motion.div>
    </div>
  );
}
