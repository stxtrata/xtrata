// Where the clips' songs are: real ones copied from the live site (fetch-songs.mjs) when there are any, else the
// generated placeholders (make-fixtures.mjs). Each is a self-contained player page, as the live site serves it.
import { existsSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
const real = new URL('../fixtures/real/', import.meta.url);
export const songsDir = existsSync(new URL('songs.json', real)) ? real : new URL('../fixtures/', import.meta.url);
export const songList = async () => JSON.parse(await readFile(new URL('songs.json', songsDir), 'utf8'));
/** The audio inside a song's player page, as bytes and a file extension. */
export async function songAudio(id) {
  const html = await readFile(new URL(id + '.html', songsDir), 'utf8');
  const m = /<source[^>]+src="data:audio\/([a-z0-9]+)[^"]*?base64,([^"]+)"/i.exec(html);
  if (!m) throw new Error('No audio found inside song ' + id);
  return { ext: m[1] === 'mpeg' ? 'mp3' : m[1], bytes: Buffer.from(m[2], 'base64') };
}
