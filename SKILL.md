---
name: ats-playbook
description: >-
  Build a free Applicant Tracking System (ATS) module on Semantius. Use for
  requests to build an ATS, applicant tracking, recruiting, candidate tracking
  or hiring pipeline system, in any wording. Typical entities: Application
  Stage Change, Candidate, Department, Hiring Pipeline, Hiring Stage, Hiring
  Team Member, Job, Job Application, Location, Interview, Interviewer
  Assignment, Application Answer, Application Form, Application Question, Job
  Board, Job Posting, Job Offer, Offer Letter Template, Candidate Message,
  Message Template. Agent-first system of record: entities, relationships,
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

- Applicant tracking. Entities: Application Stage Change, Candidate,
  Department, Hiring Pipeline, Hiring Stage, Hiring Team Member, Job, Job
  Application, Location. Conditional entities: Job Opening (only when modeling
  question 1 answer b is chosen). Lists: Candidate Source, Employment Type,
  Job Close Reason, Rejection Reason. Platform labels: Candidate Tag.

**Common:**

- Interview scheduling. Entities: Interview, Interviewer Assignment.
  Conditional entities: Interview Loop (only when modeling question 3 answer b
  is chosen). Lists: Interview Type.
- Job posting and application forms. Entities: Application Answer,
  Application Form, Application Question, Job Board, Job Posting. Conditional
  entities: Board Placement (only when modeling question 2 answer b is
  chosen).
- Job offers. Entities: Job Offer, Offer Letter Template. Lists: Offer
  Decline Reason.
- Candidate messaging. Entities: Candidate Message, Message Template.

**Also available:**

- Interview scorecards. Entities: Scorecard, Scorecard Criterion, Scorecard
  Rating, Scorecard Template.
- Background checks. Entities: Background Check.
- Equal opportunity records. Entities: Self-Identification Response.

**On request:**

These features are not part of the setup or the questionnaire. Do not offer
them or ask about them. When the user asks for one, in the initial request
or later, build it with these entities as the starting point.

- Hiring approvals. Entities: Hiring Approval.
- Employee Referrals. Entities: Employee Referral.
- Job requisitions. Entities: Job Requisition.
- Talent pools. Entities: Talent Pool.
- Reference checks. Entities: Reference Check.
- Recruiting Agencies. Entities: Agency Recruiter, Recruiting Agency.
- Candidate assessments. Entities: Assessment Result, Candidate
  Assessment.
- Candidate Privacy. Entities: Candidate Consent, Privacy Request.
- Outreach campaigns. Entities: Campaign Enrollment, Outreach Campaign.
- Candidate Surveys. Entities: Candidate Survey, Candidate Survey
  Response.
- Recruiting Events. Entities: Event Attendee, Recruiting Event.

Similar products: Ashby, Greenhouse, Lever, Workable, JazzHR,
SmartRecruiters, Teamtailor, Breezy HR.

**Notes (modeling facts the build applies):**

- The Background Check holds the date the candidate gave written permission.
- Department is shared with other domains and owned by Core HR: reuse it
  when it exists, otherwise create it, and link to it.
- Location is shared with other domains and owned by Facilities Management:
  reuse it when it exists, otherwise create it, and link to it.
- United States, employers with 15 or more employees: keep applications and
  other hiring records for at least one year from the making of the record
  or the personnel action, and once a discrimination charge is filed, until
  it is closed. The build must not delete these records on its own before
  then.
- California, employers with five or more employees: keep applications,
  personnel records, selection criteria and automated decision data for four
  years. The build must not delete these records on its own before then.
- United States, federal contractors and subcontractors with a contract of
  $200,000 or more: invite applicants to voluntarily identify protected
  veteran status before and after the offer, and keep the answers
  confidential and apart from the hiring decision. Since September 21, 2026
  applicants are no longer asked about disability under Section 503. The
  build must keep the answers out of view of the people who decide on the
  application.
- United States, employers that use outside background check companies:
  before a report, give a written disclosure and get written permission;
  before rejecting someone because of it, send a notice with a copy of the
  report and the summary of rights; after it, send a final notice. The build
  must record the permission and the notices on the Background Check.
- United States, employers hiring in states with pay transparency laws, such
  as California, Colorado, New York and Washington: state the pay range in
  the job posting where state law requires it, in some states also the
  benefits, and keep records of the pay ranges where the state asks for
  them. The build must hold the pay range on the Job Posting.
- California, businesses covered by the California Consumer Privacy Act with
  California applicants: give applicants a privacy notice at collection and
  answer their requests to see, correct or delete their personal
  information, keeping a record of the requests. The build must allow a
  Candidate's data to be shown, corrected and deleted when the applicant
  asks.
- United States, employers covered by Title VII with 15 or more employees,
  with simplified records for employers with 100 or fewer employees: keep
  records that show the effect of selection steps by sex, race and ethnic
  group. In December 2026 the EEOC approved a final rule that rescinds the
  selection standards of the Uniform Guidelines on Employee Selection
  Procedures, including the four-fifths rule; the duty to keep these records
  stays for now. The build must link each Self-Identification Response to
  its Job Application so the impact can be reported.
- New York City, employers that use an automated employment decision tool:
  notify candidates before the tool scores them, and have the tool audited
  for bias every year. The build must hold the date of the notice on the Job
  Application when such a tool is used.
- A Candidate is kept once and has a separate Job Application for each Job,
  which carries the stage, status, source and dates.
- Hiring Stages are set up in Hiring Pipelines, and each Job picks one. One
  pipeline can serve every job, and a job with its own steps gets its own
  pipeline.
- Every move of a Job Application between Hiring Stages is kept as an
  Application Stage Change with the stage, the date entered, the date left
  and who moved it. The Job Application also shows its current stage.
- The Candidate holds the resume and the current employer; past jobs and
  schools are read in the resume.
- Application Questions are grouped in Application Forms, and each Job
  Posting uses one. A form can serve every posting or only one.
- Each Job Posting holds its own description.
- Interview Type is one shared list used by all jobs.
- Each Interview holds its own instructions and length, entered when it is
  scheduled.
- Each interviewer in an Interview is kept as an Interviewer Assignment with
  the role and the reply to the invitation. A Scorecard given for an
  Interview names the Interviewer Assignment of its author.
- Each Scorecard belongs to a Job Application and can name the Interview it
  is about, so feedback can be given without a scheduled interview.
- Scorecard Criteria are set up in Scorecard Templates, and each Scorecard
  follows one. A template can serve all jobs or only one.
- A Job Application has one Job Offer, which is updated when the terms
  change and holds the current terms.
- Offer letters are filled in from an Offer Letter Template, and each Job
  Offer names the one it uses.
- The Background Check holds one overall status and result; the single
  screenings stay in the provider's report.
- The Background Check holds the dates of the first and the final notice.
- Each Self-Identification Response stands on its own, linked to its Job
  Application, with its own access and retention, and is not deleted with
  the application.
- One Self-Identification Response holds all the voluntary answers of an
  application.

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
   the core feature and the common features (Interview scheduling, Job
   posting and application forms, Job offers, Candidate messaging), apply
   any feature choices already named in the request, and use the default
   modeling answers for included features. Also available features
   (Interview scorecards, Background checks, Equal opportunity records) are
   included only when the request or questionnaire chooses them.

   If the user chooses the questionnaire, ask one bundled optional-features
   question listing every optional feature with the entities it holds, the
   common features marked as common. The core feature is always included and
   is not listed. Take the answer in one reply: "all", "none", "common", or
   the features the user wants. With one optional feature, ask in the
   singular. An included feature brings all its entities, lists and platform
   labels. Its conditional entities are created only when the named modeling
   answer is chosen. A feature that is not included brings none of them.

   Then ask the modeling questions below one per message, in list order: the
   question, the line under it when there is one, and the texts of its
   lettered answers in the same message, never their Builds lines, then wait
   for the answer before the next. Skip a modeling question when its feature
   was not included. Never ask for reply codes.

   **Modeling question 1: When you hire several people for one job, do you
   track each position separately?**

   Choose yes if each position has its own start date or is approved and
   filled on its own.

   - **a.** No, just how many people we need

     Builds: Job holds the number of people to hire, and filled positions
     are counted from hired applications. No entity is added.

   - **b.** Yes, each position on its own

     Builds: Adds Job Opening under Job, with its own status and target
     start date. A Job has many Job Openings, and each is filled by one
     hire.

   **a** is the common answer and applies if you don't answer.

   **Modeling question 2: Do you track the dates and cost of each job board
   ad?**

   Choose yes if you pay for ads and want to compare what each board costs.

   - **a.** No, just which boards a job is on

     Builds: Job Posting links directly to its Job Boards. No linking entity
     is added.

   - **b.** Yes, dates and cost for each ad

     Builds: Adds Board Placement between Job Posting and Job Board, with
     start date, end date, status and cost.

   **a** is the common answer and applies if you don't answer.

   **Modeling question 3: When a candidate has several interviews on one
   visit, do you plan them together as one set?**

   - **a.** No, each interview on its own

     Builds: Each Interview belongs directly to one Job Application. No
     grouping entity is added.

   - **b.** Yes, as one set

     Builds: Adds Interview Loop with its own status. An Interview Loop
     belongs to one Job Application and holds several Interviews.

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
