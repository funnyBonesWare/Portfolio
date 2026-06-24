import { createServerFn } from "@tanstack/react-start";

export type MediumPost = {
  title: string;
  link: string;
  pubDate: string;
  excerpt: string;
  categories: string[];
  thumbnail: string | null;
};

const MEDIUM_FEED_URL = "https://medium.com/feed/@sahilsamimsiddiqui";

function decodeEntities(s: string): string {
  return s
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&apos;/g, "'")
    .replace(/&nbsp;/g, " ")
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)));
}

function stripCdata(s: string): string {
  return s.replace(/^<!\[CDATA\[/, "").replace(/\]\]>$/, "");
}

function pick(item: string, tag: string): string {
  const m = item.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`));
  return m ? stripCdata(m[1].trim()) : "";
}

function pickAll(item: string, tag: string): string[] {
  const out: string[] = [];
  const re = new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`, "g");
  let m: RegExpExecArray | null;
  while ((m = re.exec(item)) !== null) out.push(stripCdata(m[1].trim()));
  return out;
}

function parseRss(xml: string, limit = 6): MediumPost[] {
  const items: MediumPost[] = [];
  const re = /<item>([\s\S]*?)<\/item>/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(xml)) !== null && items.length < limit) {
    const item = m[1];
    const title = decodeEntities(pick(item, "title"));
    const link = decodeEntities(pick(item, "link"));
    const pubDate = pick(item, "pubDate");
    const contentEncoded = pick(item, "content:encoded") || pick(item, "description");
    const categories = pickAll(item, "category").map(decodeEntities);

    const thumbMatch = contentEncoded.match(/<img[^>]+src=["']([^"']+)["']/);
    const thumbnail = thumbMatch ? thumbMatch[1] : null;

    const text = decodeEntities(
      contentEncoded.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim(),
    );
    const excerpt = text.length > 180 ? text.slice(0, 180).trimEnd() + "…" : text;

    items.push({ title, link, pubDate, excerpt, categories, thumbnail });
  }
  return items;
}

export const getMediumPosts = createServerFn({ method: "GET" }).handler(
  async (): Promise<MediumPost[]> => {
    try {
      const res = await fetch(MEDIUM_FEED_URL, {
        headers: {
          "User-Agent": "Mozilla/5.0 (Lovable Portfolio Bot)",
          Accept: "application/rss+xml, application/xml, text/xml",
        },
      });
      if (!res.ok) return [];
      const xml = await res.text();
      return parseRss(xml, 6);
    } catch {
      return [];
    }
  },
);
