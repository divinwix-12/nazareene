import { Mark } from "./Mark";
import { Btn, TLink } from "./Links";
import { Marquee, Media, Reveal, SplitText } from "./Motion";

export function PageHero({
  crumb,
  title,
  lead,
  img,
  side,
}: {
  crumb: string;
  title: string;
  lead: string;
  img?: string;
  side?: React.ReactNode;
}) {
  return (
    <section className="page-hero">
      <div className="wrap">
        <Reveal intro className="crumb" y={14}>
          <TLink href="/">Home</TLink>
          <span>/</span>
          <span>{crumb}</span>
        </Reveal>
        <div className="page-hero__grid">
          <SplitText as="h1" intro className="h1" text={title} />
          <Reveal intro delay={0.15}>
            <p className="lead">{lead}</p>
            {side}
          </Reveal>
        </div>
      </div>
      {img && (
        <div className="wrap">
          <Media src={img} alt="" className="page-hero__media" priority sizes="100vw" />
        </div>
      )}
    </section>
  );
}

export function Cta({ title, eyebrow = "Join us", img = "/img/visit.jpg" }: { title: string; eyebrow?: string; img?: string }) {
  return (
    <section className="section section--tight">
      <div className="wrap">
        <div className="cta">
          <Media src={img} alt="" className="cta__media" sizes="100vw" />
          <div className="cta__inner">
            <div>
              <span className="eyebrow">{eyebrow}</span>
              <SplitText as="h2" className="h1 mt-2" text={title} />
            </div>
            <Btn href="/visit/" variant="btn--gold">
              Plan your visit
            </Btn>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ValuesMarquee() {
  return (
    <Marquee>
      <span className="marquee__item">
        Christian <Mark /> <span className="o">Holiness</span> <Mark /> <span className="s">Missional</span> <Mark />
      </span>
    </Marquee>
  );
}

export function SectionHead({ eyebrow, title, lead }: { eyebrow: string; title: string; lead?: string }) {
  return (
    <div className="section-head">
      <div>
        <Reveal as="span" className="eyebrow" y={16}>
          {eyebrow}
        </Reveal>
        <SplitText className="h2 mt-2" text={title} />
      </div>
      {lead && (
        <Reveal as="p" className="lead">
          {lead}
        </Reveal>
      )}
    </div>
  );
}
