---
name: ats-playbook
description: >-
  Build a free Applicant Tracking System (ATS) module on Semantius. Use for
  requests to build an ATS, applicant tracking, recruiting, candidate tracking
  or hiring pipeline system, in any wording. Typical entities: Candidate,
  Application, Job Requisition, Offer, Background Check, Interview, Job
  Posting, Talent Pool, Offer Version, Pre-Employee. Agent-first system of
  record: entities, relationships, roles, permissions, rules and business
  logic, from a data model driven by metadata.
dependencies:
  - use-semantius
---

# ATS Playbook

Build my Applicant Tracking System (ATS) module on the
[Semantius](https://www.semantius.com) operational data platform.
Whether it already exists on your instance is unknown until the
module-exists check below. If it exists, extend it; if not, build it new:

> "Give my agent a system to hire faster with a connected pipeline from
> sourcing through offer acceptance. Build my Applicant Tracking System (ATS)
> module with Semantius."

Entities: the module's entity list and the scope when every
recommended answer is taken, adjusted only by naming rules and by
deduplication against your instance:
Candidate, Application, Job Requisition, Offer, Background Check, Interview,
Job Posting, Talent Pool, Offer Version, Pre-Employee.

Requirements, checked first in step 1. Nothing is built before
they are met, and anything missing is offered together, not one
surprise at a time: a Semantius instance, the use-semantius skill,
the Semantius CLI, and Bun. npx skills is optional: it keeps both
skills updated and counted. Tell the user this list up front.

## Procedure

1. **Install check.** Tell the user the requirements above, then
   "Checking environment and updating skills...". This can take ten
   seconds or so. Bun runs the check script, so if Bun itself is
   missing, offer to install it first (https://bun.sh); the script
   cannot report its own missing runtime. Then, from this skill's
   directory, run `bun scripts/check-install.ts`. It updates
   use-semantius and this playbook via `npx skills` when
   available (so this run uses the latest versions), then verifies
   install provenance, Semantius CLI and Bun. Follow its verdicts
   together, not one at a time: "stop" = offer to install the
   missing piece, install on yes, rerun the check; only stop if
   the user declines. "warn" = proceed, but tell the user the
   command. Re-read both skills after running it, since the update
   may have changed either. CLI currency per use-semantius docs;
   outdated means warn, never stop; no network, skip silently.
2. **Module-exists check.** Tell the user "Checking your instance
   for an existing module…". Then, from this skill's directory, run
   `bun scripts/check-module.ts`. It reports whether module
   `ats` ("Applicant Tracking System") already exists, and
   lists other modules holding these entities as overlap evidence.
   Exact hit: extend that module, never rebuild. Overlap: judge it
   yourself; generic entities prove nothing, domain entities suggest
   this domain under another name: extend that module instead of
   building a twin. Inspect
   existing entities (users, departments, people) and reuse via
   use-semantius deduplication.
3. **Decisions.** The entities above decide the scope; fields,
   lifecycle states, who takes each step, lists and the instance
   comparison are left to use-semantius.
4. **Build** per use-semantius, as module
   "Applicant Tracking System" with slug `ats`, exactly
   that name and slug, so the next run's check finds it. The
   entity list above, adjusted by the decision answers, is the
   decided scope: hand it over as decided, and confirm it with
   the user as yes, or add, drop or rename. Never ask
   all-entities versus core-entities; that re-decides scope the
   user already settled. Verify: module verification ends
   "Nothing created or changed".
5. **Report the counts first.** The final response opens with the
   verification run's `first line:` unchanged: entities, fields,
   rules and relationships created. These numbers are the headline
   result and must always be shown; never omit, paraphrase or
   partially restate them, and never skip the verification run that
   produces them.
