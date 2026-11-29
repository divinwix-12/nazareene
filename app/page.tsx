import { GALLERY, REGIONS, SITE, STATS } from "@/lib/content";
import { Hero } from "@/components/Hero";
import { Bible } from "@/components/Bible";
import { MinistryRail } from "@/components/Sections";
import { Counter, Media, Reveal, RevealGroup, RevealItem, SplitText, WordFill } from "@/components/Motion";
import { Btn, TLink } from "@/components/Links";
import { Cta, ValuesMarquee } from "@/components/Blocks";
import { Arrow, InstagramIcon } from "@/components/Mark";

export default function Home() {
  return (
    <>
      <Hero />

      <section className="section intro">
        <div className="wrap intro__grid">
          <div className="intro__left">
            <SplitText className="h2" text="Your church family in the heart of *Kicukiro*" />
            <Media src="/img/intro-1.jpg" alt="Our congregation gathered for worship" tint />
          </div>
          <div className="intro__right">
            <div className="intro__pair">
              <Media src="/img/intro-2.jpg" alt="Worship at Nazarene Gatenga" sizes="25vw" />
              <Media src="/img/intro-3.jpg" alt="Fellowship at church" sizes="25vw" delay={0.15} />
            </div>
            <Reveal className="intro__about">
              <h3>About us</h3>
              <div className="intro__cols">
                <p>
                  We believe a church is a cluster of believers, not a building. In Gatenga we gather to worship, to grow in the
                  Scriptures and to care for one another and for our neighbours.
                </p>
                <p>
                  Whether you are exploring faith for the first time or looking for a church home in Kigali, there is a seat for
                  you, and a family ready to walk with you.
                </p>
              </div>
            </Reveal>
            <WordFill
              className="intro__statement"
              text="To make Christlike disciples in the nations, beginning with our neighbours right here in Gatenga."
            />
            <Reveal>
              <TLink className="link-arrow" href="/about/">
                Our story and beliefs <Arrow />
              </TLink>
            </Reveal>
          </div>
        </div>
      </section>

      <ValuesMarquee />

      <Bible />

      <section className="section">
        <div className="wrap">
          <MinistryRail />
        </div>
      </section>

      <section className="section section--tight">
        <div className="wrap">
          <Reveal className="service" y={60}>
            <div className="service__portrait cutout">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/img/team/leader-1.png" alt={SITE.pastor} loading="lazy" />
            </div>
            <div className="service__info">
              <span className="eyebrow">Sunday service</span>
              <SplitText className="h1 mt-2" accent="gold" text={`Every Sunday, *${SITE.serviceTime}*`} />
              <dl className="service__list">
                <div><dt>Host</dt><dd>{SITE.pastor}</dd></div>
                <div><dt>Worship</dt><dd>{SITE.choir}</dd></div>
                <div><dt>Where</dt><dd>Nazarene Gatenga, Kicukiro, Kigali</dd></div>
              </dl>
              <div className="service__actions">
                <Btn href="/visit/" variant="btn--gold">Plan your visit</Btn>
                <Btn href="/watch/" variant="btn--ghost"><span className="live-dot" aria-hidden="true" /> Watch live</Btn>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section green">
        <div className="wrap">
          <div className="globe-row">
            <div>
              <Reveal as="span" className="eyebrow" y={16}>A global family</Reveal>
              <SplitText className="h1 mt-2" accent="gold" text="One church in *165* world areas" />
            </div>
            <Reveal>
              <p className="lead">
                Gatenga is part of the Church of the Nazarene, the largest denomination in the classical Wesleyan-Holiness
                tradition, with roots reaching back to 1908.
              </p>
              <div className="regions">
                {REGIONS.map((r) => (
                  <span key={r} className={r === "Africa" ? "is-home" : undefined}>{r}</span>
                ))}
              </div>
            </Reveal>
          </div>
          <RevealGroup className="stats">
            {STATS.map((s) => (
              <RevealItem key={s.label} className="stat">
                <div className="stat__num"><Counter value={s.value} /></div>
                <div className="stat__label">{s.label}</div>
              </RevealItem>
            ))}
          </RevealGroup>
          <p className="small mt-3" style={{ opacity: 0.6 }}>
            Figures from <a href="https://nazarene.org/" target="_blank" rel="noopener" style={{ textDecoration: "underline" }}>nazarene.org</a>.
          </p>
        </div>
      </section>

      <Cta title="There’s a seat saved for you this Sunday." />

      <section className="section section--tight">
        <div className="wrap">
          <div className="flex-between" style={{ marginBottom: "clamp(24px,3vw,40px)" }}>
            <div>
              <Reveal as="span" className="eyebrow" y={16}>From Instagram</Reveal>
              <SplitText className="h2 mt-2" text="Life at Gatenga" />
            </div>
            <Reveal style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              <Btn href="/gallery/" variant="btn--ghost" small>View gallery</Btn>
              <Btn href={SITE.instagram} small external>
                <InstagramIcon /> {SITE.instagramHandle}
              </Btn>
            </Reveal>
          </div>
          <RevealGroup className="ig-grid">
            {GALLERY.slice(0, 6).map((src, i) => (
              <RevealItem key={src}>
                <a href={SITE.instagram} target="_blank" rel="noopener" aria-label="View on Instagram">
                  <Media src={src} alt={`Church life in Gatenga, photo ${i + 1}`} parallax={false} reveal={false} sizes="(max-width: 760px) 33vw, 16vw" />
                </a>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>
    </>
  );
}
