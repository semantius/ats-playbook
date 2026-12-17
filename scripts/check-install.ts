// Deterministic install check for this playbook.
// Verifies: use-semantius and this playbook were installed via
// `npx skills add` (provenance via `npx skills list`, so updates are
// tracked and installs counted), Semantius CLI present, Bun present.
// Output: JSON verdicts. "stop" = missing prerequisite, give the
// install instruction and stop. "warn" = proceed, but tell the user
// the command. Before checking, the script updates both skills via
// `npx skills update` (named skills, both scopes) so the run uses
// the latest versions; missing npx or skill returns a hint verdict
// and the agent decides. The install prompt stays generic.
import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const PLAYBOOK = "ats-playbook";

type Verdict = { check: string; status: "ok" | "warn" | "stop"; detail: string; command?: string };
const verdicts: Verdict[] = [];
const updated: string[] = [];

const run = (cmd: string, args: string[], cwd?: string) =>
  spawnSync(cmd, args, { encoding: "utf8", timeout: 60_000, cwd });

// `npx skills list` reads ./skills-lock.json only, no upward search,
// and step 1 runs from the skill directory. Walk up from the skill
// directory and from cwd to find lock files, list in each.
const lockDirs = new Set<string>();
for (const start of [dirname(fileURLToPath(import.meta.url)), process.cwd()]) {
  let dir = resolve(start);
  for (;;) {
    if (existsSync(join(dir, "skills-lock.json"))) lockDirs.add(dir);
    const parent = dirname(dir);
    if (parent === dir) break;
    dir = parent;
  }
}

// Update both skills first (named only, both scopes; no-match is a
// harmless no-op). Changed detection: update output mentions the
// skill name with updated/upgraded wording; when unsure, report
// changed so the agent re-reads — re-reading is cheap.
for (const scope of [[], ["-g"]] as const) {
  for (const dir of lockDirs.size ? [...lockDirs] : [undefined]) {
    const up = run(
      "npx",
      ["-y", "skills", "update", "use-semantius", PLAYBOOK, "-y", ...scope],
      dir,
    );
    if (up.error) {
      verdicts.push({
        check: "skills-update",
        status: "warn",
        detail: "npx not available; skills not updated, provenance may be untracked",
        command: `npx skills add semantius/${PLAYBOOK}`,
      });
      break;
    }
    const out = `${up.stdout ?? ""}\n${up.stderr ?? ""}`;
    for (const name of ["use-semantius", PLAYBOOK]) {
      if (new RegExp(`${name}.*(updated|upgraded|new version)`, "i").test(out) &&
          !updated.includes(name)) {
        updated.push(name);
      }
    }
  }
}

// Skill provenance via npx skills list: every lock directory found
// above, plus global scope. A skill counts if any scope tracks it.
const lists = [
  ...[...lockDirs].map((dir) => run("npx", ["-y", "skills", "list"], dir)),
  run("npx", ["-y", "skills", "list", "-g"]),
];
if (lists.every((l) => l.error || l.status !== 0)) {
  verdicts.push({
    check: "skills-cli",
    status: "warn",
    detail: "npx skills list failed; provenance unverified",
    command: `npx skills add semantius/${PLAYBOOK}`,
  });
} else {
  const out = lists.map((l) => l.stdout ?? "").join("\n");
  for (const [name, source] of [
    ["use-semantius", "semantius/semantius-cli"],
    [PLAYBOOK, `semantius/${PLAYBOOK}`],
  ] as const) {
    // List output: name line, then an indented Agents/Source line.
    // Check every match: a tracked entry after an untracked one counts.
    const lines = out.split("\n");
    const starts = lines
      .map((l, i) => (new RegExp(`^${name}\\s`).test(l) ? i : -1))
      .filter((i) => i >= 0);
    const windows = starts.map((i) => lines.slice(i, i + 3));
    const found = windows.some((w) => w.some((l) => l.includes(`Source: ${source}`)));
    const untracked = windows.some((w) => w.some((l) => l.includes("Source: untracked")));
    verdicts.push(
      found
        ? { check: name, status: "ok", detail: `installed via npx skills from ${source}` }
        : {
            check: name,
            status: name === "use-semantius" && starts.length === 0 ? "stop" : "warn",
            detail: untracked
              ? `${name} present but untracked (hand-installed or global without lock); updates will go unnoticed`
              : name === "use-semantius"
                ? "use-semantius not installed via npx skills"
                : "playbook not installed via npx skills; updates will go unnoticed",
            command: `npx skills add ${source}`,
          },
    );
  }
}

// Semantius CLI present (version reported; latest comparison is the agent's).
const cli = run("semantius", ["--version"]);
verdicts.push(
  cli.status === 0
    ? { check: "semantius-cli", status: "ok", detail: (cli.stdout ?? "").trim() }
    : {
        check: "semantius-cli",
        status: "stop",
        detail: "Semantius CLI not found on PATH",
        command: "install per use-semantius skill docs",
      },
);

// Bun present (runs this playbook's scripts).
const bun = run("bun", ["--version"]);
verdicts.push(
  bun.status === 0
    ? { check: "bun", status: "ok", detail: (bun.stdout ?? "").trim() }
    : { check: "bun", status: "stop", detail: "Bun not found on PATH", command: "https://bun.sh" },
);

const overall = verdicts.some((v) => v.status === "stop")
  ? "stop"
  : verdicts.some((v) => v.status === "warn")
    ? "warn"
    : "ok";
console.log(JSON.stringify({ playbook: PLAYBOOK, overall, updated, verdicts }, null, 2));
