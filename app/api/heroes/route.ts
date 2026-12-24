import { HERO_SOURCE, parseHeroSource } from "@/lib/hero-source";
import snapshot from "@/data/heroes.json";

export async function GET() {
  try {
    const response = await fetch(HERO_SOURCE, { next: { revalidate: 86400 }, signal: AbortSignal.timeout(10000) });
    if (!response.ok) throw new Error(`Hero source: ${response.status}`);
    return Response.json({ heroes: parseHeroSource(await response.text()), source: HERO_SOURCE, fallback: false });
  } catch {
    return Response.json({ ...snapshot, fallback: true });
  }
}
