"use client";

import { useEffect, useRef, useState } from "react";
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useTransform,
  type AnimationPlaybackControls,
  type MotionValue,
  type PanInfo,
} from "framer-motion";
import { BIBLE } from "@/lib/content";
import { ChevronLeft, ChevronRight, Mark } from "./Mark";

/*
  The Word: a 3D Bible you turn yourself.
  Swipe / drag across the book (pages follow your finger), tap either half,
  use the arrows or dots, or the ← → keys.

  One motion value, `page` (0 = closed … 4 = last spread + dove), drives
  everything. It is mapped onto a timeline measured in "beats" (T in total)
  that choreographs the tilt, the cover, each leaf, the captions and the dove.
*/
const T = 8;
const at = (beat: number) => beat / T;
const LEAF_START = (i: number) => 1.8 + i * 1.4;
const END = LEAF_START(BIBLE.leaves.length - 1) + 1.6; // all leaves turned: the dove rises (beat 6.2)
const STEP_EDGES = [0.55, 2.25, 3.65, 5.05]; // when the copy beside the book changes
const LAST = BIBLE.steps.length - 1; // 4
const PAGE_BEATS = [0, 1.6, 2.95, 4.35, 7.6]; // where each resting page sits on the timeline
const clamp = (v: number) => Math.min(LAST, Math.max(0, v));

export function Bible() {
  const reduced = useReducedMotion();
  const page = useMotionValue(0);
  const beat = useTransform(page, [0, 1, 2, 3, 4], PAGE_BEATS);
  const p = useTransform(beat, (b) => b / T);
  const [index, setIndex] = useState(0);
  const [touched, setTouched] = useState(false);
  const anim = useRef<AnimationPlaybackControls | null>(null);
  const stage = useRef<HTMLDivElement>(null);
  const panStart = useRef(0);
  const inView = useInView(stage, { once: true, margin: "0px 0px -30% 0px" });

  useMotionValueEvent(page, "change", (v) => setIndex(Math.round(v)));

  const goTo = (n: number) => {
    const target = clamp(n);
    anim.current?.stop();
    anim.current = animate(page, target, reduced ? { duration: 0 } : { duration: 1.1, ease: [0.65, 0, 0.35, 1] });
  };
  const next = () => {
    setTouched(true);
    goTo(Math.round(page.get()) + 1);
  };
  const prev = () => {
    setTouched(true);
    goTo(Math.round(page.get()) - 1);
  };

  // a small "peek": the cover lifts and settles, hinting that the book opens
  useEffect(() => {
    if (!inView || reduced || touched) return;
    const t = setTimeout(() => {
      anim.current = animate(page, [0, 0.22, 0], { duration: 1.6, ease: "easeInOut" });
    }, 500);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView]);

  const onPanStart = () => {
    setTouched(true);
    anim.current?.stop();
    panStart.current = page.get();
  };
  const onPan = (_: PointerEvent, info: PanInfo) => {
    const w = (stage.current?.offsetWidth || 600) * 0.45; // swipe ~half the book = one page
    page.set(clamp(panStart.current - info.offset.x / w));
  };
  const onPanEnd = (_: PointerEvent, info: PanInfo) => {
    const from = Math.round(panStart.current);
    if (info.velocity.x < -300) return goTo(from + 1);
    if (info.velocity.x > 300) return goTo(from - 1);
    goTo(Math.round(page.get()));
  };
  const onTap = (e: MouseEvent | TouchEvent | PointerEvent) => {
    const r = stage.current?.getBoundingClientRect();
    const x = "clientX" in e ? e.clientX : (e as TouchEvent).changedTouches?.[0]?.clientX ?? 0;
    if (!r) return;
    if (x > r.left + r.width / 2) next();
    else prev();
  };

  // book
  const x = useTransform(p, [0, at(1.3)], ["-25%", "0%"]);
  const rotateX = useTransform(p, [0, at(1.3), at(END), at(END + 1)], [52, 18, 18, 10]);
  const rotateZ = useTransform(p, [0, at(1.3)], [-14, 0]);
  const scale = useTransform(p, [0, at(1.3)], [0.86, 1]);
  const y = useTransform(p, [at(END), at(END + 1)], ["0%", "12%"]);
  const backLeft = useTransform(p, [at(0.7), at(1)], [0, 1]);
  const ribbon = useTransform(p, [at(0.2), at(1.4)], [0, 6]);

  // dove & glow
  const glowOpacity = useTransform(p, [at(END), at(END + 1)], [0, 1]);
  const glowScale = useTransform(p, [at(END), at(END + 1)], [0.4, 1]);
  const doveOpacity = useTransform(p, [at(END + 0.1), at(END + 0.8)], [0, 1]);
  // on phones the copy sits right above the book, so the dove rises less
  const [narrow, setNarrow] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 860px)");
    const on = () => setNarrow(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  const doveY = useTransform(p, [at(END + 0.1), at(END + 1.2)], ["-42%", narrow ? "-125%" : "-189%"]);
  const doveScale = useTransform(p, [at(END + 0.1), at(END + 1.2)], [0.55, 1]);

  return (
    <section className="word" aria-labelledby="word-title">
      <div className="word__bg" />
      <div className="wrap word__pin">
        <div className="word__copy">
          <span className="eyebrow">The Word</span>
          <h2 id="word-title" className="h2 mt-2">
            Open the book that <em className="serif gold">shapes</em> everything we do.
          </h2>
          <div className="word__steps" aria-live="polite">
            {BIBLE.steps.map((s, i) => (
              <Step key={i} i={i} p={p} current={index === i}>
                <span className="tag">{s.tag}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </Step>
            ))}
          </div>
        </div>

        <div className="bible-col">
          <motion.div
            ref={stage}
            className="bible-stage"
            role="group"
            aria-roledescription="book"
            aria-label={`Bible, page ${index + 1} of ${LAST + 1}. Swipe, tap, or use the arrow keys to turn the page.`}
            tabIndex={0}
            onPanStart={onPanStart}
            onPan={onPan}
            onPanEnd={onPanEnd}
            onTap={onTap}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") { e.preventDefault(); next(); }
              if (e.key === "ArrowLeft") { e.preventDefault(); prev(); }
            }}
          >
            <motion.div className="bible__glow" style={{ opacity: glowOpacity, scale: glowScale, x: "-50%", y: "-50%" }} />
            <motion.div className="bible" style={{ x, y, rotateX, rotateZ, scale }}>
              <div className="bible__shadow" />
              <div className="bible__back" />
              <motion.div className="bible__back bible__back--l" style={{ opacity: backLeft }} />
              <motion.div className="bible__ribbon" style={{ rotateZ: ribbon }} />

              {/* last page: the motto */}
              <div className="bible__base">
                <div className="leaf__z">
                  <div className="page page--r page--motto">
                    <Mark />
                    <p className="page__verse">{BIBLE.motto.verse}</p>
                    <p className="page__ref">{BIBLE.motto.ref}</p>
                    <span className="page__no">8</span>
                  </div>
                </div>
              </div>

              {/* leaves, bottom to top; the top one turns first */}
              {[...BIBLE.leaves].reverse().map((leaf, r) => {
                const i = BIBLE.leaves.length - 1 - r; // turn order
                return (
                  <Leaf key={i} p={p} start={LEAF_START(i)} z={(r + 1) * 1.5}>
                    <Page side="r" verse={leaf.front.verse} reference={leaf.front.ref} no={2 + i * 2} />
                    <Page side="l" verse={leaf.back.verse} reference={leaf.back.ref} no={3 + i * 2} />
                  </Leaf>
                );
              })}

              {/* cover */}
              <Leaf p={p} start={0.25} z={(BIBLE.leaves.length + 1) * 1.5} className="bible__cover">
                <div className="page page--r">
                  <svg className="cover__cross" viewBox="0 0 40 60" aria-hidden="true">
                    <path d="M17 0h6v16h17v6H23v38h-6V22H0v-6h17z" fill="currentColor" />
                  </svg>
                  <p className="cover__title">HOLY BIBLE</p>
                  <p className="cover__sub">The Word of God</p>
                </div>
                <Page side="l" verse={BIBLE.coverInside.verse} reference={BIBLE.coverInside.ref} no={1} />
              </Leaf>
            </motion.div>
            <motion.div className="bible__dove" style={{ opacity: doveOpacity, y: doveY, x: "-50%", scale: doveScale }}>
              <Mark only="dove" />
            </motion.div>
          </motion.div>

          <div className="bible-controls">
            <button className="round-btn round-btn--dark" aria-label="Previous page" disabled={index === 0} onClick={prev}>
              <ChevronLeft />
            </button>
            <div className="word__progress">
              {BIBLE.steps.slice(1).map((_, i) => (
                <Bar key={i} page={page} i={i} onClick={() => { setTouched(true); goTo(i + 1); }} />
              ))}
            </div>
            <button className="round-btn round-btn--gold" aria-label="Next page" disabled={index === LAST} onClick={next}>
              <ChevronRight />
            </button>
          </div>
          <motion.p
            className="bible-hint"
            aria-hidden="true"
            animate={{ opacity: touched ? 0 : 1, y: touched ? 6 : 0 }}
            transition={{ duration: 0.5 }}
          >
            <motion.span
              className="bible-hint__hand"
              animate={reduced ? undefined : { x: [8, -14, 8] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            >
              ←
            </motion.span>
            Swipe or tap to read
          </motion.p>
        </div>
      </div>
    </section>
  );
}

function Leaf({
  p,
  start,
  z,
  className = "leaf",
  children,
}: {
  p: MotionValue<number>;
  start: number;
  z: number;
  className?: string;
  children: React.ReactNode;
}) {
  const rotateY = useTransform(p, [at(start), at(start + 1)], [0, -180]);
  const shade = useTransform(p, [at(start), at(start + 0.5), at(start + 1)], [0, 0.55, 0]);
  return (
    <motion.div className={className} style={{ rotateY, transformOrigin: "0% 50%", ["--shade" as string]: shade }}>
      <div className="leaf__z" style={{ transform: `translateZ(${z}px)` }}>
        {children}
      </div>
    </motion.div>
  );
}

function Page({ side, verse, reference, no }: { side: "l" | "r"; verse: string; reference: string; no: number }) {
  return (
    <div className={`page page--${side}`}>
      <div className="page__rule" />
      <p className="page__verse">{verse}</p>
      <p className="page__ref">{reference}</p>
      <span className="page__no">{no}</span>
    </div>
  );
}

function Step({ i, p, current, children }: { i: number; p: MotionValue<number>; current: boolean; children: React.ReactNode }) {
  // keyframes stay inside 0–1 and never go backwards
  const fade = 0.3;
  const input: number[] = [];
  const op: number[] = [];
  const ys: number[] = [];
  if (i === 0) {
    input.push(0); op.push(1); ys.push(0);
  } else {
    const s = STEP_EDGES[i - 1];
    input.push(at(s), at(s + fade)); op.push(0, 1); ys.push(24, 0);
  }
  if (i === LAST) {
    input.push(1); op.push(1); ys.push(0);
  } else {
    const e = STEP_EDGES[i];
    input.push(at(e - fade * 0.2), at(e + fade * 0.6)); op.push(1, 0); ys.push(0, -24);
  }
  const opacity = useTransform(p, input, op);
  const y = useTransform(p, input, ys);
  return (
    <motion.div className="word__step" style={{ opacity, y, pointerEvents: current ? "auto" : "none" }} aria-hidden={!current}>
      {children}
    </motion.div>
  );
}

function Bar({ page, i, onClick }: { page: MotionValue<number>; i: number; onClick: () => void }) {
  const scaleX = useTransform(page, [i, i + 1], [0, 1]);
  return (
    <button className="word__dot" aria-label={`Go to spread ${i + 1}`} onClick={onClick}>
      <i>
        <motion.b style={{ scaleX, originX: 0 }} />
      </i>
    </button>
  );
}
