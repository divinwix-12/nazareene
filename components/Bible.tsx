"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { BIBLE } from "@/lib/content";
import { Mark } from "./Mark";

/*
  The Word: a 3D Bible pinned in place (position: sticky) while you scroll.
  It turns to face you, the cover opens, three leaves turn, and the dove of
  the Nazarene emblem rises out of the open book.

  Everything is driven by one scroll progress value (0 → 1), mapped onto a
  timeline measured in "beats" (T beats in total).
*/
const T = 8;
const at = (beat: number) => beat / T;
const LEAF_START = (i: number) => 1.8 + i * 1.4;
const END = LEAF_START(BIBLE.leaves.length - 1) + 1.6; // all leaves turned: the dove rises (beat 6.2)
const STEP_EDGES = [0.55, 2.25, 3.65, 5.05]; // when the copy beside the book changes

export function Bible() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const still = useMotionValue(at(1.6)); // reduced motion: show the first open spread
  const p = reduced ? still : scrollYProgress;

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
    <section ref={ref} className={`word ${reduced ? "is-static" : ""}`} aria-labelledby="word-title">
      <div className="word__sticky">
        <div className="word__bg" />
        <div className="wrap word__pin">
          <div className="word__copy">
            <span className="eyebrow">The Word</span>
            <h2 id="word-title" className="h2 mt-2">
              Open the book that <em className="serif gold">shapes</em> everything we do.
            </h2>
            <div className="word__steps">
              {BIBLE.steps.map((s, i) => (
                <Step key={i} i={i} p={p}>
                  <span className="tag">{s.tag}</span>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </Step>
              ))}
            </div>
            <div className="word__progress" aria-hidden="true">
              <Bar p={p} from={0.3} to={1.5} />
              {BIBLE.leaves.map((_, i) => (
                <Bar key={i} p={p} from={LEAF_START(i)} to={LEAF_START(i) + 1} />
              ))}
            </div>
          </div>

          <div className="bible-stage" aria-hidden="true">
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
          </div>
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

function Step({ i, p, children }: { i: number; p: MotionValue<number>; children: React.ReactNode }) {
  // keyframes must stay inside 0–1 and never go backwards (the browser runs these natively)
  const fade = 0.3;
  const first = i === 0;
  const last = i === BIBLE.steps.length - 1;
  const input: number[] = [];
  const op: number[] = [];
  const ys: number[] = [];
  if (first) {
    input.push(0);
    op.push(1);
    ys.push(0);
  } else {
    const s = STEP_EDGES[i - 1];
    input.push(at(s), at(s + fade));
    op.push(0, 1);
    ys.push(24, 0);
  }
  if (last) {
    input.push(1);
    op.push(1);
    ys.push(0);
  } else {
    const e = STEP_EDGES[i];
    input.push(at(e - fade * 0.2), at(e + fade * 0.6));
    op.push(1, 0);
    ys.push(0, -24);
  }
  const opacity = useTransform(p, input, op);
  const y = useTransform(p, input, ys);
  return (
    <motion.div className="word__step" style={{ opacity, y }} aria-hidden={undefined}>
      {children}
    </motion.div>
  );
}

function Bar({ p, from, to }: { p: MotionValue<number>; from: number; to: number }) {
  const scaleX = useTransform(p, [at(from), at(to)], [0, 1]);
  return (
    <i>
      <motion.b style={{ scaleX, originX: 0 }} />
    </i>
  );
}
