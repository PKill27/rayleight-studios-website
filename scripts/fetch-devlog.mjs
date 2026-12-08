// Pulls the studio's latest YouTube uploads into src/data/devlog.json, which
// the Devlog page is built from. Runs as the first step of `npm run build`,
// so the page is as fresh as the last build.
//
// YouTube's public feeds need no API key but only carry the newest 15 uploads
// of each kind. If YouTube can't be reached, the existing file is kept and the
// build carries on.
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const CHANNEL_ID = 'UCylC7Ppx4rNpqBvhpGLCEbQ'; // youtube.com/@Rayleigh-Studios
// YouTube keeps an automatic playlist of each kind of upload per channel.
const PLAYLISTS = {
  videos: `UULF${CHANNEL_ID.slice(2)}`,
  shorts: `UUSH${CHANNEL_ID.slice(2)}`,
};
// Thumbnail files to try, best first. Not every upload has every size.
const THUMBNAILS = {
  videos: ['hq720', 'sddefault', 'hqdefault'],
  shorts: ['oar2', 'hqdefault'],
};

const outFile = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  '../src/data/devlog.json'
);

const decode = (text) =>
  text
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
    .replace(/&#x([0-9a-f]+);/gi, (_, code) => String.fromCodePoint(parseInt(code, 16)))
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&');

const tag = (xml, name) => {
  const match = xml.match(new RegExp(`<${name}[^>]*>([\\s\\S]*?)</${name}>`));
  return match ? decode(match[1]).trim() : '';
};

// "Fixing the demo!  #bowlbig #indiegames" -> "Fixing the demo!"
const cleanTitle = (title) => title.split(/\s+#/)[0].trim() || title.trim();

// The first lines of a description that are prose: no links, no hashtag rows.
function summarize(description) {
  const lines = description
    .split(/\n+/)
    .map((line) => line.trim())
    .filter((line) => line && !/https?:\/\//.test(line) && !line.startsWith('#'));
  const text = lines.join(' ').replace(/\s+#\S+/g, '').replace(/\s+/g, ' ').trim();
  if (text.length <= 220) return text;
  return `${text.slice(0, 220).replace(/\s+\S*$/, '')}…`;
}

async function thumbnailFor(id, names) {
  for (const name of names) {
    const url = `https://i.ytimg.com/vi/${id}/${name}.jpg`;
    const response = await fetch(url, { method: 'HEAD' });
    if (response.ok) return url;
  }
  return `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
}

async function fetchList(kind) {
  const response = await fetch(
    `https://www.youtube.com/feeds/videos.xml?playlist_id=${PLAYLISTS[kind]}`
  );
  if (!response.ok) throw new Error(`YouTube answered ${response.status} for ${kind}`);
  const entries = (await response.text()).split('<entry>').slice(1);
  return Promise.all(
    entries.map(async (entry) => {
      const id = tag(entry, 'yt:videoId');
      return {
        id,
        title: cleanTitle(tag(entry, 'title')),
        published: tag(entry, 'published'),
        summary: summarize(tag(entry, 'media:description')),
        thumbnail: await thumbnailFor(id, THUMBNAILS[kind]),
      };
    })
  );
}

try {
  const [videos, shorts] = await Promise.all([fetchList('videos'), fetchList('shorts')]);
  if (videos.length + shorts.length === 0) throw new Error('YouTube returned no uploads');

  const next = `${JSON.stringify({ videos, shorts }, null, 2)}\n`;
  const current = await readFile(outFile, 'utf8').catch(() => '');
  if (next !== current) await writeFile(outFile, next);
  console.log(
    `devlog: ${videos.length} videos, ${shorts.length} shorts${next === current ? ' (no change)' : ''}`
  );
} catch (error) {
  console.warn(`devlog: could not refresh from YouTube (${error.message}); keeping the saved list`);
}
