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

1. **Install check.** use-semantius skill and Semantius CLI present?
   If not, stop and give the install instruction
   (`npx -y skills add semantius/semantius-cli`, CLI per skill docs).
2. **Module-exists check.** Run `bun scripts/check-module.ts`. It
   reports whether module `applicant-tracking` ("Applicant Tracking")
   already exists, and ranks other modules by key-entity overlap.
   Exact hit or strong overlap: extend/refine that module — never
   rebuild. Inspect existing entities (users, departments, people)
   and reuse via use-semantius deduplication.
3. **Short-form challenge.** Entities, relationships, states,
   cardinalities, roles/visibility, awkward cases — presented for the
   user's challenge before anything is created. Domain modeling is
   generated here, from the prompt and hints above; nothing is frozen.
4. **Build** the approved model per use-semantius. Verify: module
   verification ends "Nothing created or changed".
