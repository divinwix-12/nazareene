import type { Metadata } from "next";
import { BE_DO_GO, MINISTRIES } from "@/lib/content";
import { Cta, PageHero, ValuesMarquee } from "@/components/Blocks";
import { Media, Reveal, RevealGroup, RevealItem, SplitText } from "@/components/Motion";

export const metadata: Metadata = {
  title: "Ministries",
  description: "Worship, youth (NYI), discipleship (NDI), children, missions (NMI) and compassionate ministries at Nazarene Gatenga.",
};

export default function Ministries() {
  return (
    <>
      <PageHero
        crumb="Ministries"
        title="Ministries for every *season* of life"
        lead="From children to youth to adults, we follow Jesus together in worship, discipleship, mission and compassion."
        img="/img/ministries-hero.jpg"
      />

      <section className="section">
        <div className="wrap min-list">
          {MINISTRIES.map((m, i) => (
            <article key={m.slug} id={m.slug} className="min-item">
              <Media src={m.img} alt={m.name} className="min-item__media" tint />
              <div>
                <Reveal as="span" className="min-item__num" y={16}>
                  0{i + 1} · {m.num}
                </Reveal>
                <SplitText className="h1" text={m.title} />
                <Reveal as="p" className="lead">
                  {m.lead}
                </Reveal>
                <RevealGroup as="ul" className="points">
                  {m.points.map(([a, b]) => (
                    <RevealItem as="li" key={a}>
                      <b>{a}</b>
                      <span>{b}</span>
                    </RevealItem>
                  ))}
                </RevealGroup>
                <Reveal className="chips">
                  {m.chips.map((c) => (
                    <span key={c} className="chip chip--line">
                      {c}
                    </span>
                  ))}
                </Reveal>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section deep">
        <div className="wrap">
          <Reveal as="span" className="eyebrow" y={16}>Nazarene Youth International</Reveal>
          <SplitText className="h1 mt-2" accent="gold" text="Three words that shape our *young people*" />
          <RevealGroup className="bdg">
            {BE_DO_GO.map((b) => (
              <RevealItem key={b.word} className="bdg__item">
                <b>{b.word}</b>
                <h3>{b.title}</h3>
                <p>{b.text}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <ValuesMarquee />

      <Cta title="Find your place to belong, and to serve." eyebrow="Get involved" />
    </>
  );
}
