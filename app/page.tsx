"use client";

import { useMemo, useState } from "react";

function shuffle<T>(array: T[]) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function parseNames(input: string) {
  // 1 คน / 1 บรรทัด (ตัดว่าง + กันชื่อซ้ำแบบง่าย ๆ)
  const raw = input
    .split("\n")
    .map((n) => n.trim())
    .filter(Boolean);

  // unique by case-insensitive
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

export default function RandomTeamsPage() {
  const [input, setInput] = useState<string>("");
  const [teamA, setTeamA] = useState<string[]>([]);
  const [teamB, setTeamB] = useState<string[]>([]);
  const [error, setError] = useState<string>("");
  const [isShuffling, setIsShuffling] = useState(false);

  const names = useMemo(() => parseNames(input), [input]);

  const handleRandom = async () => {
    setError("");
    if (names.length < 2) {
      setTeamA([]);
      setTeamB([]);
      setError("กรุณาใส่อย่างน้อย 2 คน");
      return;
    }

    setIsShuffling(true);

    // animation: สลับผลลัพธ์เร็ว ๆ ก่อนหยุด
    const cycles = 10;
    const interval = 90;

    for (let i = 0; i < cycles; i++) {
      await sleep(interval);
      const tmp = shuffle(names);
      const mid = Math.ceil(tmp.length / 2);
      setTeamA(tmp.slice(0, mid));
      setTeamB(tmp.slice(mid));
    }

    setIsShuffling(false);
  };

  const handleClear = () => {
    setInput("");
    setTeamA([]);
    setTeamB([]);
    setError("");
  };

  const copyTeam = async (label: string, team: string[]) => {
    const text = `${label}\n` + team.map((n, i) => `${i + 1}. ${n}`).join("\n");
    await navigator.clipboard.writeText(text);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Overlay ตอนกำลังสุ่ม */}
      {isShuffling && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/30 backdrop-blur-sm">
          <div className="rounded-2xl bg-white px-8 py-6 shadow-xl">
            <div className="dice-spin text-5xl">🎲</div>
          </div>
        </div>
      )}

      <div className="mx-auto max-w-5xl px-4 py-10">
        {/* Header */}
        <div className="mb-6 flex flex-col gap-2">
          <div className="inline-flex w-fit items-center gap-2 rounded-full border bg-white px-3 py-1 text-sm text-slate-700 shadow-sm">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            Random Team Splitter
          </div>
          <h1 className="text-3xl font-semibold tracking-tight text-slate-900">
            สุ่มแบ่งทีม A / B
          </h1>
          <p className="text-slate-600">
            ใส่ชื่อ <span className="font-medium">1 คน ต่อ 1 บรรทัด</span>{" "}
            แล้วกดสุ่ม ระบบจะแบ่งครึ่งให้อัตโนมัติ (ถ้าจำนวนคี่ ทีม A จะมากกว่า
            1 คน)
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Input Card */}
          <div className="rounded-2xl border bg-white p-5 shadow-sm">
            <div className="mb-3 flex items-center justify-between">
              <div>
                <h2 className="text-base font-semibold text-slate-900">
                  รายชื่อผู้เข้าร่วม
                </h2>
                <p className="text-sm text-slate-600">
                  ตรวจพบ <span className="font-medium">{names.length}</span> คน
                  (ตัดชื่อซ้ำอัตโนมัติ)
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handleClear}
                  disabled={isShuffling}
                  className="rounded-xl border px-3 py-2 text-sm text-slate-700 hover:bg-slate-50 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  เคลียร์
                </button>

                <button
                  onClick={handleRandom}
                  disabled={isShuffling}
                  className={`rounded-xl px-4 py-2 text-sm font-medium text-white
                    ${
                      isShuffling
                        ? "bg-slate-500 animate-pulse cursor-not-allowed"
                        : "bg-slate-900 hover:bg-slate-800 active:scale-[0.99]"
                    }`}
                >
                  {isShuffling ? "กำลังสุ่ม..." : "สุ่มทีม"}
                </button>
              </div>
            </div>

            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              rows={12}
              placeholder={
                "พิมพ์ชื่อ 1 คน ต่อ 1 บรรทัด\nเช่น\nสมชาย\nสมหญิง\nAlex\nBen"
              }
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
                <div className="text-xs text-slate-500">ทีม A</div>
                <div className="text-lg font-semibold text-slate-900">
                  {teamA.length || "—"}
                </div>
              </div>
              <div className="rounded-2xl border bg-white p-3">
                <div className="text-xs text-slate-500">ทีม B</div>
                <div className="text-lg font-semibold text-slate-900">
                  {teamB.length || "—"}
                </div>
              </div>
            </div>
          </div>

          {/* Result Card */}
          <div className="rounded-2xl border bg-white p-5 shadow-sm">
            <div className="mb-3 flex items-center justify-between">
              <div>
                <h2 className="text-base font-semibold text-slate-900">
                  ผลการสุ่ม
                </h2>
                <p className="text-sm text-slate-600">
                  กดสุ่มได้เรื่อย ๆ จนกว่าจะพอใจ
                </p>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {/* Team A */}
              <div className="rounded-2xl border bg-gradient-to-b from-emerald-50 to-white p-4">
                <div className="mb-3 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-600 text-sm font-semibold text-white">
                      A
                    </span>
                    <div>
                      <div className="font-semibold text-slate-900">ทีม A</div>
                      <div className="text-xs text-slate-600">
                        {teamA.length || 0} คน
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => copyTeam("Team A", teamA)}
                    disabled={teamA.length === 0}
                    className="rounded-xl border bg-white px-3 py-2 text-xs text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    Copy
                  </button>
                </div>

                <div className="space-y-2">
                  {teamA.length === 0 ? (
                    <div className="rounded-xl border bg-white p-3 text-sm text-slate-500">
                      ยังไม่มีผลลัพธ์
                    </div>
                  ) : (
                    teamA.map((n, i) => (
                      <div
                        key={`A-${i}`}
                        className="pop-in flex items-center justify-between rounded-xl border bg-white px-3 py-2"
                      >
                        <div className="text-sm text-slate-900">{n}</div>
                        <div className="text-xs text-slate-500">#{i + 1}</div>
                      </div>
                    ))
                  )}
                </div>
              </div>

              {/* Team B */}
              <div className="rounded-2xl border bg-gradient-to-b from-indigo-50 to-white p-4">
                <div className="mb-3 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-indigo-600 text-sm font-semibold text-white">
                      B
                    </span>
                    <div>
                      <div className="font-semibold text-slate-900">ทีม B</div>
                      <div className="text-xs text-slate-600">
                        {teamB.length || 0} คน
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => copyTeam("Team B", teamB)}
                    disabled={teamB.length === 0}
                    className="rounded-xl border bg-white px-3 py-2 text-xs text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    Copy
                  </button>
                </div>

                <div className="space-y-2">
                  {teamB.length === 0 ? (
                    <div className="rounded-xl border bg-white p-3 text-sm text-slate-500">
                      ยังไม่มีผลลัพธ์
                    </div>
                  ) : (
                    teamB.map((n, i) => (
                      <div
                        key={`B-${i}`}
                        className="pop-in flex items-center justify-between rounded-xl border bg-white px-3 py-2"
                      >
                        <div className="text-sm text-slate-900">{n}</div>
                        <div className="text-xs text-slate-500">#{i + 1}</div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>

            <div className="mt-4 rounded-2xl border bg-slate-50 p-4 text-sm text-slate-600">
              <div className="font-medium text-slate-900">Tip</div>
              ถ้าอยากเพิ่มกติกา (ล็อคหัวหน้าทีม / กันคนอยู่ทีมเดียวกัน /
              สุ่มหลายทีม) บอกเงื่อนไขมาได้เลย
            </div>
          </div>
        </div>
      </div>

      {/* CSS สำหรับ pop-in animation */}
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
