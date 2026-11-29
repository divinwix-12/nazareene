import type { Metadata } from "next";
import { ESSENTIALS, LEADERS, TIMELINE } from "@/lib/content";
import { Cta, PageHero, SectionHead } from "@/components/Blocks";
import { Beliefs, LogoMeaning, ValueStack } from "@/components/Sections";
import { Media, Reveal, RevealGroup, RevealItem, SplitText } from "@/components/Motion";
import { Btn } from "@/components/Links";

export const metadata: Metadata = {
  title: "About",
  description: "Our story, mission, vision, core values and beliefs as part of the global Church of the Nazarene.",
};

export default function About() {
  return (
    <>
      <PageHero
        crumb="About"
        title="A Christian, holiness and *missional* people"
        lead="We are the Church of the Nazarene in Gatenga: one congregation in a global family that began in 1908 and now worships in 165 world areas."
        img="/img/about-hero.jpg"
      />

      <section className="section">
        <div className="wrap split split--wide">
          <div className="sticky-col">
            <Reveal as="span" className="eyebrow" y={16}>Our story</Reveal>
            <SplitText className="h2 mt-2" text="Rooted in a global movement of *holiness*" />
            <Media src="/img/story.jpg" alt="Preaching at Nazarene Gatenga" className="mt-3" style={{ aspectRatio: "4 / 3" }} />
          </div>
          <div>
            <Reveal className="prose">
              <p>
                The Church of the Nazarene traces its anniversary to 1908. Its founders came together from across the holiness
                movement to form one people, and through evangelism, compassionate ministries and education the church went on
                to become a people of many cultures and tongues.
              </p>
              <p>
                Two themes illuminate the Nazarene story: <strong>unity in holiness</strong> and <strong>a mission to the world</strong>.
                More than a century later, those same two themes shape our life together in Gatenga.
              </p>
            </Reveal>
            <RevealGroup as="ol" className="timeline">
              {TIMELINE.map((t) => (
                <RevealItem as="li" key={t.year} className={t.gold ? "is-gold" : undefined}>
                  <div className="yr">{t.year}</div>
                  <p>{t.text}</p>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </div>
      </section>

      <section className="section dark mission-band">
        <div className="wrap">
          <Reveal as="span" className="eyebrow" y={16}>Mission &amp; vision</Reveal>
          <SplitText className="h1 mt-2" accent="gold" text="To make Christlike disciples in the *nations.*" />
          <Reveal as="p" className="lead">
            Our Statement of Mission defines who we are, why we exist, and our reason for being. We are commissioned to take the
            good news of life in Jesus Christ to people everywhere, and to spread the message of scriptural holiness across the
            lands.
          </Reveal>
          <RevealGroup className="mv-grid">
            <RevealItem className="mv-card">
              <span className="k">Our vision</span>
              <p>To transform people, communities, and nations.</p>
            </RevealItem>
            <RevealItem className="mv-card">
              <span className="k">Essentials of our mission</span>
              <p>Evangelism · Sanctification · Discipleship · Compassion</p>
            </RevealItem>
          </RevealGroup>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <SectionHead
            eyebrow="Core values"
            title="Who we are, in three words"
            lead="Our core values are the essence of our identity. They support the vision of our denomination and shape our culture."
          />
          <ValueStack />
        </div>
      </section>

      <section className="section mint-2">
        <LogoMeaning />
      </section>

      <section className="section">
        <div className="wrap">
          <SectionHead
            eyebrow="Nazarene Essentials"
            title="Seven marks of every Nazarene church"
            lead="Why the Church of the Nazarene exists as a worldwide holiness and Great Commission movement in the Wesleyan-Arminian tradition."
          />
          <RevealGroup as="ol" className="essentials">
            {ESSENTIALS.map(([h, p]) => (
              <RevealItem as="li" key={h}>
                <h3>{h}</h3>
                <p>{p}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <section className="section dark">
        <div className="wrap split split--wide">
          <div className="sticky-col">
            <Reveal as="span" className="eyebrow" y={16}>Statement of beliefs</Reveal>
            <SplitText className="h2 mt-2" accent="gold" text="What we *believe*" />
            <Reveal as="p" className="lead mt-2">
              Our Articles of Faith are our foundational beliefs. They set out the essential truths that guide every area of
              practice.
            </Reveal>
            <Reveal className="mt-3">
              <Btn href="https://nazarene.org/what-we-believe/" variant="btn--light" external>Read all Articles of Faith</Btn>
            </Reveal>
          </div>
          <Beliefs />
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <SectionHead eyebrow="Leadership" title="Meet our leaders" />
          <RevealGroup className="team">
            {LEADERS.map((l) => (
              <RevealItem key={l.name}>
                <figure>
                  <div className="cutout">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={l.img} alt={l.name} loading="lazy" />
                  </div>
                  <figcaption>
                    <strong>{l.name}</strong>
                    <span>{l.role}</span>
                  </figcaption>
                </figure>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <Cta title="Come and see what God is doing in Gatenga." eyebrow="Visit us" />
    </>
  );
}
