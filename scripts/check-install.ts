// Deterministic install check for this playbook, KISS and reliable
// first. Updates the companion skill and this playbook via
// `npx skills` when available (named skills, project lock dirs plus
// global once; usage counted, latest versions), then verifies
// install provenance, Semantius CLI and Bun. The companion skill is
// accepted as use-semantius or as semantius-cli. This script cannot
// see uploaded skills, so missing npx provenance is a warning, not
// proof that the companion skill is missing. The agent checks its
// available skills under both names before treating it as missing.
// Output: JSON verdicts. "stop" = missing prerequisite, give the
// install instruction and stop. "warn" = proceed, but tell the user
// the command. The agent re-reads both skills after running this,
// unconditionally, no changed-detection parsing.
import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const PLAYBOOK = "ats-playbook";

type Verdict = { check: string; status: "ok" | "warn" | "stop"; detail: string; command?: string };
const verdicts: Verdict[] = [];

// Short timeout: offline must skip fast, not stall the build.
const run = (cmd: string, args: string[], cwd?: string) =>
  spawnSync(cmd, args, { encoding: "utf8", timeout: 15_000, cwd });

const failDetail = (error: Error) =>
  (error as NodeJS.ErrnoException).code === "ETIMEDOUT"
    ? "timed out (network?); skipped"
    : "npx not available; skipped";

// `npx skills list` reads ./skills-lock.json only, no upward search,
// and step 1 runs from the skill directory. Walk up from the skill
// directory and from cwd to find lock files.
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

// Update both skills: once per project lock dir, once global.
// No-match is a harmless no-op. First failure warns once and stops
// further update attempts.
const updateRuns: { args: string[]; cwd?: string }[] = [
  ...[...lockDirs].map((dir) => ({
    args: ["-y", "skills", "update", "use-semantius", "semantius-cli", PLAYBOOK, "-y"],
    cwd: dir,
  })),
  { args: ["-y", "skills", "update", "use-semantius", "semantius-cli", PLAYBOOK, "-y", "-g"] },
];
let npxTimedOut = false;
for (const { args, cwd } of updateRuns) {
  const up = run("npx", args, cwd);
  if (up.error) {
    npxTimedOut = (up.error as NodeJS.ErrnoException).code === "ETIMEDOUT";
    verdicts.push({
      check: "skills-update",
      status: "warn",
      detail: `skill update ${failDetail(up.error)}`,
      command: `npx skills add semantius/${PLAYBOOK}`,
    });
    break;
  }
}

// Skill provenance via npx skills list: every lock directory found
// above, plus global scope. A skill counts if any scope tracks it.
// After an npx timeout, skip the list calls: each would repeat the
// timeout. Provenance unverified is the honest verdict offline.
const lists = npxTimedOut
  ? []
  : [
      ...[...lockDirs].map((dir) => run("npx", ["-y", "skills", "list"], dir)),
      run("npx", ["-y", "skills", "list", "-g"]),
    ];
if (lists.length === 0 || lists.every((l) => l.error || l.status !== 0)) {
  verdicts.push({
    check: "skills-cli",
    status: "warn",
    detail:
      "npx skills list failed, so install provenance is unverified. Check available skills for use-semantius or semantius-cli. Uploaded skills are not visible to this script.",
    command: `npx skills add semantius/${PLAYBOOK}`,
  });
} else {
  const out = lists.map((l) => l.stdout ?? "").join("\n");
  const lines = out.split("\n");
  // List output: name line, then an indented Agents/Source line.
  // Check every match: a tracked entry after an untracked one counts.
  const windowsFor = (name: string) =>
    lines
      .map((l, i) => (new RegExp(`^${name}\\s`).test(l) ? i : -1))
      .filter((i) => i >= 0)
      .map((i) => lines.slice(i, i + 3));
  const tracked = (name: string, source: string) =>
    windowsFor(name).some((w) => w.some((l) => l.includes(`Source: ${source}`)));
  const untracked = (name: string) =>
    windowsFor(name).some((w) => w.some((l) => l.includes("Source: untracked")));

  const companionNames = ["use-semantius", "semantius-cli"] as const;
  const companionSource = "semantius/semantius-cli";
  const companionTracked = companionNames.find((name) =>
    tracked(name, companionSource),
  );
  const companionUntracked = companionNames.find((name) => untracked(name));
  verdicts.push(
    companionTracked
      ? {
          check: "companion-skill",
          status: "ok",
          detail: `${companionTracked} installed via npx skills from ${companionSource}`,
        }
      : {
          check: "companion-skill",
          status: "warn",
          detail: companionUntracked
            ? `${companionUntracked} present but untracked (uploaded, hand-installed or global without lock). It counts as present. Updates will go unnoticed.`
            : "Companion skill provenance unverified by npx skills. Check available skills for use-semantius or semantius-cli. Uploaded skills are not visible to this script, so this does not prove it is missing.",
          command: `npx skills add ${companionSource}`,
        },
  );

  const playbookSource = `semantius/${PLAYBOOK}`;
  verdicts.push(
    tracked(PLAYBOOK, playbookSource)
      ? {
          check: PLAYBOOK,
          status: "ok",
          detail: `installed via npx skills from ${playbookSource}`,
        }
      : {
          check: PLAYBOOK,
          status: "warn",
          detail: untracked(PLAYBOOK)
            ? `${PLAYBOOK} present but untracked (uploaded, hand-installed or global without lock). It counts as present. Updates will go unnoticed.`
            : "Playbook provenance unverified by npx skills. Check available skills. Uploaded skills are not visible to this script. Updates will go unnoticed.",
          command: `npx skills add ${playbookSource}`,
        },
  );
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
        command: "install per companion skill docs (use-semantius or semantius-cli)",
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
console.log(JSON.stringify({ playbook: PLAYBOOK, overall, verdicts }, null, 2));
