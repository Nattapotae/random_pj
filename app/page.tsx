"use client";

import { useEffect, useMemo, useState } from "react";
import snapshot from "@/data/heroes.json";
import { HeroPortrait } from "@/app/components/hero-portrait";
import { readSavedRoster, ROSTER_STORAGE_KEY } from "@/lib/saved-roster";
import { ROLES, assignHeroes, assignRoles, parseNames, preserveTeams, splitTeams, type Hero, type Player, type Preferences, type Role, type Team } from "@/lib/randomizer";

const ROLE_LABEL: Record<Role, string> = { Tank: "🛡️ Tank", Fighter: "⚔️ Fighter", Marksman: "🏹 Marksman", Mage: "🧙 Mage", Assassin: "🗡️ Assassin", Support: "💚 Support" };
const button = "rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-50";
type Mode = "teams" | "roles" | "heroes" | "teamsRoles" | "all";

export default function RandomTeamsPage() {
  const [input, setInput] = useState("");
  const [splitInput, setSplitInput] = useState(false);
  const [teamInputs, setTeamInputs] = useState({ A: "", B: "" });
  const [preferences, setPreferences] = useState<Preferences>({});
  const [marks, setMarks] = useState<Record<string, Team | "">>({});
  const [players, setPlayers] = useState<Player[]>([]);
  const [heroes, setHeroes] = useState<Hero[]>(snapshot.heroes as Hero[]);
  const [heroStatus, setHeroStatus] = useState("กำลังตรวจสอบข้อมูลฮีโร่…");
  const [loadingHeroes, setLoadingHeroes] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [rosterLoaded, setRosterLoaded] = useState(false);
  const [storageStatus, setStorageStatus] = useState("กำลังโหลดรายชื่อที่บันทึกไว้…");
  const names = useMemo(() => parseNames(input), [input]);
  const duplicateTeamNames = splitInput
    ? parseNames(teamInputs.B).filter((name) => parseNames(teamInputs.A).some((other) => other.toLowerCase() === name.toLowerCase()))
    : [];

  function updateTeamInputs(next: { A: string; B: string }) {
    setTeamInputs(next);
    updateInput([next.A, next.B].join("\n"));
    setMarks(Object.fromEntries([
      ...parseNames(next.B).map((name) => [name, "B" as const]),
      ...parseNames(next.A).map((name) => [name, "A" as const]),
    ]));
  }

  function toggleInputMode() {
    if (splitInput) {
      if (duplicateTeamNames.length) {
        setError("กรุณาลบชื่อที่ซ้ำข้ามทีมก่อนรวมช่องรายชื่อ");
        return;
      }
      setSplitInput(false);
      return;
    }
    const current = preserveTeams(names, marks, players);
    updateTeamInputs({
      A: current.filter((player) => player.team !== "B").map((player) => player.name).join("\n"),
      B: current.filter((player) => player.team === "B").map((player) => player.name).join("\n"),
    });
    setSplitInput(true);
  }

  async function loadHeroes(signal?: AbortSignal) {
    setLoadingHeroes(true);
    try {
      const response = await fetch("/api/heroes", { signal });
      if (!response.ok) throw new Error("โหลดข้อมูลไม่สำเร็จ");
      const data = await response.json();
      if (!Array.isArray(data.heroes) || !data.heroes.length) throw new Error("ไม่พบข้อมูลฮีโร่");
      setHeroes(data.heroes);
      setHeroStatus(data.fallback ? `ใช้ข้อมูลสำรองวันที่ ${new Date(data.fetchedAt).toLocaleDateString("th-TH")}` : "โหลดข้อมูลจากเว็บ RoV แล้ว");
    } catch {
      if (!signal?.aborted) setHeroStatus(`เชื่อมต่อไม่ได้ ใช้ข้อมูลสำรองวันที่ ${new Date(snapshot.fetchedAt).toLocaleDateString("th-TH")}`);
    } finally {
      if (!signal?.aborted) setLoadingHeroes(false);
    }
  }

  useEffect(() => {
    const controller = new AbortController();
    void loadHeroes(controller.signal);
    return () => controller.abort();
  }, []);

  useEffect(() => {
    function restoreRoster() {
      try {
        const raw = localStorage.getItem(ROSTER_STORAGE_KEY);
        if (raw) {
          const saved = readSavedRoster(raw);
          setInput(saved.input);
          setSplitInput(saved.splitInput);
          setTeamInputs(saved.teamInputs);
          setMarks(saved.marks);
          setPreferences(saved.preferences);
        }
      } catch {
        setStorageStatus("อ่านข้อมูลที่บันทึกไม่ได้ คุณยังกรอกรายชื่อและสุ่มได้ตามปกติ");
      }
      setRosterLoaded(true);
    }
    restoreRoster();
  }, []);

  useEffect(() => {
    if (!rosterLoaded) return;
    function saveRoster() {
      try {
        localStorage.setItem(ROSTER_STORAGE_KEY, JSON.stringify({ input, splitInput, teamInputs, marks, preferences }));
        setStorageStatus("บันทึกรายชื่อและการตั้งค่าใน browser นี้อัตโนมัติแล้ว");
      } catch {
        setStorageStatus("browser ไม่อนุญาตให้บันทึก หรือพื้นที่เต็ม รายชื่ออาจไม่อยู่เมื่อเปิดครั้งถัดไป");
      }
    }
    saveRoster();
  }, [rosterLoaded, input, splitInput, teamInputs, marks, preferences]);

  function updateInput(value: string) {
    const remaining = new Set(parseNames(value));
    setInput(value);
    setPlayers([]);
    setMarks((current) => Object.fromEntries(Object.entries(current).filter(([name]) => remaining.has(name))));
    setPreferences((current) => Object.fromEntries(Object.entries(current).filter(([name]) => remaining.has(name))));
    setMessage("");
    setError("");
  }

  function markTeam(name: string, team: Team | "") {
    setMarks((current) => ({ ...current, [name]: team }));
    // Changing a roster invalidates assignments that could conflict in the new team.
    setPlayers((current) => current.map((player) => ({ name: player.name, team: player.name === name ? team || undefined : player.team })));
    setMessage("");
    setError("");
  }

  function toggleRole(name: string, role: Role) {
    setPreferences((current) => {
      const selected = current[name] || [];
      return { ...current, [name]: selected.includes(role) ? selected.filter((item) => item !== role) : [...selected, role] };
    });
  }

  function randomize(mode: Mode) {
    setError("");
    setMessage("");
    if (duplicateTeamNames.length) {
      setError("มีชื่อซ้ำข้ามทีม กรุณาให้แต่ละคนอยู่เพียงทีมเดียวก่อนสุ่ม");
      return;
    }
    const randomTeams = ["teams", "teamsRoles", "all"].includes(mode);
    if (names.length < (randomTeams ? 2 : 1)) {
      setError(randomTeams ? "กรุณาใส่รายชื่ออย่างน้อย 2 คน" : "กรุณาใส่รายชื่ออย่างน้อย 1 คน");
      return;
    }
    try {
      let result = randomTeams ? splitTeams(names, marks) : preserveTeams(names, marks, players);
      if (mode === "roles" || mode === "teamsRoles" || mode === "all") result = assignRoles(result, preferences);
      if (mode === "heroes" || mode === "all") result = assignHeroes(result, heroes, preferences);
      setPlayers(result);
      setMessage(mode === "heroes" ? "สุ่มฮีโร่แล้ว โดยคงทีมและตำแหน่งเดิม" : mode === "roles" ? "สุ่มตำแหน่งแล้ว โดยคงทีมเดิม และล้างฮีโร่รอบก่อน" : "สุ่มเรียบร้อย โดยคงทีมที่ mark ไว้");
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "สุ่มไม่สำเร็จ กรุณาลองอีกครั้ง");
    }
  }

  function lockCurrentTeams() {
    setMarks(Object.fromEntries(players.filter((player) => player.team).map((player) => [player.name, player.team!])));
    setMessage("mark ทีมจากผลล่าสุดแล้ว สุ่มครั้งต่อไปจะคงทีมเหล่านี้ไว้");
  }

  async function copyResults() {
    const text = ["A", "B", undefined].map((team) => {
      const members = players.filter((player) => player.team === team);
      if (!members.length) return "";
      return [team ? `ทีม ${team}` : "ยังไม่กำหนดทีม", ...members.map((player, index) => `${index + 1}. ${player.name}${player.isReserve ? " — สำรอง" : `${player.role ? ` — ${player.role}` : ""}${player.hero ? ` — ${player.hero.name}` : ""}`}`)].join("\n");
    }).filter(Boolean).join("\n\n");
    try {
      await navigator.clipboard.writeText(text);
      setMessage("คัดลอกผลลัพธ์แล้ว");
    } catch {
      setError("คัดลอกไม่ได้ กรุณาอนุญาตการใช้คลิปบอร์ด หรือเลือกข้อความแล้วคัดลอกเอง");
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-50 to-white text-slate-900">
      <div className="mx-auto max-w-7xl px-4 py-10">
        <header className="mb-8 space-y-3">
          <span className="inline-block rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-800">ROV • Random Team Splitter</span>
          <h1 className="text-3xl font-semibold tracking-tight">สุ่มทีม ตำแหน่ง และฮีโร่</h1>
          <p className="text-slate-600">มากับทีมเดิมก็เล่นได้ — mark ทีมไว้ แล้วสุ่มเฉพาะตำแหน่งหรือเฉพาะตัว</p>
        </header>
        <fieldset disabled={!rosterLoaded} className="grid min-w-0 items-start gap-6 lg:grid-cols-2">
          <div className="space-y-6">
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
                <div><h2 className="font-semibold">รายชื่อผู้เล่น</h2><p className="text-sm text-slate-500">{names.length} คน • ตัดชื่อซ้ำอัตโนมัติ</p></div>
                <div className="flex flex-wrap gap-2">
                  <button className={button} aria-pressed={splitInput} onClick={toggleInputMode}>{splitInput ? "รวมช่องรายชื่อ" : "แยกช่องทีม A / B"}</button>
                  <button className={button} onClick={() => { updateInput(""); setTeamInputs({ A: "", B: "" }); setPreferences({}); setMarks({}); }}>เคลียร์</button>
                </div>
              </div>
              <p role="status" className="mb-3 text-xs text-slate-500">{storageStatus}</p>
              {splitInput ? <>
                <p className="mb-3 text-sm text-slate-600">ใส่ชื่อ 1 คน ต่อ 1 บรรทัดในช่องทีมที่ต้องการ ระบบ mark ทีมให้อัตโนมัติ</p>
                <div className="grid gap-3 sm:grid-cols-2">
                  {(["A", "B"] as const).map((team) => <div key={team}>
                    <label htmlFor={`players-${team}`} className={`mb-2 block text-sm font-semibold ${team === "A" ? "text-emerald-700" : "text-indigo-700"}`}>ทีม {team} • {parseNames(teamInputs[team]).length} คน</label>
                    <textarea id={`players-${team}`} value={teamInputs[team]} onChange={(event) => updateTeamInputs({ ...teamInputs, [team]: event.target.value })} rows={7} placeholder={`รายชื่อทีม ${team}\n1 คน ต่อ 1 บรรทัด`} className={`w-full resize-y rounded-xl border p-4 text-sm ${team === "A" ? "border-emerald-200 bg-emerald-50 focus:outline-emerald-600" : "border-indigo-200 bg-indigo-50 focus:outline-indigo-600"}`} />
                  </div>)}
                </div>
                {duplicateTeamNames.length > 0 && <p role="alert" className="mt-2 text-sm text-rose-700">ชื่อซ้ำข้ามทีม: {duplicateTeamNames.join(", ")} — กรุณาเก็บไว้เพียงทีมเดียว</p>}
              </> : <>
              <label htmlFor="players" className="mb-2 block text-sm text-slate-600">ใส่ชื่อ 1 คน ต่อ 1 บรรทัด</label>
              <textarea id="players" value={input} onChange={(event) => updateInput(event.target.value)} rows={7} placeholder={"เช่น\nสมชาย\nสมหญิง\nAlex\nBen"} className="w-full resize-y rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm focus:outline-emerald-600" />
              </>}
              <div className="mt-4 grid gap-2 sm:grid-cols-2">
                <button className={button} onClick={() => randomize("teams")}>สุ่มทีม A / B</button>
                <button className={button} onClick={() => randomize("teamsRoles")}>สุ่มทีม + ตำแหน่ง</button>
                <button className={button} onClick={() => randomize("roles")}>สุ่มตำแหน่งอย่างเดียว</button>
                <button className={button} onClick={() => randomize("heroes")}>สุ่มตัวอย่างเดียว</button>
                <button className="rounded-xl bg-emerald-600 px-4 py-3 text-sm font-medium text-white hover:bg-emerald-700 sm:col-span-2" onClick={() => randomize("all")}>สุ่มทีม + ตำแหน่ง + ตัว</button>
              </div>
              <p className="mt-3 text-xs leading-5 text-slate-500">โหมดตำแหน่ง/ตัวอย่างเดียวจะใช้ทีมที่ mark หรือทีมจากผลล่าสุด คนที่ยังไม่มีทีมจะสุ่มเป็นกลุ่มแยก ไม่แบ่งทีมให้อัตโนมัติ</p>
              {error && <p role="alert" className="mt-3 rounded-xl bg-rose-50 p-3 text-sm text-rose-700">{error}</p>}
              {message && <p role="status" className="mt-3 rounded-xl bg-emerald-50 p-3 text-sm text-emerald-800">{message}</p>}
            </section>
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h2 className="font-semibold">mark ทีมและเลือกตำแหน่งที่อยากเล่น</h2>
              <p className="mb-4 mt-1 text-sm text-slate-500">{splitInput ? "mark ทีมอัตโนมัติตามช่องรายชื่อด้านบน ย้ายทีมโดยย้ายชื่อไปอีกช่อง" : "เลือกทีมเดียวกันเพื่อให้อยู่ด้วยกัน"} • ไม่เลือกตำแหน่ง = เล่นได้ทุกตำแหน่ง</p>
              {!names.length && <p className="rounded-xl bg-slate-50 p-4 text-sm text-slate-500">ใส่รายชื่อด้านบนเพื่อเริ่มจัดทีม</p>}
              <div className="space-y-3">
                {names.map((name) => <div key={name} className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <span className="break-all font-medium">{name}</span>
                    <label className="flex items-center gap-2 text-sm">ทีม
                      <select disabled={splitInput} aria-label={`ทีมของ ${name}`} value={marks[name] || ""} onChange={(event) => markTeam(name, event.target.value as Team | "")} className="rounded-lg border border-slate-200 bg-white px-3 py-2 disabled:bg-slate-100 disabled:text-slate-600">
                        <option value="">ไม่ mark ทีม</option><option value="A">ทีม A (ล็อก)</option><option value="B">ทีม B (ล็อก)</option>
                      </select>
                    </label>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {ROLES.map((role) => <button key={role} aria-pressed={(preferences[name] || []).includes(role)} onClick={() => toggleRole(name, role)} className={`rounded-lg border px-3 py-2 text-xs ${(preferences[name] || []).includes(role) ? "border-slate-900 bg-slate-900 text-white" : "border-slate-200 bg-white text-slate-600 hover:bg-slate-100"}`}>{ROLE_LABEL[role]}</button>)}
                    <button className="px-2 text-xs text-slate-500 underline" onClick={() => setPreferences((current) => ({ ...current, [name]: [] }))}>ล้างตำแหน่ง</button>
                  </div>
                </div>)}
              </div>
            </section>
          </div>
          <div className="space-y-6">
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm" aria-label="ผลการสุ่ม">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <h2 className="font-semibold">ผลการสุ่ม</h2>
                <div className="flex flex-wrap gap-2">
                  <button className={button} onClick={lockCurrentTeams} disabled={!players.some((player) => player.team)}>mark ทีมจากผลนี้</button>
                  <button className={button} onClick={copyResults} disabled={!players.length}>Copy ผลลัพธ์</button>
                </div>
              </div>
              {!players.length && <p className="rounded-xl bg-slate-50 p-6 text-center text-sm text-slate-500">ใส่รายชื่อ เลือกโหมด แล้วกดสุ่มได้เลย</p>}
              <div className="space-y-4">
                {(["A", "B", undefined] as const).map((team) => {
                  const members = players.filter((player) => player.team === team);
                  if (!members.length) return null;
                  return <div key={team || "unassigned"} className={`rounded-xl border p-4 ${team === "A" ? "border-emerald-200 bg-emerald-50" : team === "B" ? "border-indigo-200 bg-indigo-50" : "border-slate-200 bg-slate-50"}`}>
                    <h3 className="mb-3 font-semibold">{team ? `ทีม ${team}` : "ยังไม่กำหนดทีม"} <span className="text-xs font-normal text-slate-500">{members.length} คน</span></h3>
                    <div className="space-y-3">{members.map((player) => <div key={player.name} className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="min-w-0 flex-1">
                          <span className="mb-1 block text-xs font-medium text-slate-500">ผู้เล่น</span>
                          <h4 className="break-words text-xl font-bold leading-snug text-slate-950 sm:text-2xl">{player.name}</h4>
                          {marks[player.name] && <span className="mt-1 block text-xs font-normal text-slate-500">ล็อกทีม {marks[player.name]}</span>}
                        </div>
                        {player.isReserve ? <span className="rounded-full bg-amber-50 px-2 py-1 text-xs text-amber-700">สำรอง</span> : player.role && <span className="rounded-full bg-slate-100 px-2 py-1 text-xs">{ROLE_LABEL[player.role]}</span>}
                      </div>
                      {player.hero && !player.isReserve && <a href={`https://www.rov.in.th/hero/${encodeURIComponent(player.hero.slug)}`} target="_blank" rel="noreferrer" className="mt-3 flex items-center gap-3 rounded-xl bg-slate-50 p-3 text-sm font-semibold text-emerald-700 hover:underline">
                        <HeroPortrait hero={player.hero} />
                        <span className="min-w-0 break-words"><span className="mb-1 block text-xs font-normal text-slate-500">ฮีโร่ที่ได้</span>{player.hero.name}<span className="mt-1 block text-xs font-normal text-slate-500">{player.hero.roles.join(" / ")} ↗</span></span>
                      </a>}
                      {player.role && preferences[player.name]?.length > 0 && !preferences[player.name].includes(player.role) && <p className="mt-1 text-xs text-amber-700">ตำแหน่งที่เลือกชนกัน จึงจัดตำแหน่งว่างให้</p>}
                    </div>)}</div>
                  </div>;
                })}
              </div>
            </section>
            <section className="rounded-2xl border border-slate-200 bg-white p-5 text-sm shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-2"><h2 className="font-semibold">ฐานข้อมูลฮีโร่ • {heroes.length} ตัว</h2><button className={button} disabled={loadingHeroes} onClick={() => void loadHeroes()}>{loadingHeroes ? "กำลังโหลด…" : "โหลดข้อมูลอีกครั้ง"}</button></div>
              <p role="status" className="mt-2 text-xs text-slate-500">{heroStatus}</p>
              <a href={snapshot.source} target="_blank" rel="noreferrer" className="mt-2 inline-block text-emerald-700 underline">แหล่งข้อมูล: เว็บไซต์ทางการ RoV ↗</a>
              <p className="mt-2 text-xs text-slate-500">สุ่มจากรายชื่อที่แหล่งข้อมูลเผยแพร่ ซึ่งอาจยังไม่รวมฮีโร่ใหม่ทุกตัว</p>
              <details className="mt-3"><summary className="cursor-pointer text-slate-600">ดูรายชื่อฮีโร่ที่ใช้สุ่ม</summary><p className="mt-2 max-h-40 overflow-y-auto text-xs leading-6 text-slate-500">{heroes.map((hero) => hero.name).join(" · ")}</p></details>
            </section>
            <aside className="rounded-2xl border border-slate-200 bg-slate-50 p-5 text-sm leading-6 text-slate-600">
              <h2 className="mb-2 font-semibold text-slate-900">กติกาการสุ่ม</h2>
              <ul className="list-disc space-y-1 pl-5">
                <li>มี 6 ประเภท รวม Support แต่ผู้เล่นหลักสูงสุด 5 คนต่อทีม คนที่เกินเป็นสำรอง</li>
                <li>ตำแหน่งและฮีโร่ไม่ซ้ำภายในทีมเดียวกัน ฮีโร่อาจซ้ำข้ามทีมได้</li>
                <li>พยายามจัดตำแหน่งตามที่เลือก ถ้าชนกันจะใช้ตำแหน่งที่ยังว่าง</li>
                <li>สุ่มตัวอย่างเดียวจะใช้ตำแหน่งจากผลล่าสุด ถ้ายังไม่มีจะใช้ตำแหน่งที่เลือกไว้</li>
                <li>ทีมที่ mark ไว้จะไม่ถูกย้าย แม้จำนวนคนสองทีมไม่เท่ากัน</li>
              </ul>
            </aside>
          </div>
        </fieldset>
      </div>
    </main>
  );
}
