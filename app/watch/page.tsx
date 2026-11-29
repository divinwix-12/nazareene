import type { Metadata } from "next";
import { getVideos, YT } from "@/lib/youtube";
import { SITE } from "@/lib/content";
import { Cta, PageHero } from "@/components/Blocks";
import { VideoHub } from "@/components/Watch";
import { Btn } from "@/components/Links";

export const metadata: Metadata = {
  title: "Watch live",
  description: "Watch the Sunday service of the Church of the Nazarene Gatenga live on YouTube (Nazarene TV), every Sunday from 8:00 AM, and catch up on recent messages.",
};

export default async function Watch() {
  const videos = await getVideos(9);
  return (
    <>
      <PageHero
        crumb="Watch"
        title="Worship with us, *wherever* you are"
        lead={`Our Sunday service streams live on ${YT.channelName}, our YouTube channel, every Sunday from 8:00 AM Kigali time. Join in from home, or catch up on recent messages.`}
        side={
          <div className="hero-actions-row mt-2">
            <Btn href={YT.live} external>
              <span className="live-dot" aria-hidden="true" /> Watch live
            </Btn>
            <Btn href={YT.subscribe} variant="btn--ghost" external>
              Subscribe
            </Btn>
          </div>
        }
      />

      <section className="section section--tight" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <VideoHub videos={videos} />
        </div>
      </section>

      <Cta title={`Better still, worship with us in person. Sundays ${SITE.serviceTime}.`} eyebrow="Visit us" />
    </>
  );
}
