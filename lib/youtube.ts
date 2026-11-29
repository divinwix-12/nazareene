// YouTube channel "Nazarene TV" (Church of the Nazarene Gatenga Parish).
// Recent videos are read from the channel's public feed at build time; if that
// fails, the saved snapshot is used so the build never breaks.
import snapshot from "./videos.snapshot.json";

export const YT = {
  channelId: "UCBHb7vBWv5hAD5W-V_UxVSw",
  channelName: "Nazarene TV",
  handle: "@nazarenegatenga",
  url: "https://www.youtube.com/@nazarenegatenga",
  live: "https://www.youtube.com/@nazarenegatenga/live",
  subscribe: "https://www.youtube.com/@nazarenegatenga?sub_confirmation=1",
  // the channel's "uploads" playlist always starts with the newest video or stream
  uploadsEmbed: "https://www.youtube.com/embed/videoseries?list=UUBHb7vBWv5hAD5W-V_UxVSw&rel=0&autoplay=1",
};

type RawVideo = { id: string; title: string; published: string };

export type Video = RawVideo & {
  label: string; // "Sunday service"
  speaker: string | null; // "Rev Ndateba Levi"
  date: string; // "29 Nov 2026"
  live: boolean;
};

const decode = (s: string) =>
  s.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">");

function parseFeed(xml: string): RawVideo[] {
  return xml
    .split("<entry>")
    .slice(1)
    .map((e) => ({
      id: /<yt:videoId>([^<]+)</.exec(e)?.[1] ?? "",
      title: decode(/<title>([^<]+)</.exec(e)?.[1] ?? ""),
      published: /<published>([^<]+)</.exec(e)?.[1] ?? "",
    }))
    .filter((v) => v.id);
}

const titleCase = (s: string) =>
  s
    .toLowerCase()
    .replace(/\./g, ". ")
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ")
    .replace(/\. /g, ". ")
    .trim();

/** "LIVE🔴 … AMATERANIRO YO KUCYUMWERU HAMWE NA REV  NDATEBA LEVI 29/11…" → speaker "Rev Ndateba Levi" */
function describe(v: RawVideo): Video {
  const t = v.title;
  let speaker: string | null = null;
  const m = /HAMWE NA\s+(.+)$/i.exec(t);
  if (m) {
    const name = m[1].replace(/[\s/]*\d.*$/, "").replace(/[|·-]+$/, "").trim();
    speaker = name ? titleCase(name) : null;
  }
  const second = /YA KABIRI|\(2\)/i.test(t);
  const sunday = /CYUMWERU|CYUMERU|SUNDAY/i.test(t);
  const label = sunday ? (second ? "Sunday service · second service" : "Sunday service") : t.length > 60 ? t.slice(0, 57) + "…" : t;
  const date = new Date(v.published).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
  return { ...v, label, speaker, date, live: /LIVE/i.test(t) };
}

export async function getVideos(limit = 9): Promise<Video[]> {
  let raw: RawVideo[] = [];
  try {
    const res = await fetch(`https://www.youtube.com/feeds/videos.xml?channel_id=${YT.channelId}`, {
      cache: "force-cache",
      signal: AbortSignal.timeout(8000),
    });
    if (res.ok) raw = parseFeed(await res.text());
  } catch {
    /* offline build: fall back to the snapshot */
  }
  if (!raw.length) raw = snapshot as RawVideo[];
  return raw.slice(0, limit).map(describe);
}

export const thumb = (id: string, size: "hq" | "max" = "hq") =>
  `https://i.ytimg.com/vi/${id}/${size === "max" ? "maxresdefault" : "hqdefault"}.jpg`;
