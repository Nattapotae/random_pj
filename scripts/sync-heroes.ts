import { mkdir, readFile, writeFile } from "node:fs/promises";
import { HERO_SOURCE, parseHeroSource } from "../lib/hero-source";

const localFile = process.argv[2];
const html = localFile ? await readFile(localFile, "utf8") : await (async () => {
  const response = await fetch(HERO_SOURCE, { signal: AbortSignal.timeout(15000) });
  if (!response.ok) throw new Error(`Hero source: ${response.status}`);
  return response.text();
})();
const heroes = parseHeroSource(html);
await mkdir("data", { recursive: true });
await writeFile("data/heroes.json", JSON.stringify({ heroes, source: HERO_SOURCE, fetchedAt: new Date().toISOString() }, null, 2) + "\n");
console.log(`Saved ${heroes.length} heroes from ${HERO_SOURCE}`);
