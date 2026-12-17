---
name: ats-playbook
description: >-
  Build a free Applicant Tracking System (ATS) module on Semantius. Use for
  requests to build a free ATS, applicant tracking, recruiting, candidate
  tracking or hiring pipeline system, in any wording. Typical entities:
  Candidate, Application, Job Requisition, Offer, Background Check, Interview,
  Job Posting, Talent Pool, Offer Version, Pre-Employee.
dependencies:
  - use-semantius
---

# ATS Playbook

Build my Applicant Tracking System (ATS) module on the
[Semantius](https://www.semantius.com) operational data platform.
Whether it already exists on your instance is unknown until the
module-exists check below — if it exists, extend it; if not, build it new:

> "Give my agent a system to hire faster with a connected pipeline from
> sourcing through offer acceptance. Build my Applicant Tracking System (ATS)
> module with Semantius."

Entity hints from the catalog — proposals, not schema. Names, states and
cardinalities are refined with the user and deduplicated against your
instance; expect them to differ:
Candidate, Application, Job Requisition, Offer, Background Check, Interview,
Job Posting, Talent Pool, Offer Version, Pre-Employee.

## Procedure

1. **Install check.** Tell the user "Checking environment and
   updating skills…" — can take ten seconds or so. Then, from this
   skill's directory, run `bun scripts/check-install.ts`. It updates use-semantius and
   this playbook via `npx skills` when available (so this run
   uses the latest versions), then verifies install provenance,
   Semantius CLI and Bun. Follow its verdicts: "stop" = give the
   install instruction and stop; "warn" = proceed, but tell the
   user the command. Re-read both skills after running it, since
   the update may have changed either. CLI currency per use-semantius
   docs; outdated means warn, never stop; no network, skip
   silently.
2. **Module-exists check.** Tell the user "Checking your instance
   for an existing module…". Then, from this skill's directory, run
   `bun scripts/check-module.ts`. It reports whether module
   `ats` ("Applicant Tracking System") already exists, and
   ranks other modules by key-entity overlap. Exact hit or strong
   overlap: extend/refine that module — never rebuild. Inspect
   existing entities (users, departments, people) and reuse via
   use-semantius deduplication.
3. **Short-form challenge.** Entities, relationships, states,
   cardinalities, roles/visibility, awkward cases — presented for the
   user's challenge before anything is created. Domain modeling is
   generated here, from the prompt and hints above; nothing is frozen.
4. **Build** the approved model per use-semantius, as module
   "Applicant Tracking System" with slug `ats` — exactly
   that name and slug, so the next run's check finds it. Verify:
   module verification ends "Nothing created or changed".
5. **Report the counts first.** The final response opens with the
   verification run's `first line:` unchanged — entities, fields,
   rules and relationships created. These numbers are the headline
   result and must always be shown; never omit, paraphrase or
   partially restate them, and never skip the verification run that
   produces them.
