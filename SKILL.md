---
name: ats-playbook
description: >-
  Build a free Applicant Tracking System (ATS) module on Semantius. Use for
  requests to build an ATS, applicant tracking, recruiting, candidate tracking
  or hiring pipeline system, in any wording. Typical entities: Application,
  Candidate, Department, Hiring Stage, Hiring Team Member, Job, Location,
  Offer, Offer Approval, Offer Template, Talent Pool, Talent Pool Membership,
  Referral, Job Requisition, Requisition Approval, Job Board, Job Posting,
  Interview, Interviewer Assignment, Scorecard, Scorecard Criterion, Scorecard
  Template, Hiring Pipeline Template. Agent-first system of record: entities,
  relationships, roles, permissions, rules and business logic, from a data
  model driven by metadata.
---

# ATS Playbook

Build an Applicant Tracking System (ATS) module on the
[Semantius](https://www.semantius.com) operational data platform.
Whether it already exists on the user's instance is unknown until the
module-exists check below. If it exists, extend it. If it does not
exist, build it new. The user's request, in domain-name-only form:

> "Build my Applicant Tracking System (ATS) module with Semantius."

Features. The core feature is always included. Common features
are included in the common setup. Also available features are
included only when the user chooses them in the questionnaire.
Every entity, list and platform label belongs to exactly one
feature, adjusted only by naming rules and by deduplication
against the user's instance. A conditional entity belongs to its
feature and is created only when the named modeling answer is
chosen.

**Core:**

- Applicant tracking. Entities: Application, Candidate, Department, Hiring
  Stage, Hiring Team Member, Job, Location. Conditional entities: Hiring
  Pipeline Template (only when modeling question 1 answer a is chosen). Lists:
  Rejection Reason, Source. Platform labels: Tag.

**Common:**

- Offers. Entities: Offer, Offer Approval, Offer Template.
- Talent pools. Entities: Talent Pool, Talent Pool Membership.
- Employee referrals. Entities: Referral.
- Requisitions. Entities: Job Requisition, Requisition Approval. Conditional
  entities: Opening (only when modeling question 2 answer b is chosen).
- Job posting and distribution. Entities: Job Board, Job Posting.
- Interviews and scorecards. Entities: Interview, Interviewer Assignment,
  Scorecard, Scorecard Criterion, Scorecard Template.

**Also available:**

- Agency management. Entities: Agency, Agency Contact. Conditional entities:
  Agency Submission (only when modeling question 3 answer a is chosen).

Similar products: Ashby, Greenhouse, Lever, SmartRecruiters, Workable.

**Notes (modeling facts the build applies):**

- Application links one Candidate to one Job and carries the stage, status,
  source and dates for that pair.
- Scorecard criteria are defined in a Scorecard Template that a job picks or
  copies.
- Offer wording comes from an Offer Template that is picked or copied for an
  offer.
- A Candidate joins a Talent Pool through a Talent Pool Membership entity.
- Interview and Scorecard are separate entities linked to Application.
  Scorecard Criterion is its own entity, and a Scorecard links to the
  Candidate through Application.

Requirements, checked first in step 1. Nothing is built before
they are met. Anything missing is offered together, not one
surprise at a time. The requirements are a Semantius instance,
the companion skill (named use-semantius, or semantius-cli in
environments where skills are uploaded), the Semantius CLI, and
Bun. npx skills is optional. In environments that support it,
npx skills can install a missing skill. Tell the user this list
up front.

## Procedure

1. **Install check.** Tell the user the requirements above, then
   "Checking requirements...". Bun runs the check script. If Bun
   itself is missing, offer to install it first (https://bun.sh).
   The script cannot report its own missing runtime. Then, from
   this skill's directory, run `bun scripts/check-install.ts`.
   The script checks install provenance, the Semantius CLI and
   Bun. It does not update skills. Follow its verdicts together,
   not one at a time. A "stop" verdict means a required piece is
   missing. Offer to install it. Install it if the user says
   yes, then rerun the check. Stop only if the user declines. A
   "warn" verdict means proceed, but tell the user what the
   warning says. One warning needs a separate check first: the
   script cannot see uploaded skills, so missing npx provenance
   does not prove the companion skill is missing. Check the
   available skills for use-semantius and for semantius-cli.
   Either name counts as present, including an uploaded skill.
   Treat the companion skill as missing only if neither name is
   available. If it is missing and this environment supports
   npx skills, offer to install it with
   `npx skills add semantius/semantius-cli`, then rerun the
   check. If skills are uploaded or managed by this environment
   and npx cannot install into it, npx will not fix this. Tell
   the user to add or upload the companion skill from
   https://github.com/semantius/semantius-cli through this
   environment's skill settings or upload. The skill name is
   use-semantius. It may appear as semantius-cli after upload.
   Then rerun this step. Stop only if neither companion skill
   is available and the user declines or cannot add it. Read
   the companion skill instructions before building. Check the
   Semantius CLI version against the companion skill docs. If
   the CLI is outdated, warn the user and continue. Do not stop
   for an outdated CLI. If there is no network, skip the
   version check.

2. **Module-exists check.** Tell the user "Checking the instance
   for an existing module…". Then, from this skill's directory, run
   `bun scripts/check-module.ts`. It reports whether module
   `ats` ("Applicant Tracking System") already exists. It
   also lists other modules holding these entities as overlap
   evidence. An exact hit means extend that module and never
   rebuild it. For overlap, judge it yourself. Generic entities
   prove nothing. Domain entities suggest this domain under
   another name, so extend that module instead of building a
   twin. Inspect existing entities (users, departments, people)
   and reuse them through the companion skill's deduplication.

3. **Questionnaire or common answers.** The features above and the
   modeling questions below decide the scope. Fields, lifecycle
   states, who takes each step and the instance comparison are
   left to the companion skill. Do not present entities,
   relationships, states, cardinalities or roles before this step.
   The companion skill shows the decided entity list once, before
   anything is created.

   First read the initial request against the features and modeling
   questions below. A feature or modeling choice the request already
   answers, in either direction, is taken as answered and is not asked
   again.

   Then ask upfront: "We recommend a short questionnaire first, so the setup
   fits your company. Or we can implement the common answers now."

   If the user chooses the common answers, or gives no preference, include
   the core feature and the common features (Offers, Talent pools, Employee
   referrals, Requisitions, Job posting and distribution, Interviews and
   scorecards), apply any feature choices already named in the request, and
   use the default modeling answers for included features. Also available
   features (Agency management) are included only when the request or
   questionnaire chooses them.

   If the user chooses the questionnaire, ask one bundled optional-features
   question listing the common features and the also available features. The
   core feature is always included. Ask which optional features to add or
   remove, and take the answer in one reply. An included feature brings all
   its entities, lists and platform labels. Its conditional entities are
   created only when the named modeling answer is chosen. A feature that is
   not included brings none of them.

   Then ask the modeling questions below one per message, in list order: the
   question, the facts behind it, and its lettered answers in the same
   message, then wait for the answer before the next. Skip a modeling
   question when its feature was not included. Never ask for reply codes.

   **Modeling question 1: Where are hiring stages defined?**

   Facts: The common answer was a pipeline template in three of five, and
   separate stages for each job in two of five. Vendor evidence named
   templates most often, then stages defined for each job, then one set for
   all jobs.

   - **a.** In a template, picked or copied for a job (common answer,
     default) → adds Hiring Pipeline Template. Hiring Stage belongs to a
     Hiring Pipeline Template, and a job picks or copies the template stages
   - **b.** Separately for each job → Hiring Stage belongs directly to each
     Job
   - **c.** Once for all jobs → one Hiring Stage set is shared by every Job

   **Modeling question 2: Does a Job Requisition link directly to a Job, or
   through an Opening?**

   Facts: The common answer was a direct link in four of five, and a link
   through Opening in one of five.

   - **a.** Job Requisition links directly to Job (common answer, default) →
     the requisition carries the approved headcount and status for the job
   - **b.** Job Requisition links to Job through Opening → adds Opening.
     Each Opening is one authorized position under the requisition, linked to
     the Job that fills it

   **Modeling question 3: Does an Agency link to a Candidate directly, or
   through an Agency Submission?**

   Ask only if Agency management is included.

   Facts: The common answer was a link through Agency Submission in three of
   five, and a direct link in two of five. Vendor evidence was split evenly.

   - **a.** Agency links to Candidate through Agency Submission (common
     answer, default) → adds Agency Submission. The submission carries the
     agency, candidate, job, date and fee status
   - **b.** Agency links directly to Candidate → the agency is recorded as
     the candidate source, with no Agency Submission entity

   After the questionnaire or common answers, do not ask a second scope
   question.

4. **Build** per the companion skill, as module
   "Applicant Tracking System" with slug `ats`, exactly
   that name and slug, so the next run's check finds it. The
   decided entity list, adjusted by the modeling answers, is the
   decided scope. Hand it over as decided. Confirm it with the
   user as yes, or add, drop or rename. Never ask all-entities
   versus core-entities. That re-decides scope the user already
   settled. Verify that module verification ends with
   "Nothing created or changed".

5. **Report the counts first.** Start the final response with the
   counts from verification: how many entities, fields, rules and
   relationships were created. If the verification output starts
   with a line containing those counts, copy that counts line
   exactly as the first line of the final response. These numbers
   are the headline result and must always be shown. Never omit
   them, paraphrase them, or partially restate them. Never skip
   the verification run that produces them.
