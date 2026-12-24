import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { ROLES, assignHeroes, assignRoles, parseNames, preserveTeams, splitTeams, type Hero, type Player } from "./randomizer";
import snapshot from "../data/heroes.json";
import { parseHeroSource } from "./hero-source";

describe("team and hero randomizer", () => {
  it("trims names and removes duplicates case-insensitively", () => {
    assert.deepEqual(parseNames(" Alex\n\n alex \nBen"), ["Alex", "Ben"]);
  });
  it("keeps marked teammates together and includes every player once", () => {
    const names = Array.from({ length: 11 }, (_, i) => `P${i}`);
    for (let run = 0; run < 50; run++) {
      const result = splitTeams(names, { P0: "A", P1: "A", P2: "B" });
      assert.equal(result.find((p) => p.name === "P0")?.team, "A");
      assert.equal(result.find((p) => p.name === "P1")?.team, "A");
      assert.equal(result.find((p) => p.name === "P2")?.team, "B");
      assert.equal(new Set(result.map((p) => p.name)).size, 11);
      assert.equal(result.filter((p) => p.team === "A").length, 6);
    }
  });
  it("never moves locked players to balance oversized teams", () => {
    assert.ok(splitTeams(["a", "b", "c"], { a: "A", b: "A", c: "A" }).every((p) => p.team === "A"));
  });
  it("preserves teams and positions for hero-only mode", () => {
    const previous: Player[] = [{ name: "a", team: "A", role: "Support" }, { name: "b", team: "B", role: "Mage" }];
    const result = assignHeroes(preserveTeams(["a", "b"], {}, previous), snapshot.heroes as Hero[], {});
    for (const player of result) {
      const original = previous.find((p) => p.name === player.name)!;
      assert.equal(player.team, original.team);
      assert.equal(player.role, original.role);
      assert.ok(player.hero?.roles.includes(player.role!));
    }
  });
  it("keeps unmarked new players unassigned in position-only mode", () => {
    const result = preserveTeams(["a", "b", "c"], { b: "B" }, [{ name: "a", team: "A" }]);
    assert.deepEqual(result.map((p) => p.team), ["A", "B", undefined]);
  });
  it("matches flexible preferences without taking the only role of another player", () => {
    for (let run = 0; run < 100; run++) {
      const result = assignRoles([{ name: "flex" }, { name: "support" }], { flex: ["Support", "Tank"], support: ["Support"] });
      assert.equal(result.find((p) => p.name === "support")?.role, "Support");
      assert.equal(result.find((p) => p.name === "flex")?.role, "Tank");
    }
  });
  it("caps each team at five even with six available classes", () => {
    const players: Player[] = Array.from({ length: 14 }, (_, i) => ({ name: `p${i}`, team: i < 7 ? "A" : "B" }));
    const result = assignHeroes(assignRoles(players, {}), snapshot.heroes as Hero[], {});
    for (const team of ["A", "B"]) {
      const active = result.filter((p) => p.team === team && !p.isReserve);
      assert.equal(active.length, 5);
      assert.equal(new Set(active.map((p) => p.role)).size, 5);
      assert.equal(new Set(active.map((p) => p.hero?.slug)).size, 5);
      assert.ok(active.every((p) => p.hero?.roles.includes(p.role!)));
    }
    assert.equal(result.filter((p) => p.isReserve && !p.hero && !p.role).length, 4);
  });
  it("rerolling only heroes preserves the reserve lineup and has no duplicate heroes", () => {
    const players = Array.from({ length: 7 }, (_, i) => ({ name: `p${i}` }));
    const first = assignHeroes(players, snapshot.heroes as Hero[], {});
    const second = assignHeroes(first, snapshot.heroes as Hero[], {});
    assert.deepEqual(first.filter((p) => p.isReserve).map((p) => p.name), second.filter((p) => p.isReserve).map((p) => p.name));
    assert.equal(new Set(second.filter((p) => p.hero).map((p) => p.hero!.slug)).size, 5);
  });
  it("fails clearly when matching unique heroes is impossible", () => {
    assert.throws(() => assignHeroes([{ name: "a", role: "Support" }, { name: "b", role: "Support" }], [{ name: "Alice", slug: "alice", roles: ["Support"] }], {}), /ไม่เพียงพอ/);
  });
  it("clears old heroes when rerolling positions", () => {
    const result = assignRoles([{ name: "a", team: "A", hero: snapshot.heroes[0] as Hero }], {});
    assert.equal(result[0].hero, undefined);
    assert.equal(result[0].team, "A");
  });
  it("stores unique source heroes covering all six roles", () => {
    assert.equal(new Set(snapshot.heroes.map((h) => h.slug)).size, snapshot.heroes.length);
    assert.ok(ROLES.every((role) => snapshot.heroes.some((h) => h.roles.includes(role))));
    assert.throws(() => parseHeroSource("<html>upstream changed</html>"), /ข้อมูลฮีโร่/);
  });
});
