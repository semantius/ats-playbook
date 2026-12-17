// Deterministic install check for this playbook.
// Verifies: use-semantius and this playbook were installed via
// `npx skills add` (provenance via `npx skills list`, so updates are
// tracked and installs counted), Semantius CLI present, Bun present.
// Output: JSON verdicts. "stop" = missing prerequisite, give the
// install instruction and stop. "warn" = proceed, but tell the user
// the command. Latest-version checks stay with the agent:
// `npx skills update` mutates, this script never does.
import { spawnSync } from "node:child_process";

const PLAYBOOK = "ats-playbook";

type Verdict = { check: string; status: "ok" | "warn" | "stop"; detail: string; command?: string };
const verdicts: Verdict[] = [];

const run = (cmd: string, args: string[]) =>
  spawnSync(cmd, args, { encoding: "utf8", timeout: 60_000 });

// Skill provenance via npx skills list. Scope is cwd-dependent:
// project list reads ./skills-lock.json, -g reads the global one.
// Check both and merge; a skill counts if either scope tracks it.
const list = run("npx", ["-y", "skills", "list"]);
const listGlobal = run("npx", ["-y", "skills", "list", "-g"]);
if ((list.error || list.status !== 0) && (listGlobal.error || listGlobal.status !== 0)) {
  verdicts.push({
    check: "skills-cli",
    status: "warn",
    detail: "npx skills list failed; provenance unverified",
    command: `npx skills add semantius/${PLAYBOOK}`,
  });
} else {
  const out = `${list.stdout ?? ""}\n${listGlobal.stdout ?? ""}`;
  for (const [name, source] of [
    ["use-semantius", "semantius/semantius-cli"],
    [PLAYBOOK, `semantius/${PLAYBOOK}`],
  ] as const) {
    // List output: name line, then an indented Agents/Source line.
    const lines = out.split("\n");
    const idx = lines.findIndex((l) => new RegExp(`^${name}\\s`).test(l));
    const window = idx >= 0 ? lines.slice(idx, idx + 3) : [];
    const found = window.some((l) => l.includes(`Source: ${source}`));
    const untracked = idx >= 0 && window.some((l) => l.includes("Source: untracked"));
    verdicts.push(
      found
        ? { check: name, status: "ok", detail: `installed via npx skills from ${source}` }
        : {
            check: name,
            status: name === "use-semantius" && idx < 0 ? "stop" : "warn",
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
console.log(JSON.stringify({ playbook: PLAYBOOK, overall, verdicts }, null, 2));
