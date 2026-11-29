"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useLenis } from "lenis/react";
import { YT, type Video } from "@/lib/youtube";

// Every stream uses the same weekly poster as its YouTube thumbnail, so the cards
// use the church's own photos instead (the date and preacher identify each service).
const POSTER = "/img/ministries-hero.jpg";
const CARD_PHOTOS = [1, 3, 5, 7, 9, 12, 14, 17, 22].map((n) => `/img/gallery-${String(n).padStart(2, "0")}.jpg`);
import { EASE_OUT } from "./Motion";

/* eslint-disable @next/next/no-img-element */

function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M8 5.5v13l11-6.5-11-6.5z" fill="currentColor" />
    </svg>
  );
}

/** Player + recent services. Nothing from YouTube loads until a visitor presses play. */
export function VideoHub({ videos }: { videos: Video[] }) {
  const latest = videos[0];
  const [playing, setPlaying] = useState<string | null>(null); // "uploads" or a video id
  const player = useRef<HTMLDivElement>(null);
  const lenis = useLenis();

  const play = (id: string) => {
    setPlaying(id);
    if (player.current) {
      lenis ? lenis.scrollTo(player.current, { offset: -110 }) : player.current.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  const src =
    playing === "uploads"
      ? YT.uploadsEmbed
      : playing
        ? `https://www.youtube.com/embed/${playing}?autoplay=1&rel=0`
        : null;
  const current = playing && playing !== "uploads" ? videos.find((v) => v.id === playing) : latest;

  return (
    <>
      <motion.div
        ref={player}
        className="player"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1.1, ease: EASE_OUT }}
      >
        <AnimatePresence mode="wait">
          {src ? (
            <motion.iframe
              key={src}
              className="player__frame"
              src={src}
              title={current ? `${current.label}${current.speaker ? ` with ${current.speaker}` : ""}` : "Nazarene TV"}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />
          ) : (
            <motion.button
              key="poster"
              className="player__poster"
              onClick={() => play("uploads")}
              aria-label="Play the latest service"
              exit={{ opacity: 0 }}
            >
              <img src={POSTER} alt="" />
              <span className="player__shade" />
              <span className="player__live">
                <i /> Live every Sunday · 8:00 AM
              </span>
              <motion.span className="player__play" whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.95 }}>
                <PlayIcon />
              </motion.span>
              {latest && (
                <span className="player__meta">
                  <small>Latest service · {latest.date}</small>
                  <strong>
                    {latest.label}
                    {latest.speaker ? ` with ${latest.speaker}` : ""}
                  </strong>
                </span>
              )}
            </motion.button>
          )}
        </AnimatePresence>
      </motion.div>

      <div className="section-head mt-4">
        <div>
          <span className="eyebrow">Recent services</span>
          <h2 className="h2 mt-2">Catch up on the Word</h2>
        </div>
        <a className="link-arrow" href={YT.url} target="_blank" rel="noopener">
          All videos on {YT.channelName}
          <svg viewBox="0 0 14 14" fill="none" aria-hidden="true">
            <path d="M3 11 11 3M5 3h6v6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
      </div>

      <motion.ul
        className="videos"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "0px 0px -10% 0px" }}
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.07 } } }}
      >
        {videos.map((v, i) => (
          <motion.li
            key={v.id}
            variants={{ hidden: { opacity: 0, y: 40 }, show: { opacity: 1, y: 0, transition: { duration: 1, ease: EASE_OUT } } }}
          >
            <button className={`vcard ${playing === v.id ? "is-playing" : ""}`} onClick={() => play(v.id)} title={v.title}>
              <span className="vcard__thumb">
                <img src={CARD_PHOTOS[i % CARD_PHOTOS.length]} alt="" loading="lazy" />
                <span className="vcard__yt">YouTube</span>
                <span className="vcard__play">
                  <PlayIcon />
                </span>
                {playing === v.id && <span className="vcard__now">Now playing</span>}
              </span>
              <span className="vcard__date">{v.date}</span>
              <span className="vcard__title">{v.label}</span>
              {v.speaker && <span className="vcard__speaker">with {v.speaker}</span>}
            </button>
          </motion.li>
        ))}
      </motion.ul>
    </>
  );
}
