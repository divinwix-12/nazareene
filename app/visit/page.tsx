import type { Metadata } from "next";
import { FAQS, SITE } from "@/lib/content";
import { Cta, PageHero, SectionHead, ValuesMarquee } from "@/components/Blocks";
import { Accordion } from "@/components/Sections";
import { Reveal, RevealGroup, RevealItem, SplitText } from "@/components/Motion";
import { Btn } from "@/components/Links";

export const metadata: Metadata = {
  title: "Plan a visit",
  description: "Plan your visit to the Church of the Nazarene in Gatenga, Kicukiro, Kigali. Sunday service 8:00 – 11:00 AM.",
};

const STEPS = [
  { title: "Come as you are", text: "Service starts at 8:00 AM. No dress code and no expectations, just a warm welcome at the door." },
  { title: "Worship together", text: "Expect heartfelt worship with the Urufatiro Choir, prayer and a message from the Bible." },
  { title: "Stay and connect", text: "Meet the family afterwards and ask us anything about faith or church life." },
];

export default function Visit() {
  return (
    <>
      <PageHero
        crumb="Visit"
        title="Plan your *visit*"
        lead="Whether it’s your first Sunday or you’re coming home, we’d love to welcome you to our church family in Gatenga."
        img="/img/visit-hero.jpg"
      />

      <section className="section">
        <div className="wrap">
          <SectionHead eyebrow="What to expect" title="Your first Sunday, step by step" />
          <RevealGroup as="ol" className="steps">
            {STEPS.map((s, i) => (
              <RevealItem as="li" key={s.title}>
                <span className="n">0{i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <section className="section section--tight" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <Reveal className="map-card" y={60}>
            <div className="map-card__info">
              <div>
                <span className="eyebrow">Location</span>
                <h2 className="h2 mt-2">Find us in Gatenga</h2>
              </div>
              <dl>
                <div><dt>Where</dt><dd>Gatenga, Kicukiro District<br />Kigali, Rwanda</dd></div>
                <div><dt>When</dt><dd>Every Sunday, {SITE.serviceTime}</dd></div>
                <div><dt>Instagram</dt><dd><a href={SITE.instagram} target="_blank" rel="noopener">{SITE.instagramHandle}</a></dd></div>
                <div><dt>Church family</dt><dd>Church of the Nazarene · Africa Region</dd></div>
              </dl>
              <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                <Btn href={SITE.maps} variant="btn--light" external>Open in Maps</Btn>
                <Btn href={SITE.instagramDM} variant="btn--ghost" external>Message us</Btn>
              </div>
            </div>
            <div className="map-card__map">
              <iframe title="Map of Gatenga, Kigali" loading="lazy" referrerPolicy="no-referrer-when-downgrade" src={SITE.mapEmbed} />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="wrap split split--wide">
          <div className="sticky-col">
            <Reveal as="span" className="eyebrow" y={16}>Questions</Reveal>
            <SplitText className="h2 mt-2" text="Good to *know*" />
            <Reveal as="p" className="lead mt-2">Can’t find what you’re looking for? Send us a message on Instagram.</Reveal>
          </div>
          <Accordion items={FAQS} />
        </div>
      </section>

      <ValuesMarquee />

      <Cta title="We can’t wait to meet you." eyebrow="See you Sunday" img="/img/visit-hero.jpg" />
    </>
  );
}
