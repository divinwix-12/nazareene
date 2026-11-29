import type { Metadata } from "next";
import { SITE } from "@/lib/content";
import { PageHero } from "@/components/Blocks";
import { Gallery } from "@/components/Sections";
import { Reveal, SplitText } from "@/components/Motion";
import { Btn } from "@/components/Links";
import { InstagramIcon } from "@/components/Mark";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Photos of worship, fellowship and service at the Church of the Nazarene in Gatenga, Kigali.",
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        crumb="Gallery"
        title="Life at *Gatenga*"
        lead="Moments of worship, fellowship and service from our church family. Follow along on Instagram for the latest."
        side={
          <div className="mt-2">
            <Btn href={SITE.instagram} external>
              <InstagramIcon /> {SITE.instagramHandle}
            </Btn>
          </div>
        }
      />

      <section className="section section--tight" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <Gallery />
        </div>
      </section>

      <section className="section dark center">
        <div className="wrap">
          <Reveal as="span" className="eyebrow" y={16}>Follow along</Reveal>
          <SplitText className="h-hero mt-2" accent="gold" text="@nazarene_*gatenga*" />
          <Reveal as="p" className="lead mt-2" style={{ marginInline: "auto", textAlign: "center" }}>
            Service highlights, announcements and stories from our church family, every week on Instagram.
          </Reveal>
          <Reveal className="mt-3">
            <Btn href={SITE.instagram} variant="btn--gold" external>Open Instagram</Btn>
          </Reveal>
        </div>
      </section>
    </>
  );
}
