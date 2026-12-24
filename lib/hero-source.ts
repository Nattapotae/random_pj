import { ROLES, type Hero, type Role } from "./randomizer";

export const HERO_SOURCE = "https://www.rov.in.th/hero";

export function parseHeroSource(html: string): Hero[] {
  const heroes = new Map<string, Hero>();
  // Read JSON strings from the site's streamed payload; never execute remote scripts.
  const chunks = [...html.matchAll(/self\.__next_f\.push\(\[1,("(?:[^"\\]|\\.)*")\]\)/g)];
  for (const chunk of chunks) {
    const payload: string = JSON.parse(chunk[1]);
    for (const match of payload.matchAll(/\{"name":"(?:[^"\\]|\\.)*","slug":"[^"\\]+","href":"[^"\\]+","image":"[^"\\]+","roles":\[[^\]]*\]\}/g)) {
      const item = JSON.parse(match[0]);
      const roles = item.roles.map((role: unknown) => role === "Carry" ? "Marksman" : role)
        .filter((role: unknown): role is Role => ROLES.includes(role as Role));
      if (typeof item.name === "string" && typeof item.slug === "string" && roles.length) {
        const imageUrl = new URL(item.image, HERO_SOURCE);
        const image = imageUrl.protocol === "https:" && imageUrl.hostname === "cdn-webth.garenanow.com"
          ? imageUrl.href : undefined;
        heroes.set(item.slug, { name: item.name, slug: item.slug, roles, image });
      }
    }
  }
  if (heroes.size < 50 || ROLES.some((role) => ![...heroes.values()].some((hero) => hero.roles.includes(role)))) {
    throw new Error("ข้อมูลฮีโร่จากแหล่งที่มาไม่ครบหรือรูปแบบเปลี่ยนไป");
  }
  return [...heroes.values()];
}
