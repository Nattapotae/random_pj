import { ROLES, parseNames, type Preferences, type Role, type Team } from "./randomizer";

export const ROSTER_STORAGE_KEY = "rov-randomizer.roster.v1";

export type SavedRoster = {
  input: string;
  splitInput: boolean;
  teamInputs: { A: string; B: string };
  marks: Record<string, Team | "">;
  preferences: Preferences;
};

export function readSavedRoster(raw: string): SavedRoster {
  const data = JSON.parse(raw);
  if (!data || typeof data.input !== "string" || typeof data.splitInput !== "boolean"
    || typeof data.teamInputs?.A !== "string" || typeof data.teamInputs?.B !== "string") {
    throw new Error("Invalid saved roster");
  }
  const input = data.splitInput ? `${data.teamInputs.A}\n${data.teamInputs.B}` : data.input;
  const names = parseNames(input);
  const marks: SavedRoster["marks"] = Object.fromEntries(names.map((name) => [name,
    data.marks?.[name] === "A" || data.marks?.[name] === "B" ? data.marks[name] : "",
  ]));
  if (data.splitInput) {
    for (const team of ["B", "A"] as const) {
      for (const name of parseNames(data.teamInputs[team])) marks[name] = team;
    }
  }
  const preferences: Preferences = Object.fromEntries(names.map((name) => [name,
    Array.isArray(data.preferences?.[name])
      ? data.preferences[name].filter((role: unknown): role is Role => ROLES.includes(role as Role)) : [],
  ]));
  return { input, splitInput: data.splitInput, teamInputs: { A: data.teamInputs.A, B: data.teamInputs.B }, marks, preferences };
}
