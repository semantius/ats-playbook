---
name: ats-playbook
description: >-
  Build a free Applicant Tracking System (ATS) module on Semantius. Use for
  requests to build an ATS, applicant tracking, recruiting, candidate tracking
  or hiring pipeline system, in any wording. Typical entities: Application,
  Candidate, Candidate Source, Department, Hiring Stage, Hiring Team Member,
  Job, Location, Interview, Interview Type, Interviewer, Scorecard, Scorecard
  Attribute, Scorecard Rating, Application Answer, Application Question, Job
  Posting, Offer, Offer Template, Pipeline Template, Scorecard Template,
  Application Form. Agent-first system of record: entities, relationships,
  roles, permissions, rules and business logic, from a data model driven by
  metadata.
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

- Applicant tracking. Entities: Application, Candidate, Candidate Source,
  Department, Hiring Stage, Hiring Team Member, Job, Location. Conditional
  entities: Pipeline Template (only when modeling question 1 answer a is
  chosen). Lists: Employment Type, Rejection Reason. Platform labels:
  Candidate Tag.

**Common:**

- Interviews and scorecards. Entities: Interview, Interview Type,
  Interviewer, Scorecard, Scorecard Attribute, Scorecard Rating. Conditional
  entities: Scorecard Template (only when modeling question 2 answer a is
  chosen), Interview Template (only when modeling question 3 answer b is
  chosen).
- Job postings. Entities: Application Answer, Application Question, Job
  Posting. Conditional entities: Application Form (only when modeling question
  4 answer a is chosen). Lists: Job Board.
- Offers. Entities: Offer, Offer Template.

**Also available:**

- Employee referrals. Entities: Referral.
- Approvals. Entities: Approval, Approval Flow. Conditional entities:
  Approval Flow Template (only when modeling question 5 answer b is chosen).
- Background checks. Entities: Background Check.
- EEO self-identification. Entities: EEO Self-Identification.

Similar products: Ashby, Greenhouse, Lever, SmartRecruiters, Workable,
JazzHR, BambooHR.

**Notes (modeling facts the build applies):**

- Employers covered by Title VII and the ADA (15 or more employees) and the
  ADEA (20 or more employees) keep applications, resumes, job postings and
  the records of hiring decisions, including why a candidate was not hired,
  for at least one year from when the record was made or the decision was
  taken, and longer while a discrimination charge is open.
- Federal contractors and subcontractors above the contract thresholds
  invite applicants to self-identify as protected veterans before and after
  the offer, keep the answers confidential and apart from the application
  file, and keep applicant records. The Section 503 invitation to
  self-identify disability, and the related disability applicant data
  collection, were rescinded effective September 21, 2026.
- Employers that use background checks from a consumer reporting agency give
  a standalone written disclosure and get written authorization before
  ordering a consumer report on a candidate; before rejecting the candidate
  based on the report, they send a pre-adverse action notice with a copy of
  the report and the summary of rights, then an adverse action notice.
- Employers hiring in states with pay transparency laws, such as California,
  Colorado, Washington, New York and Illinois, include the pay scale or a
  good-faith pay range in job postings and give it to applicants who ask.
- Businesses covered by the California Consumer Privacy Act give job
  applicants in California a notice at collection naming the personal
  information collected, its purposes and how long it is kept, and honor
  requests to know, correct and delete it.
- Federal contractors and subcontractors covered by VEVRAA list job openings
  with the state or local employment service delivery system so protected
  veterans get priority referral, and keep a record of the listing.
- Department is a shared reference entity owned by Core HR and also used by
  Finance, Payroll, IT service management, workforce and headcount planning,
  expense management and procurement: reuse it when the instance has it,
  create it when absent, and link records to it rather than copying
  department names as values.
- Location is a shared reference entity owned by Facilities and also used by
  Core HR, IT asset management, Payroll and Finance: reuse it when the
  instance has it, create it when absent, and link records to it rather than
  copying location names as values.
- Each Job links to its people through Hiring Team Member: one entry per
  person on the job with their role, such as hiring manager, recruiter,
  coordinator or sourcer.
- A Candidate is the person and each Application joins the person to one
  Job; stage, status, source and rejection live on the Application, so one
  person can apply to several jobs without a duplicate candidate.
- Candidate holds the resume; schools and past employers stay in the resume
  and in fields on Candidate, with no separate history entities.
- Job Posting is its own entity under Job: one Job can have several Job
  Postings, such as internal and external or one per location, each with its
  own text, pay range and published status.
- Each Scorecard links to its Application and, when it was given for one, to
  its Interview, so feedback can be left without a booked interview.
- Each Interview links to its interviewers through Interviewer: one entry
  per person with their response status and role, such as lead or shadow.
- Each Interview stands on its own and links to the Application; an onsite
  day is several separate interviews, with no panel entity.
- Each Scorecard rates the Scorecard Attributes one by one through Scorecard
  Rating, one rating per attribute, beside its overall recommendation and
  notes.
- Each Job Posting links directly to the Job Boards it is published on, with
  no per-board publication entity.
- Each Job Posting belongs to one Job.
- Each Application has one current Offer whose terms are edited in place,
  with no separate version entity.
- Offers start from an Offer Template that holds the letter and default
  terms; each Offer picks one Offer Template.
- Each Referral belongs to the Application it brought in, at most one per
  Application, and reaches the Candidate through it.
- Each Referral carries its bonus amount and paid status, with no separate
  bonus entity.
- Each Approval Flow lists its approvers in order, with no separate step
  entity.
- Each approver's decision is one Approval on the Job or Offer; the Job or
  Offer shows its Approvals in order and their overall result, with no
  separate request entity.
- Each Background Check carries the disclosure and authorization dates, the
  result and the pre-adverse and adverse action notice dates, with no
  separate adverse action entity.
- EEO Self-Identification is kept apart from the Application with its own
  restricted access, linked to the Candidate and to the Application it came
  with; only compliance roles can read it.
- One EEO Self-Identification holds an applicant's self-identification
  answers together, with no separate entity per form.
- Every application asks the same self-identification questions, with no
  question set entity.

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
   the core feature and the common features (Interviews and scorecards, Job
   postings, Offers), apply any feature choices already named in the
   request, and use the default modeling answers for included features. Also
   available features (Employee referrals, Approvals, Background checks, EEO
   self-identification) are included only when the request or questionnaire
   chooses them.

   If the user chooses the questionnaire, ask one bundled optional-features
   question listing every optional feature with the entities it holds, the
   common features marked as common. The core feature is always included and
   is not listed. Take the answer in one reply: "all", "none", "common", or
   the features the user wants. With one optional feature, ask in the
   singular. An included feature brings all its entities, lists and platform
   labels. Its conditional entities are created only when the named modeling
   answer is chosen. A feature that is not included brings none of them.

   Then ask the modeling questions below one per message, in list order: the
   question, the facts behind it, and its lettered answers in the same
   message, then wait for the answer before the next. Skip a modeling
   question when its feature was not included. Never ask for reply codes.

   **Modeling question 1: How are the hiring stages of a job set up?**

   Facts: About half of mid-sized organizations pick one of a few pipeline
   templates for each job, because hourly and salaried roles, for example,
   go through different stages; about three in ten use one set of stages for
   every job, and the rest set stages job by job.

   - **a.** Stages come from a pipeline template picked for each job → Adds
     Pipeline Template, which holds its Hiring Stages in order; each Job picks
     one Pipeline Template and uses its stages.
   - **b.** One set of stages for every job → No Pipeline Template; every
     Job uses the same Hiring Stages.
   - **c.** Each job defines its own stages → No Pipeline Template; Hiring
     Stages belong to one Job each.

   **a** is the common answer and applies if you don't answer.

   **Modeling question 2: Where are the criteria that interviewers rate on
   their scorecards defined?**

   Facts: About half of mid-sized organizations reuse scorecard templates so
   that similar roles are rated on the same criteria; about three in ten set
   the criteria job by job, and the rest rate every job on one set of
   criteria.

   - **a.** Criteria come from scorecard templates → Adds Scorecard
     Template, which holds its Scorecard Attributes; a Job picks Scorecard
     Templates for its interviews.
   - **b.** Each job defines its own criteria → No Scorecard Template;
     Scorecard Attributes belong to one Job each.
   - **c.** One set of criteria for every job → No Scorecard Template; every
     Job rates the same Scorecard Attributes.

   **a** is the common answer and applies if you don't answer.

   **Modeling question 3: Where are the planned interviews of each hiring
   stage defined?**

   Facts: Mid-sized organizations are close to an even split here: about
   four in ten plan the interviews job by job, often by copying an earlier
   job, because interview plans differ from role to role; the rest divide
   between reusable interview templates and one shared set of interview
   types.

   - **a.** Each job defines its own interviews → No Interview Template;
     each Job keeps its own Interview Types in its Hiring Stages.
   - **b.** Interviews come from interview templates copied into each job →
     Adds Interview Template; a Job copies templates into its stages as its
     Interview Types, and each Interview Type may come from one Interview
     Template.
   - **c.** One shared set of interview types for every job → No Interview
     Template; every Job picks its Interview Types from one shared set.

   **a** is the common answer and applies if you don't answer.

   **Modeling question 4: Where are the questions on the application form
   defined?**

   Facts: About half of mid-sized organizations keep a few reusable
   application forms and pick one for each job, so that, for example, all
   hourly roles share the same knockout questions; about three in ten add
   questions job by job, and the rest ask the same questions on every job.

   - **a.** Questions come from an application form picked for each job →
     Adds Application Form, which groups reusable Application Questions; each
     Job picks one Application Form.
   - **b.** Each job defines its own questions → No Application Form;
     Application Questions belong to one Job each.
   - **c.** One set of questions for every job → No Application Form; every
     Job asks the same Application Questions.

   **a** is the common answer and applies if you don't answer.

   **Modeling question 5: How are the approval flows for jobs and offers set
   up?**

   Ask only if Approvals is included.

   Facts: About half of mid-sized organizations use one approval flow per
   kind of approval, one for jobs and one for offers, because the same
   people sign off whatever the department; about three in ten pick the flow
   by department, location or job level, and the rest set the approvers job
   by job or offer by offer.

   - **a.** One approval flow per kind of approval → No Approval Flow
     Template; every job or offer of a kind uses the same Approval Flow.
   - **b.** Approval flows come from templates picked by rule → Adds
     Approval Flow Template, picked by department, location or job level and
     copied into an Approval Flow for each job or offer.
   - **c.** Each job or offer has its own approval flow → No Approval Flow
     Template; each Job or Offer gets its own Approval Flow.

   **a** is the common answer and applies if you don't answer.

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
