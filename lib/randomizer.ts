export const ROLES = ["Tank", "Fighter", "Marksman", "Mage", "Assassin", "Support"] as const;
export type Role = (typeof ROLES)[number];
export type Team = "A" | "B";
export type Hero = { name: string; slug: string; roles: Role[]; image?: string };
export type Player = { name: string; team?: Team; role?: Role; hero?: Hero; isReserve?: boolean };
export type Preferences = Record<string, Role[]>;
export const TEAM_SIZE = 5;

export function shuffle<T>(items: readonly T[]): T[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

export function parseNames(input: string): string[] {
  const seen = new Set<string>();
  return input.split("\n").map((name) => name.trim()).filter((name) => {
    if (!name || seen.has(name.toLowerCase())) return false;
    seen.add(name.toLowerCase());
    return true;
  });
}

export function splitTeams(names: string[], marks: Record<string, Team | "">): Player[] {
  const players: Player[] = names.filter((name) => marks[name]).map((name) => ({ name, team: marks[name] as Team }));
  let countA = players.filter((player) => player.team === "A").length;
  let countB = players.length - countA;
  for (const name of shuffle(names.filter((name) => !marks[name]))) {
    const team = countA <= countB ? "A" : "B";
    players.push({ name, team });
    if (team === "A") countA++; else countB++;
  }
  return players;
}

export function preserveTeams(names: string[], marks: Record<string, Team | "">, previous: Player[]): Player[] {
  return names.map((name) => {
    const player = previous.find((entry) => entry.name === name);
    return { ...player, name, team: marks[name] || player?.team };
  });
}

function groups(players: Player[]): Player[][] {
  return [undefined, "A", "B"].map((team) => players.filter((player) => player.team === team));
}

export function assignRoles(players: Player[], preferences: Preferences): Player[] {
  return groups(players).flatMap((group) => {
    const active = shuffle(group).slice(0, TEAM_SIZE);
    const owners = new Map<Role, Player>();
    // Augmenting paths let flexible players move so a teammate can get their only preferred role.
    const match = (player: Player, visited: Set<Role>): boolean => {
      for (const role of shuffle(preferences[player.name]?.length ? preferences[player.name] : ROLES)) {
        if (visited.has(role)) continue;
        visited.add(role);
        const owner = owners.get(role);
        if (!owner || match(owner, visited)) {
          owners.set(role, player);
          return true;
        }
      }
      return false;
    };
    active.forEach((player) => match(player, new Set()));
    const assigned = new Map([...owners].map(([role, player]) => [player.name, role]));
    const available = shuffle(ROLES.filter((role) => !owners.has(role)));
    active.forEach((player) => {
      if (!assigned.has(player.name)) assigned.set(player.name, available.pop()!);
    });
    return group.map((player) => ({
      ...player, role: assigned.get(player.name), hero: undefined, isReserve: !assigned.has(player.name),
    }));
  });
}

export function assignHeroes(players: Player[], heroes: Hero[], preferences: Preferences): Player[] {
  if (!heroes.length) throw new Error("ยังไม่มีข้อมูลฮีโร่ กรุณาโหลดข้อมูลอีกครั้ง");
  return groups(players).flatMap((group) => {
    const hasLineup = group.some((player) => player.isReserve !== undefined);
    const active = hasLineup ? group.filter((player) => !player.isReserve).slice(0, TEAM_SIZE) : shuffle(group).slice(0, TEAM_SIZE);
    const owners = new Map<string, Player>();
    const candidates = new Map(active.map((player) => {
      const roles = player.role ? [player.role] : preferences[player.name] || [];
      return [player.name, shuffle(heroes.filter((hero) => !roles.length || hero.roles.some((role) => roles.includes(role))))];
    }));
    const match = (player: Player, visited: Set<string>): boolean => {
      for (const hero of candidates.get(player.name) || []) {
        if (visited.has(hero.slug)) continue;
        visited.add(hero.slug);
        const owner = owners.get(hero.slug);
        if (!owner || match(owner, visited)) {
          owners.set(hero.slug, player);
          return true;
        }
      }
      return false;
    };
    for (const player of active) {
      if (!match(player, new Set())) throw new Error(`ฮีโร่ไม่ซ้ำที่ตรงตำแหน่งไม่เพียงพอสำหรับ ${player.name}`);
    }
    const assigned = new Map([...owners].map(([slug, player]) => [player.name, heroes.find((hero) => hero.slug === slug)!]));
    return group.map((player) => ({ ...player, hero: assigned.get(player.name), isReserve: !assigned.has(player.name) }));
  });
}
