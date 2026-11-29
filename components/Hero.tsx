"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { SITE } from "@/lib/content";
import { usePageReady } from "./Transition";
import { Reveal, SplitText } from "./Motion";
import { Btn } from "./Links";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const ready = usePageReady();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  // scrolling away: the framed photo grows to full bleed while the copy drifts up and fades
  const inset = useTransform(scrollYProgress, [0, 1], [10, 0]);
  const radius = useTransform(scrollYProgress, [0, 1], [34, 0]);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1, 1.18]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const cardY = useTransform(scrollYProgress, [0, 1], [0, -200]);

  return (
    <section ref={ref} className="hero">
      <motion.div
        className="media hero__media"
        style={{ inset, borderRadius: radius }}
        initial={{ scale: 1.12 }}
        animate={{ scale: ready ? 1 : 1.12 }}
        transition={{ duration: 2, ease: [0.16, 1, 0.3, 1] }}
      >
        <motion.div className="media__fill" style={{ scale: imgScale }}>
          <Image src="/img/hero.jpg" alt="Worship at the Church of the Nazarene, Gatenga" fill priority sizes="100vw" />
        </motion.div>
      </motion.div>

      <motion.aside className="hero__card" style={{ y: cardY, opacity: copyOpacity }}>
        <Reveal intro delay={0.5} y={30}>
          <span className="chip chip--gold">Sundays</span>
          <strong>Every Sunday · {SITE.serviceTime}</strong>
          <p>Gatenga, Kicukiro, Kigali. Everyone is welcome, come as you are.</p>
          <p className="verse mt-2">“Holiness unto the Lord.”</p>
        </Reveal>
      </motion.aside>

      <motion.div className="wrap hero__inner" style={{ y: copyY, opacity: copyOpacity }}>
        <Reveal intro as="span" className="eyebrow" y={20}>
          Murakaza neza · Welcome home
        </Reveal>
        <SplitText as="h1" intro className="h-hero hero__title mt-2" accent="gold" text="Find your place in God’s family, here in *Gatenga.*" />
        <div className="hero__row">
          <Reveal intro delay={0.2} as="p" className="hero__lead">
            A local congregation of the global Church of the Nazarene: a Christian, holiness and missional people, making
            Christlike disciples in the nations.
          </Reveal>
          <Reveal intro delay={0.3} className="hero__actions">
            <Btn href="/visit/" variant="btn--light">Plan a visit</Btn>
            <Btn href="/about/" variant="btn--ghost">Who we are</Btn>
          </Reveal>
        </div>
      </motion.div>
    </section>
  );
}
