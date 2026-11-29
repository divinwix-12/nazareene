"use client";

import { createRef, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useInView, useScroll, useTransform } from "framer-motion";
import { BELIEFS, GALLERY, GALLERY_RATIOS, LOGO_PARTS, MINISTRIES, VALUES } from "@/lib/content";
import { ChevronLeft, ChevronRight, CloseIcon, Mark, MarkGroup, type MarkPart } from "./Mark";
import { Media, RevealGroup, RevealItem, EASE_OUT } from "./Motion";
import { TLink } from "./Links";

/* ---------------------------------------------------------
   Ministries rail: swipe / drag / buttons
--------------------------------------------------------- */
export function MinistryRail() {
  const rail = useRef<HTMLDivElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });
  const drag = useRef({ down: false, x: 0, left: 0, moved: false });

  const update = () => {
    const el = rail.current;
    if (!el) return;
    setEdge({ start: el.scrollLeft <= 4, end: el.scrollLeft >= el.scrollWidth - el.clientWidth - 4 });
  };
  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const step = (dir: number) => {
    const el = rail.current;
    const card = el?.querySelector(".rail__card");
    if (!el || !card) return;
    el.scrollBy({ left: dir * (card.getBoundingClientRect().width + 20), behavior: "smooth" });
  };

  return (
    <>
      <div className="section-head">
        <div>
          <motion.span className="eyebrow" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
            Ministries
          </motion.span>
          <h2 className="h2 mt-2">Explore our ministries</h2>
        </div>
        <div className="section-head__aside">
          <span>(0{MINISTRIES.length}) Ministries</span>
          <div className="slider-nav">
            <button className="round-btn" aria-label="Previous" disabled={edge.start} onClick={() => step(-1)}>
              <ChevronLeft />
            </button>
            <button className="round-btn round-btn--fill" aria-label="Next" disabled={edge.end} onClick={() => step(1)}>
              <ChevronRight />
            </button>
          </div>
        </div>
      </div>
      <RevealGroup className="rail">
        <div
          ref={rail}
          className="rail__track"
          onScroll={update}
          onPointerDown={(e) => {
            if (e.pointerType !== "mouse" || !rail.current) return;
            drag.current = { down: true, x: e.clientX, left: rail.current.scrollLeft, moved: false };
          }}
          onPointerMove={(e) => {
            const d = drag.current;
            if (!d.down || !rail.current) return;
            const dx = e.clientX - d.x;
            if (Math.abs(dx) > 4) {
              d.moved = true;
              rail.current.classList.add("is-dragging");
            }
            rail.current.scrollLeft = d.left - dx;
          }}
          onPointerUp={() => {
            drag.current.down = false;
            setTimeout(() => rail.current?.classList.remove("is-dragging"), 0);
          }}
          onPointerLeave={() => {
            drag.current.down = false;
            rail.current?.classList.remove("is-dragging");
          }}
          onClickCapture={(e) => {
            if (drag.current.moved) {
              e.preventDefault();
              e.stopPropagation();
              drag.current.moved = false;
            }
          }}
          onDragStart={(e) => e.preventDefault()}
        >
          {MINISTRIES.map((m) => (
            <RevealItem key={m.slug} className={`rail__card ${m.wide ? "rail__card--wide" : ""}`}>
              <TLink href={`/ministries/#${m.slug}`} className="rail__link">
                <Media src={m.img} alt={m.name} tint parallax={false} reveal={false} sizes="(max-width: 860px) 80vw, 30vw">
                  <div className="media__tags">
                    {m.chips.map((c, i) => (
                      <span key={c} className={`chip ${i === 0 ? "chip--gold" : ""}`}>
                        {c}
                      </span>
                    ))}
                  </div>
                  <figcaption>
                    <h3>{m.name}</h3>
                    <p>{m.card}</p>
                  </figcaption>
                </Media>
              </TLink>
            </RevealItem>
          ))}
          <span className="rail__end" />
        </div>
      </RevealGroup>
    </>
  );
}

/* ---------------------------------------------------------
   Core values: sticky cards that shrink as the next arrives
--------------------------------------------------------- */
export function ValueStack() {
  const refs = useMemo(() => VALUES.map(() => createRef<HTMLElement>()), []);
  return (
    <div className="stack">
      {VALUES.map((v, i) => (
        <StackCard key={v.name} i={i} self={refs[i]} next={refs[i + 1] ?? null}>
          <div className="stack__num">0{i + 1}</div>
          <div>
            <h3>
              A <em>{v.name}</em> people
            </h3>
            <p>{v.text}</p>
            <p className="verse-ref">{v.verse}</p>
          </div>
        </StackCard>
      ))}
    </div>
  );
}

function StackCard({
  i,
  self,
  next,
  children,
}: {
  i: number;
  self: React.RefObject<HTMLElement | null>;
  next: React.RefObject<HTMLElement | null> | null;
  children: React.ReactNode;
}) {
  const { scrollYProgress } = useScroll({ target: next ?? self, offset: ["start end", "start 30%"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, next ? 0.93 : 1]);
  const brightness = useTransform(scrollYProgress, [0, 1], [1, next ? 0.82 : 1]);
  const filter = useTransform(brightness, (b) => `brightness(${b})`);
  return (
    <motion.article ref={self} className="stack__card" style={{ ["--i" as string]: i, scale, filter }}>
      {children}
    </motion.article>
  );
}

/* ---------------------------------------------------------
   Logo meaning: the mark assembles, then hover lights each part
--------------------------------------------------------- */
export function LogoMeaning() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -25% 0px" });
  const [active, setActive] = useState<MarkPart | null>(null);
  const dim = (p: MarkPart) => (active && active !== p ? 0.22 : 1);

  return (
    <div className="wrap logo-meaning">
      <motion.div
        ref={ref}
        className="logo-meaning__art"
        initial={{ opacity: 0, scale: 0.94 }}
        animate={inView ? { opacity: 1, scale: 1 } : undefined}
        transition={{ duration: 1.1, ease: EASE_OUT }}
      >
        <motion.span className="ring" initial={{ scale: 0.6, opacity: 0 }} animate={inView ? { scale: 1, opacity: 1 } : undefined} transition={{ duration: 1.4, ease: EASE_OUT }} />
        <svg viewBox="0 0 149 126" fill="currentColor" aria-hidden="true">
          <motion.g
            style={{ fill: "var(--mk-bible, currentColor)" }}
            initial={{ y: 40, opacity: 0 }}
            animate={inView ? { y: 0, opacity: dim("bible") } : undefined}
            transition={{ duration: active === null ? 1.2 : 0.4, ease: EASE_OUT }}
          >
            <MarkGroup part="bible" />
          </motion.g>
          <motion.g
            style={{ fill: "var(--mk-cross, currentColor)", originX: "50%", originY: "0%" }}
            initial={{ y: -60, rotate: -25, opacity: 0 }}
            animate={inView ? { y: 0, rotate: 0, opacity: dim("cross") } : undefined}
            transition={{ duration: active === null ? 1.2 : 0.4, ease: [0.34, 1.56, 0.64, 1], delay: active === null ? 0.3 : 0 }}
          >
            <MarkGroup part="cross" />
          </motion.g>
          <motion.g
            style={{ fill: "var(--mk-dove, currentColor)", originX: "50%", originY: "100%" }}
            initial={{ y: 40, scale: 0.6, opacity: 0 }}
            animate={inView ? { y: 0, scale: 1, opacity: dim("dove") } : undefined}
            transition={{ duration: active === null ? 1.4 : 0.4, ease: EASE_OUT, delay: active === null ? 0.5 : 0 }}
          >
            <MarkGroup part="dove" />
          </motion.g>
        </svg>
      </motion.div>
      <div>
        <span className="eyebrow">Our emblem</span>
        <h2 className="h2 mt-2">An open Bible, a dove and a cross</h2>
        <p className="lead mt-2">Our logo represents our global church and what it means to be Nazarene. Hover each part to see it in the mark.</p>
        <RevealGroup as="ul" className={`meaning-list mt-3 ${active ? "has-focus" : ""}`}>
          {LOGO_PARTS.map((l) => (
            <RevealItem
              as="li"
              key={l.part}
              className={active === l.part ? "is-active" : ""}
              tabIndex={0}
              onMouseEnter={() => setActive(l.part)}
              onMouseLeave={() => setActive(null)}
              onFocus={() => setActive(l.part)}
              onBlur={() => setActive(null)}
            >
              <span className="ic">
                <Mark only={l.part} />
              </span>
              <div>
                <h3>{l.title}</h3>
                <p>{l.text}</p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------
   Accordion
--------------------------------------------------------- */
export function Accordion({ items, dark = false }: { items: readonly (readonly [string, string])[]; dark?: boolean }) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <motion.div
      className={`accordion ${dark ? "is-dark" : ""}`}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 1.1, ease: EASE_OUT }}
    >
      {items.map(([q, a], i) => {
        const isOpen = open === i;
        return (
          <div key={q} className={`acc-item ${isOpen ? "is-open" : ""}`}>
            <button className="acc-head" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : i)}>
              <span className="n">{String(i + 1).padStart(2, "0")}</span>
              <span>{q}</span>
              <span className="pm" aria-hidden="true" />
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  className="acc-body"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.55, ease: [0.65, 0, 0.35, 1] }}
                >
                  <p>{a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </motion.div>
  );
}

export function Beliefs() {
  return <Accordion items={BELIEFS} dark />;
}

/* ---------------------------------------------------------
   Gallery with lightbox
--------------------------------------------------------- */
export function Gallery() {
  const [index, setIndex] = useState<number | null>(null);
  const n = GALLERY.length;
  const show = (i: number) => setIndex(((i % n) + n) % n);

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIndex(null);
      if (e.key === "ArrowLeft") show(index - 1);
      if (e.key === "ArrowRight") show(index + 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index]);

  return (
    <>
      <div className="masonry">
        {GALLERY.map((src, i) => (
          <motion.button
            key={src}
            type="button"
            aria-label={`Open photo ${i + 1}`}
            onClick={() => setIndex(i)}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -8% 0px" }}
            transition={{ duration: 1, ease: EASE_OUT, delay: (i % 3) * 0.08 }}
          >
            <Media
              src={src}
              alt={`Life at Church of the Nazarene Gatenga, photo ${i + 1}`}
              className={GALLERY_RATIOS[i % GALLERY_RATIOS.length]}
              tint
              parallax={false}
              reveal={false}
              sizes="(max-width: 860px) 50vw, 33vw"
            />
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {index !== null && (
          <motion.div
            className="lightbox"
            role="dialog"
            aria-label="Photo viewer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            onClick={(e) => e.target === e.currentTarget && setIndex(null)}
          >
            <span className="lightbox__count">
              {String(index + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}
            </span>
            <button className="round-btn lightbox__close" aria-label="Close" onClick={() => setIndex(null)} autoFocus>
              <CloseIcon />
            </button>
            <div className="lightbox__stage">
              <AnimatePresence mode="wait">
                <motion.div
                  key={index}
                  className="lightbox__img"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.45, ease: EASE_OUT }}
                >
                  {/* full-screen viewer uses the AI-upscaled (2160px) version */}
                  <Image
                    src={GALLERY[index].replace("/img/", "/img/large/")}
                    alt={`Photo ${index + 1}`}
                    fill
                    sizes="90vw"
                    onError={(e) => {
                      const img = e.currentTarget;
                      if (img.src.includes("/large/")) img.src = GALLERY[index];
                    }}
                  />
                </motion.div>
              </AnimatePresence>
            </div>
            <div className="lightbox__nav">
              <button className="round-btn" aria-label="Previous photo" onClick={() => show(index - 1)}>
                <ChevronLeft />
              </button>
              <button className="round-btn" aria-label="Next photo" onClick={() => show(index + 1)}>
                <ChevronRight />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
