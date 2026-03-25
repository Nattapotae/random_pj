// "use client";

// import { useMemo, useState } from "react";

// const roles = ["Tank", "Fighter", "Marksman", "Mage", "Assassin"];

// function shuffle<T>(array: T[]) {
//   const arr = [...array];
//   for (let i = arr.length - 1; i > 0; i--) {
//     const j = Math.floor(Math.random() * (i + 1));
//     [arr[i], arr[j]] = [arr[j], arr[i]];
//   }
//   return arr;
// }

// function randomRoles(names: string[]) {
//   const shuffled = shuffle(names);

//   return shuffled.map((name, index) => {
//     const role = roles[index % roles.length]; // วน role
//     return { name, role };
//   });
// }

// const [roleResult, setRoleResult] = useState<
//   { name: string; role: string }[]
// >([]);

// function parseNames(input: string) {
//   // 1 คน / 1 บรรทัด (ตัดว่าง + กันชื่อซ้ำแบบง่าย ๆ)
//   const raw = input
//     .split("\n")
//     .map((n) => n.trim())
//     .filter(Boolean);

//   // unique by case-insensitive
//   const seen = new Set<string>();
//   const unique: string[] = [];
//   for (const n of raw) {
//     const key = n.toLowerCase();
//     if (!seen.has(key)) {
//       seen.add(key);
//       unique.push(n);
//     }
//   }
//   return unique;
// }

// const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

// export default function RandomTeamsPage() {
//   const [input, setInput] = useState<string>("");
//   const [teamA, setTeamA] = useState<string[]>([]);
//   const [teamB, setTeamB] = useState<string[]>([]);
//   const [error, setError] = useState<string>("");
//   const [isShuffling, setIsShuffling] = useState(false);

//   const names = useMemo(() => parseNames(input), [input]);

//   // const handleRandom = async () => {
//   //   setError("");
//   //   if (names.length < 2) {
//   //     setTeamA([]);
//   //     setTeamB([]);
//   //     setError("กรุณาใส่อย่างน้อย 2 คน");
//   //     return;
//   //   }

//   //   setIsShuffling(true);

//   //   // animation: สลับผลลัพธ์เร็ว ๆ ก่อนหยุด
//   //   const cycles = 10;
//   //   const interval = 90;

//   //   for (let i = 0; i < cycles; i++) {
//   //     await sleep(interval);
//   //     const tmp = shuffle(names);
//   //     const mid = Math.ceil(tmp.length / 2);
//   //     setTeamA(tmp.slice(0, mid));
//   //     setTeamB(tmp.slice(mid));
//   //   }

//   //   setIsShuffling(false);
//   // };

//   const handleRandomRole = () => {
//   if (names.length === 0) {
//     setError("กรุณาใส่รายชื่อก่อน");
//     return;
//   }

//   const result = randomRoles(names);
//   setRoleResult(result);
// };

//   // const handleRandomRole = () => {
//   // if (names.length === 0) {
//   //   setError("กรุณาใส่รายชื่อก่อน");
//   //   return;
//   // }

//   const result = randomRoles(names);
//   setRoleResult(result);
// };

//   const handleClear = () => {
//     setInput("");
//     setTeamA([]);
//     setTeamB([]);
//     setError("");
//   };

//   const copyTeam = async (label: string, team: string[]) => {
//     const text = `${label}\n` + team.map((n, i) => `${i + 1}. ${n}`).join("\n");
//     await navigator.clipboard.writeText(text);
//   };
// const handleRandomRole = () => {
//   if (names.length === 0) {
//     setError("กรุณาใส่รายชื่อก่อน");
//     return;
//   }

//   const result = randomRoles(names);
//   setRoleResult(result);
// };
//   const handleRandomWithRoles = async () => {
//   return (
//     <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
//       {/* Overlay ตอนกำลังสุ่ม */}
//       {isShuffling && (
//         <div className="fixed inset-0 z-50 grid place-items-center bg-black/30 backdrop-blur-sm">
//           <div className="rounded-2xl bg-white px-8 py-6 shadow-xl">
//             <div className="dice-spin text-5xl">🎲</div>
//           </div>
//         </div>
//       )}

//       <div className="mx-auto max-w-5xl px-4 py-10">
//         {/* Header */}
//         <div className="mb-6 flex flex-col gap-2">
//           <div className="inline-flex w-fit items-center gap-2 rounded-full border bg-white px-3 py-1 text-sm text-slate-700 shadow-sm">
//             <span className="h-2 w-2 rounded-full bg-emerald-500" />
//             Random Team Splitter
//           </div>
//           <h1 className="text-3xl font-semibold tracking-tight text-slate-900">
//             สุ่มแบ่งทีม A / B
//           </h1>
//           <p className="text-slate-600">
//             ใส่ชื่อ <span className="font-medium">1 คน ต่อ 1 บรรทัด</span>{" "}
//             แล้วกดสุ่ม ระบบจะแบ่งครึ่งให้อัตโนมัติ (ถ้าจำนวนคี่ ทีม A จะมากกว่า
//             1 คน)
//           </p>
//         </div>

//         <div className="grid gap-6 lg:grid-cols-2">
//           {/* Input Card */}
//           <div className="rounded-2xl border bg-white p-5 shadow-sm">
//             <div className="mb-3 flex items-center justify-between">
//               <div>
//                 <h2 className="text-base font-semibold text-slate-900">
//                   รายชื่อผู้เข้าร่วม
//                 </h2>
//                 <p className="text-sm text-slate-600">
//                   ตรวจพบ <span className="font-medium">{names.length}</span> คน
//                   (ตัดชื่อซ้ำอัตโนมัติ)
//                 </p>
//               </div>

//               <div className="flex items-center gap-2">
//                 <button
//                   onClick={handleClear}
//                   disabled={isShuffling}
//                   className="rounded-xl border px-3 py-2 text-sm text-slate-700 hover:bg-slate-50 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50"
//                 >
//                   เคลียร์
//                 </button>

//                 <button
//                   onClick={handleRandom}
//                   disabled={isShuffling}
//                   className={`rounded-xl px-4 py-2 text-sm font-medium text-white
//                     ${
//                       isShuffling
//                         ? "bg-slate-500 animate-pulse cursor-not-allowed"
//                         : "bg-slate-900 hover:bg-slate-800 active:scale-[0.99]"
//                     }`}
//                 >
//                   {isShuffling ? "กำลังสุ่ม..." : "สุ่มทีม"}
//                 </button>
//               </div>
//             </div>

//             <textarea
//               value={input}
//               onChange={(e) => setInput(e.target.value)}
//               rows={12}
//               placeholder={
//                 "พิมพ์ชื่อ 1 คน ต่อ 1 บรรทัด\nเช่น\nสมชาย\nสมหญิง\nAlex\nBen"
//               }
//               className="w-full resize-none rounded-2xl border bg-slate-50 p-4 text-sm text-slate-900 outline-none ring-0 placeholder:text-slate-400 focus:border-slate-300"
//             />

//             {error && (
//               <div className="mt-3 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-sm text-rose-700">
//                 {error}
//               </div>
//             )}

//             <div className="mt-4 grid gap-3 sm:grid-cols-3">
//               <div className="rounded-2xl border bg-white p-3">
//                 <div className="text-xs text-slate-500">ทั้งหมด</div>
//                 <div className="text-lg font-semibold text-slate-900">
//                   {names.length}
//                 </div>
//               </div>
//               <div className="rounded-2xl border bg-white p-3">
//                 <div className="text-xs text-slate-500">ทีม A</div>
//                 <div className="text-lg font-semibold text-slate-900">
//                   {teamA.length || "—"}
//                 </div>
//               </div>
//               <div className="rounded-2xl border bg-white p-3">
//                 <div className="text-xs text-slate-500">ทีม B</div>
//                 <div className="text-lg font-semibold text-slate-900">
//                   {teamB.length || "—"}
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Result Card */}
//           <div className="rounded-2xl border bg-white p-5 shadow-sm">
//             <div className="mb-3 flex items-center justify-between">
//               <div>
//                 <h2 className="text-base font-semibold text-slate-900">
//                   ผลการสุ่ม
//                 </h2>
//                 <p className="text-sm text-slate-600">
//                   กดสุ่มได้เรื่อย ๆ จนกว่าจะพอใจ
//                 </p>
//               </div>
//             </div>

//             <div className="grid gap-4 sm:grid-cols-2">
//               {/* Team A */}
//               <div className="rounded-2xl border bg-gradient-to-b from-emerald-50 to-white p-4">
//                 <div className="mb-3 flex items-center justify-between">
//                   <div className="flex items-center gap-2">
//                     <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-600 text-sm font-semibold text-white">
//                       A
//                     </span>
//                     <div>
//                       <div className="font-semibold text-slate-900">ทีม A</div>
//                       <div className="text-xs text-slate-600">
//                         {teamA.length || 0} คน
//                       </div>
//                     </div>
//                   </div>

//                   <button
//                     onClick={() => copyTeam("Team A", teamA)}
//                     disabled={teamA.length === 0}
//                     className="rounded-xl border bg-white px-3 py-2 text-xs text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
//                   >
//                     Copy
//                   </button>
//                 </div>

//                 <div className="space-y-2">
//                   {teamA.length === 0 ? (
//                     <div className="rounded-xl border bg-white p-3 text-sm text-slate-500">
//                       ยังไม่มีผลลัพธ์
//                     </div>
//                   ) : (
//                     teamA.map((n, i) => (
//                       <div
//                         key={`A-${i}`}
//                         className="pop-in flex items-center justify-between rounded-xl border bg-white px-3 py-2"
//                       >
//                         <div className="text-sm text-slate-900">{n}</div>
//                         <div className="text-xs text-slate-500">#{i + 1}</div>
//                       </div>
//                     ))
//                   )}
//                 </div>
//               </div>

//               {/* Team B */}
//               <div className="rounded-2xl border bg-gradient-to-b from-indigo-50 to-white p-4">
//                 <div className="mb-3 flex items-center justify-between">
//                   <div className="flex items-center gap-2">
//                     <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-indigo-600 text-sm font-semibold text-white">
//                       B
//                     </span>
//                     <div>
//                       <div className="font-semibold text-slate-900">ทีม B</div>
//                       <div className="text-xs text-slate-600">
//                         {teamB.length || 0} คน
//                       </div>
//                     </div>
//                   </div>

//                   <button
//                     onClick={() => copyTeam("Team B", teamB)}
//                     disabled={teamB.length === 0}
//                     className="rounded-xl border bg-white px-3 py-2 text-xs text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
//                   >
//                     Copy
//                   </button>
//                 </div>

//                 <div className="space-y-2">
//                   {teamB.length === 0 ? (
//                     <div className="rounded-xl border bg-white p-3 text-sm text-slate-500">
//                       ยังไม่มีผลลัพธ์
//                     </div>
//                   ) : (
//                     teamB.map((n, i) => (
//                       <div
//                         key={`B-${i}`}
//                         className="pop-in flex items-center justify-between rounded-xl border bg-white px-3 py-2"
//                       >
//                         <div className="text-sm text-slate-900">{n}</div>
//                         <div className="text-xs text-slate-500">#{i + 1}</div>
//                       </div>
//                     ))
//                   )}
//                 </div>
//               </div>
//             </div>

//             <div className="mt-4 rounded-2xl border bg-slate-50 p-4 text-sm text-slate-600">
//               <div className="font-medium text-slate-900">Tip</div>
//               ถ้าอยากเพิ่มกติกา (ล็อคหัวหน้าทีม / กันคนอยู่ทีมเดียวกัน /
//               สุ่มหลายทีม) บอกเงื่อนไขมาได้เลย
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* CSS สำหรับ pop-in animation */}
//       <style jsx global>{`
//         @keyframes diceSpin {
//           0% {
//             transform: rotate(0deg) scale(1);
//           }
//           50% {
//             transform: rotate(180deg) scale(1.05);
//           }
//           100% {
//             transform: rotate(360deg) scale(1);
//           }
//         }

//         .dice-spin {
//           animation: diceSpin 1.6s ease-in-out infinite;
//           transform-origin: center;
//         }
//       `}</style>
//     </div>
//   );
// }
"use client";

import { useMemo, useState } from "react";

type PlayerRole = "Tank" | "Fighter" | "Marksman" | "Mage" | "Assassin";

type TeamPlayer = {
  name: string;
  role?: PlayerRole;
  preferredRoles: PlayerRole[];
  isReserve?: boolean;
};

const ROV_ROLES: PlayerRole[] = [
  "Tank",
  "Fighter",
  "Marksman",
  "Mage",
  "Assassin",
];

const ROLE_LABEL: Record<PlayerRole, string> = {
  Tank: "🛡️ Tank",
  Fighter: "⚔️ Fighter",
  Marksman: "🏹 Marksman",
  Mage: "🧙 Mage",
  Assassin: "🗡️ Assassin",
};

function shuffle<T>(array: T[]) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function parseNames(input: string) {
  const raw = input
    .split("\n")
    .map((n) => n.trim())
    .filter(Boolean);

  const seen = new Set<string>();
  const unique: string[] = [];

  for (const n of raw) {
    const key = n.toLowerCase();
    if (!seen.has(key)) {
      seen.add(key);
      unique.push(n);
    }
  }

  return unique;
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

function splitIntoTwoTeams(names: string[]) {
  const shuffled = shuffle(names);
  const mid = Math.ceil(shuffled.length / 2);
  return {
    teamA: shuffled.slice(0, mid),
    teamB: shuffled.slice(mid),
  };
}

function assignRolesByPreference(
  teamNames: string[],
  preferences: Record<string, PlayerRole[]>
): TeamPlayer[] {
  const players = shuffle(
    teamNames.map((name) => ({
      name,
      preferredRoles:
        preferences[name] && preferences[name].length > 0
          ? preferences[name]
          : [...ROV_ROLES],
    }))
  );

  const assigned: TeamPlayer[] = [];
  const waiting: TeamPlayer[] = [];
  const availableRoles = shuffle([...ROV_ROLES]);

  for (const player of players) {
    const matchedRole = availableRoles.find((role) =>
      player.preferredRoles.includes(role)
    );

    if (matchedRole) {
      assigned.push({
        name: player.name,
        role: matchedRole,
        preferredRoles: player.preferredRoles,
        isReserve: false,
      });

      const idx = availableRoles.indexOf(matchedRole);
      if (idx !== -1) {
        availableRoles.splice(idx, 1);
      }
    } else {
      waiting.push({
        name: player.name,
        preferredRoles: player.preferredRoles,
        isReserve: false,
      });
    }
  }

  for (const player of waiting) {
    if (availableRoles.length > 0) {
      const fallbackRole = availableRoles.shift();
      if (fallbackRole) {
        assigned.push({
          name: player.name,
          role: fallbackRole,
          preferredRoles: player.preferredRoles,
          isReserve: false,
        });
      }
    } else {
      assigned.push({
        name: player.name,
        preferredRoles: player.preferredRoles,
        isReserve: true,
      });
    }
  }

  return assigned;
}

function formatSimpleTeamText(label: string, team: string[]) {
  if (team.length === 0) return `${label}\n-`;
  return `${label}\n${team.map((n, i) => `${i + 1}. ${n}`).join("\n")}`;
}

function formatRoleTeamText(label: string, team: TeamPlayer[]) {
  if (team.length === 0) return `${label}\n-`;
  return `${label}\n${team
    .map((p, i) =>
      `${i + 1}. ${p.name} - ${p.isReserve ? "สำรอง" : p.role ?? "-"}`
    )
    .join("\n")}`;
}

export default function RandomTeamsPage() {
  const [input, setInput] = useState<string>("");
  const [teamA, setTeamA] = useState<string[]>([]);
  const [teamB, setTeamB] = useState<string[]>([]);
  const [teamAWithRole, setTeamAWithRole] = useState<TeamPlayer[]>([]);
  const [teamBWithRole, setTeamBWithRole] = useState<TeamPlayer[]>([]);
  const [soloRoleResult, setSoloRoleResult] = useState<TeamPlayer[]>([]);
  const [error, setError] = useState<string>("");
  const [isShuffling, setIsShuffling] = useState(false);
  const [preferences, setPreferences] = useState<Record<string, PlayerRole[]>>(
    {}
  );

  const names = useMemo(() => parseNames(input), [input]);

  const rovStatus =
    names.length === 0
      ? "ยังไม่มีรายชื่อ"
      : names.length <= 5
      ? `สุ่ม role ได้ ${names.length} คน แบบไม่ซ้ำ`
      : `สุ่มได้ แต่ต่อทีมจะมี role ไม่ซ้ำสูงสุด 5 คน คนที่เกินเป็นสำรอง`;

  const handleRandomTeamsOnly = async () => {
    setError("");
    setSoloRoleResult([]);
    setTeamAWithRole([]);
    setTeamBWithRole([]);

    if (names.length < 2) {
      setTeamA([]);
      setTeamB([]);
      setError("กรุณาใส่อย่างน้อย 2 คน");
      return;
    }

    setIsShuffling(true);

    const cycles = 10;
    const interval = 90;

    for (let i = 0; i < cycles; i++) {
      await sleep(interval);
      const { teamA, teamB } = splitIntoTwoTeams(names);
      setTeamA(teamA);
      setTeamB(teamB);
    }

    setIsShuffling(false);
  };

  const handleRandomRoleOnly = async () => {
    setError("");
    setTeamA([]);
    setTeamB([]);
    setTeamAWithRole([]);
    setTeamBWithRole([]);

    if (names.length < 1) {
      setSoloRoleResult([]);
      setError("กรุณาใส่รายชื่ออย่างน้อย 1 คน");
      return;
    }

    setIsShuffling(true);

    const cycles = 8;
    const interval = 90;

    for (let i = 0; i < cycles; i++) {
      await sleep(interval);
      const assigned = assignRolesByPreference(names, preferences);
      setSoloRoleResult(assigned);
    }

    setIsShuffling(false);
  };

  const handleRandomTeamAndRole = async () => {
    setError("");
    setSoloRoleResult([]);

    if (names.length < 2) {
      setTeamA([]);
      setTeamB([]);
      setTeamAWithRole([]);
      setTeamBWithRole([]);
      setError("กรุณาใส่อย่างน้อย 2 คน");
      return;
    }

    setIsShuffling(true);

    const cycles = 10;
    const interval = 100;

    for (let i = 0; i < cycles; i++) {
      await sleep(interval);

      const { teamA, teamB } = splitIntoTwoTeams(names);
      setTeamA(teamA);
      setTeamB(teamB);
      setTeamAWithRole(assignRolesByPreference(teamA, preferences));
      setTeamBWithRole(assignRolesByPreference(teamB, preferences));
    }

    setIsShuffling(false);
  };

  const handleClear = () => {
    setInput("");
    setTeamA([]);
    setTeamB([]);
    setTeamAWithRole([]);
    setTeamBWithRole([]);
    setSoloRoleResult([]);
    setError("");
    setPreferences({});
  };

  const toggleRole = (name: string, role: PlayerRole) => {
    setPreferences((prev) => {
      const current = prev[name] || [];
      const exists = current.includes(role);

      return {
        ...prev,
        [name]: exists
          ? current.filter((r) => r !== role)
          : [...current, role],
      };
    });
  };

  const selectAllRoles = (name: string) => {
    setPreferences((prev) => ({
      ...prev,
      [name]: [...ROV_ROLES],
    }));
  };

  const clearRoles = (name: string) => {
    setPreferences((prev) => ({
      ...prev,
      [name]: [],
    }));
  };

  const copyTeamsOnly = async () => {
    const text = [
      formatSimpleTeamText("Team A", teamA),
      "",
      formatSimpleTeamText("Team B", teamB),
    ].join("\n");

    await navigator.clipboard.writeText(text);
  };

  const copyRoleOnly = async () => {
    const text = formatRoleTeamText("ROV Roles", soloRoleResult);
    await navigator.clipboard.writeText(text);
  };

  const copyTeamAndRole = async () => {
    const text = [
      formatRoleTeamText("Team A", teamAWithRole),
      "",
      formatRoleTeamText("Team B", teamBWithRole),
    ].join("\n");

    await navigator.clipboard.writeText(text);
  };

  const renderRoleBadge = (player: TeamPlayer) => {
    if (player.isReserve) {
      return (
        <span className="rounded-full border bg-amber-50 px-2 py-1 text-xs text-amber-700">
          สำรอง
        </span>
      );
    }

    if (!player.role) return null;

    return (
      <span className="rounded-full border bg-slate-50 px-2 py-1 text-xs text-slate-700">
        {ROLE_LABEL[player.role]}
      </span>
    );
  };

  const renderPreferenceBadges = (name: string) => {
    const selected = preferences[name] || [];

    if (selected.length === 0) {
      return (
        <span className="text-xs text-slate-500">ไม่เลือก = เล่นได้ทุกตำแหน่ง</span>
      );
    }

    return (
      <div className="flex flex-wrap gap-1">
        {selected.map((role) => (
          <span
            key={`${name}-${role}`}
            className="rounded-full border bg-slate-50 px-2 py-1 text-[11px] text-slate-700"
          >
            {ROLE_LABEL[role]}
          </span>
        ))}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {isShuffling && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/30 backdrop-blur-sm">
          <div className="rounded-2xl bg-white px-8 py-6 shadow-xl">
            <div className="dice-spin text-5xl">🎲</div>
          </div>
        </div>
      )}

      <div className="mx-auto max-w-7xl px-4 py-10">
        <div className="mb-6 flex flex-col gap-2">
          <div className="inline-flex w-fit items-center gap-2 rounded-full border bg-white px-3 py-1 text-sm text-slate-700 shadow-sm">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            Random Team Splitter - ROV Preference Mode
          </div>

          <h1 className="text-3xl font-semibold tracking-tight text-slate-900">
            สุ่มทีม + เลือกตำแหน่ง ROV ได้
          </h1>

          <p className="text-slate-600">
            1 ทีม role ห้ามซ้ำ และคนที่เกินจาก 5 role จะถูกเป็นสำรอง
          </p>
        </div>

        <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-6">
            <div className="rounded-2xl border bg-white p-5 shadow-sm">
              <div className="mb-3 flex items-start justify-between gap-3">
                <div>
                  <h2 className="text-base font-semibold text-slate-900">
                    รายชื่อผู้เล่น
                  </h2>
                  <p className="text-sm text-slate-600">
                    ตรวจพบ <span className="font-medium">{names.length}</span> คน
                    (ตัดชื่อซ้ำอัตโนมัติ)
                  </p>
                </div>

                <button
                  onClick={handleClear}
                  disabled={isShuffling}
                  className="rounded-xl border px-3 py-2 text-sm text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  เคลียร์
                </button>
              </div>

              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                rows={12}
                placeholder={"พิมพ์ชื่อ 1 คน ต่อ 1 บรรทัด"}
                className="w-full resize-none rounded-2xl border bg-slate-50 p-4 text-sm text-slate-900 outline-none ring-0 placeholder:text-slate-400 focus:border-slate-300"
              />

              {error && (
                <div className="mt-3 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-sm text-rose-700">
                  {error}
                </div>
              )}

              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                <div className="rounded-2xl border bg-white p-3">
                  <div className="text-xs text-slate-500">ทั้งหมด</div>
                  <div className="text-lg font-semibold text-slate-900">
                    {names.length}
                  </div>
                </div>

                <div className="rounded-2xl border bg-white p-3">
                  <div className="text-xs text-slate-500">สถานะ ROV</div>
                  <div className="text-sm font-semibold text-slate-900">
                    {rovStatus}
                  </div>
                </div>

                <div className="rounded-2xl border bg-white p-3">
                  <div className="text-xs text-slate-500">โหมดที่รองรับ</div>
                  <div className="text-sm font-semibold text-slate-900">
                    ทีม / role / ทีม+role
                  </div>
                </div>
              </div>

              <div className="mt-4 grid gap-3">
                <button
                  onClick={handleRandomTeamsOnly}
                  disabled={isShuffling}
                  className={`rounded-xl px-4 py-3 text-sm font-medium text-white ${
                    isShuffling
                      ? "cursor-not-allowed bg-slate-500"
                      : "bg-slate-900 hover:bg-slate-800"
                  }`}
                >
                  {isShuffling ? "กำลังสุ่ม..." : "สุ่มทีม A / B"}
                </button>

                <div className="grid gap-3 sm:grid-cols-2">
                  <button
                    onClick={handleRandomRoleOnly}
                    disabled={isShuffling}
                    className="rounded-xl border bg-white px-4 py-3 text-sm font-medium text-slate-900 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    สุ่มตำแหน่งอย่างเดียว
                  </button>

                  <button
                    onClick={handleRandomTeamAndRole}
                    disabled={isShuffling}
                    className="rounded-xl bg-emerald-600 px-4 py-3 text-sm font-medium text-white hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    สุ่มทีม + ตำแหน่ง
                  </button>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border bg-white p-5 shadow-sm">
              <div className="mb-4">
                <h2 className="text-base font-semibold text-slate-900">
                  เลือกตำแหน่งที่แต่ละคนอยากเล่น
                </h2>
                <p className="text-sm text-slate-600">
                  ไม่เลือกอะไรเลย = ระบบมองว่าเล่นได้ทุก role
                </p>
              </div>

              {names.length === 0 ? (
                <div className="rounded-xl border bg-slate-50 p-4 text-sm text-slate-500">
                  ใส่รายชื่อก่อน แล้วส่วนเลือกตำแหน่งจะขึ้นให้อัตโนมัติ
                </div>
              ) : (
                <div className="space-y-3">
                  {names.map((name) => {
                    const selected = preferences[name] || [];

                    return (
                      <div
                        key={name}
                        className="rounded-2xl border bg-slate-50 p-4"
                      >
                        <div className="mb-3 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                          <div>
                            <div className="font-medium text-slate-900">{name}</div>
                            <div className="mt-1">{renderPreferenceBadges(name)}</div>
                          </div>

                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => selectAllRoles(name)}
                              className="rounded-lg border bg-white px-3 py-1.5 text-xs text-slate-700 hover:bg-slate-50"
                            >
                              เลือกทั้งหมด
                            </button>
                            <button
                              type="button"
                              onClick={() => clearRoles(name)}
                              disabled={selected.length === 0}
                              className="rounded-lg border bg-white px-3 py-1.5 text-xs text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                              ล้าง
                            </button>
                          </div>
                        </div>

                        <div className="flex flex-wrap gap-2">
                          {ROV_ROLES.map((role) => {
                            const active = selected.includes(role);

                            return (
                              <button
                                key={`${name}-${role}`}
                                type="button"
                                onClick={() => toggleRole(name, role)}
                                className={`rounded-xl border px-3 py-2 text-sm transition ${
                                  active
                                    ? "border-slate-900 bg-slate-900 text-white"
                                    : "bg-white text-slate-700 hover:bg-slate-100"
                                }`}
                              >
                                {ROLE_LABEL[role]}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-2xl border bg-white p-5 shadow-sm">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <h2 className="text-base font-semibold text-slate-900">
                    ผลการสุ่มทีม
                  </h2>
                </div>

                <button
                  onClick={copyTeamsOnly}
                  disabled={teamA.length === 0 && teamB.length === 0}
                  className="rounded-xl border bg-white px-3 py-2 text-xs text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Copy ทีม
                </button>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border bg-gradient-to-b from-emerald-50 to-white p-4">
                  <div className="mb-3 font-semibold text-slate-900">ทีม A</div>
                  <div className="space-y-2">
                    {teamA.length === 0 ? (
                      <div className="rounded-xl border bg-white p-3 text-sm text-slate-500">
                        ยังไม่มีผลลัพธ์
                      </div>
                    ) : (
                      teamA.map((n, i) => (
                        <div
                          key={`A-${n}-${i}`}
                          className="rounded-xl border bg-white px-3 py-2 text-sm text-slate-900"
                        >
                          {i + 1}. {n}
                        </div>
                      ))
                    )}
                  </div>
                </div>

                <div className="rounded-2xl border bg-gradient-to-b from-indigo-50 to-white p-4">
                  <div className="mb-3 font-semibold text-slate-900">ทีม B</div>
                  <div className="space-y-2">
                    {teamB.length === 0 ? (
                      <div className="rounded-xl border bg-white p-3 text-sm text-slate-500">
                        ยังไม่มีผลลัพธ์
                      </div>
                    ) : (
                      teamB.map((n, i) => (
                        <div
                          key={`B-${n}-${i}`}
                          className="rounded-xl border bg-white px-3 py-2 text-sm text-slate-900"
                        >
                          {i + 1}. {n}
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border bg-white p-5 shadow-sm">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-base font-semibold text-slate-900">
                  ผลการสุ่มตำแหน่ง
                </h2>

                <button
                  onClick={copyRoleOnly}
                  disabled={soloRoleResult.length === 0}
                  className="rounded-xl border bg-white px-3 py-2 text-xs text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Copy role
                </button>
              </div>

              <div className="space-y-2">
                {soloRoleResult.length === 0 ? (
                  <div className="rounded-xl border bg-slate-50 p-3 text-sm text-slate-500">
                    ยังไม่มีผลลัพธ์
                  </div>
                ) : (
                  soloRoleResult.map((player, i) => (
                    <div
                      key={`${player.name}-${i}`}
                      className="rounded-xl border bg-white px-3 py-3"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <div className="text-sm font-medium text-slate-900">
                          {player.name}
                        </div>
                        {renderRoleBadge(player)}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            <div className="rounded-2xl border bg-white p-5 shadow-sm">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-base font-semibold text-slate-900">
                  ผลการสุ่มทีม + ตำแหน่ง
                </h2>

                <button
                  onClick={copyTeamAndRole}
                  disabled={teamAWithRole.length === 0 && teamBWithRole.length === 0}
                  className="rounded-xl border bg-white px-3 py-2 text-xs text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Copy ทีม+role
                </button>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border bg-gradient-to-b from-emerald-50 to-white p-4">
                  <div className="mb-3 font-semibold text-slate-900">ทีม A</div>
                  <div className="space-y-2">
                    {teamAWithRole.length === 0 ? (
                      <div className="rounded-xl border bg-white p-3 text-sm text-slate-500">
                        ยังไม่มีผลลัพธ์
                      </div>
                    ) : (
                      teamAWithRole.map((player, i) => (
                        <div
                          key={`roleA-${player.name}-${i}`}
                          className="rounded-xl border bg-white px-3 py-3"
                        >
                          <div className="flex items-center justify-between gap-3">
                            <div className="text-sm font-medium text-slate-900">
                              {player.name}
                            </div>
                            {renderRoleBadge(player)}
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>

                <div className="rounded-2xl border bg-gradient-to-b from-indigo-50 to-white p-4">
                  <div className="mb-3 font-semibold text-slate-900">ทีม B</div>
                  <div className="space-y-2">
                    {teamBWithRole.length === 0 ? (
                      <div className="rounded-xl border bg-white p-3 text-sm text-slate-500">
                        ยังไม่มีผลลัพธ์
                      </div>
                    ) : (
                      teamBWithRole.map((player, i) => (
                        <div
                          key={`roleB-${player.name}-${i}`}
                          className="rounded-xl border bg-white px-3 py-3"
                        >
                          <div className="flex items-center justify-between gap-3">
                            <div className="text-sm font-medium text-slate-900">
                              {player.name}
                            </div>
                            {renderRoleBadge(player)}
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border bg-slate-50 p-4 text-sm text-slate-600">
              <div className="font-medium text-slate-900">กติกาที่ใช้ตอนนี้</div>
              <div className="mt-1">1 ทีม role ห้ามซ้ำ</div>
              <div className="mt-1">มี role ได้สูงสุด 5 คนต่อทีม</div>
              <div className="mt-1">คนที่เกินหรือแจก role ไม่ได้ จะเป็นสำรอง</div>
              <div className="mt-1">
                ระบบจะพยายามแจกตามตำแหน่งที่แต่ละคนเลือกก่อน
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx global>{`
        @keyframes diceSpin {
          0% {
            transform: rotate(0deg) scale(1);
          }
          50% {
            transform: rotate(180deg) scale(1.05);
          }
          100% {
            transform: rotate(360deg) scale(1);
          }
        }

        .dice-spin {
          animation: diceSpin 1.6s ease-in-out infinite;
          transform-origin: center;
        }
      `}</style>
    </div>
  );
}