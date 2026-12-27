---
name: ats-playbook
description: >-
  Build a free Applicant Tracking System (ATS) module on Semantius. Use for
  requests to build an ATS, applicant tracking, recruiting, candidate tracking
  or hiring pipeline system, in any wording. Typical entities: Applications,
  Candidates, Hiring Stages, Jobs, Interviewers, Interviews, Job Postings, Job
  Boards, Locations, Offers, Departments, Scorecards, Candidate Messages,
  Application Answers, Application Questions, Message Templates, EEO
  Responses, Background Checks, Hiring Team Members, Referrals, Employees, Job
  Requisitions, Offer Letter Templates. Agent-first system of record:
  entities, relationships, roles, permissions, rules and business logic, from
  a data model driven by metadata.
---

# ATS Playbook

Build an Applicant Tracking System (ATS) module on the
[Semantius](https://www.semantius.com) operational data platform.
Whether it already exists on the user's instance is unknown until the
module-exists check below. If it exists, extend it. If it does not
exist, build it new.

Features. The core features are always included. Common features are
included in the common setup. Also available features are included only when
the user chooses them in the questionnaire. Every entity and enum belongs to
every feature that needs it and is built once, when at least one of its
features is included, adjusted only by naming rules and by deduplication
against the user's instance.

**Core:**

- Applicant tracking. Entities: Applications, Candidates, Hiring Stages,
  Jobs. Enums: Candidate Source, Rejection Reason, Withdrawal Reason.
- Interviews. Entities: Interviewers, Interviews. Enums: Interview Type.
- Job postings. Entities: Job Postings, Job Boards, Locations.
- Offers. Entities: Offers. Enums: Offer Decline Reason.
- Jobs. Entities: Jobs, Departments, Locations. Enums: Employment Type, Job
  Close Reason.
- Scorecards. Entities: Scorecards, Interviewers, Interviews.
- Candidate messages. Entities: Candidate Messages.
- Application questions. Entities: Application Answers, Application
  Questions, Job Postings.

**Common:**

- Message templates. Entities: Message Templates.
- EEO responses. Entities: EEO Responses. Enums: Disability Status, Gender,
  Race or Ethnicity, Veteran Status.
- Background checks. Entities: Background Checks. Enums: Background Check
  Type.
- Hiring teams. Entities: Hiring Team Members. Enums: Hiring Team Role.
- Employee referrals. Entities: Referrals, Employees.
- Job requisitions. Entities: Job Requisitions, Departments, Locations.
  Enums: Employment Type, Requisition Reason.
- Offer letter templates. Entities: Offer Letter Templates, Offers.

**Also available:**

- Hiring pipelines. Entities: Hiring Pipelines, Pipeline Stages, Hiring
  Stages.
- Scorecard criteria. Entities: Scorecard Criteria, Scorecard Ratings,
  Scorecards.
- Offer approvals. Entities: Offer Approvals, Offers.
- Candidate tags. Entities: Candidate Tags, Tags.
- Reference checks. Entities: Reference Checks.
- Talent pools. Entities: Talent Pool Members, Talent Pools.
- Job templates. Entities: Job Templates, Departments. Enums: Employment
  Type.
- Recruiting agencies. Entities: Agency Submissions, Recruiting Agencies.

**On request:**

These features are not part of the setup or the questionnaire. Step 3 tells
the user that they exist. Show the whole list when the user wants to see it.
When the user asks for one, in the initial request or later, build it with
these entities as the starting point. Reuse the ones the module already has.

- Interview plans. Entities: Interview Plan Steps, Interview Plans,
  Interviews.
- Interview self-scheduling. Entities: Interview Slots, Interviewers,
  Interviews.
- Interview guides. Entities: Interview Guides, Interview Questions,
  Interviews.
- Work history and education. Entities: Education Entries, Work
  Experiences.
- Assessments. Entities: Assessment Results, Assessments.
- Referral bonuses. Entities: Employees, Referral Bonuses, Referrals.
- Scorecard templates. Entities: Scorecard Criteria, Scorecard Ratings,
  Scorecard Template Criteria, Scorecard Templates, Scorecards.
- Requisition approvals. Entities: Job Requisitions, Requisition
  Approvals.
- Application question sets. Entities: Application Answers, Application
  Question Sets, Application Questions, Question Set Questions.
- Approval chains. Entities: Approval Chain Steps, Approval Chains, Job
  Requisitions, Offer Approvals, Offers, Requisition Approvals.
- Job openings. Entities: Job Openings.
- Multi-part interviews. Entities: Interview Schedules, Interviews.
- Candidate consents. Entities: Candidate Consents.
- Outreach campaigns. Entities: Outreach Campaign Recipients, Outreach
  Campaign Steps, Outreach Campaigns.
- Recruiting costs. Entities: Recruiting Costs.
- Recruiting events. Entities: Event Attendees, Recruiting Events.
- Tracking links. Entities: Job Postings, Tracking Links.
- Application reviews. Entities: Application Reviews.
- Candidate availability. Entities: Candidate Availability, Interviews.
- Candidate questionnaires. Entities: Form Answers, Form Questions,
  Questionnaire Responses, Questionnaires.
- Job board listings. Entities: Job Board Listings, Job Boards, Job
  Postings.
- Accommodation requests. Entities: Accommodation Requests.
- Careers pages. Entities: Careers Pages, Job Postings.
- Interviewer pools. Entities: Interviewer Pool Members, Interviewer
  Pools, Interviewers, Interviews.
- Privacy requests. Entities: Privacy Requests.
- Candidate skills. Entities: Candidate Skills, Skills.
- Candidate surveys. Entities: Candidate Surveys, Survey Responses.
- Adverse action notices. Entities: Adverse Action Notices, Background
  Checks.
- Survey questions. Entities: Candidate Surveys, Survey Answers, Survey
  Questions, Survey Responses.

**Related domains:**

These are separate systems next to this one, not part of this module, each
with the entities it shares with this playbook. A shared entity may already
exist on the instance, also under another name: look for it first and link
to it.

- Employee onboarding (Departments, Employees, Locations)
- Employee records (Departments, Employees, Locations, Skills)
- Payroll (Departments, Employees, Locations)
- Headcount planning (Departments, Employees, Locations)
- Background screening
- Compensation planning

Similar products: Ashby, Greenhouse, JazzHR, Lever, Workable, BambooHR,
Breezy HR, SmartRecruiters.

**Notes (modeling facts the build applies):**

- Application records whether it must be kept because of an open
  discrimination charge (equal employment law).
- Application records the accommodation requested and what was provided,
  without medical details (disability law).
- Candidate records when the privacy notice was given, and the date and
  outcome of a request to see, correct or delete data (privacy law).
- Application records when the candidate was told about an automated hiring
  tool (automated hiring law).
- Job Posting records the benefits offered (pay transparency law).
- Background Check records the individual assessment and the candidate's
  deadline to respond (fair chance hiring law).

**Implementation notes (not part of the build):**

What systems of this kind can do with these entities beyond keeping their
records, such as exchanging data with another system, the most used first.
The module works without it, with records entered by hand. A note belongs to
all the entities it names: when one of them is not built, because the user
left out its feature or the entity, the note is dropped too. Set none of it
up during the build, and do not ask about it. Step 5 writes it down for the
user.

- Careers page publishing (Applications, Job Postings): Show open postings
  on the organization's own careers page and take applications there.
- Job board posting (Job Postings): Send job postings to outside job
  boards such as Indeed and LinkedIn.
- Calendar sync (Interviewers, Interviews): Read interviewers' free times
  and put interviews into Google or Microsoft calendars.
- Email sync (Candidate Messages, Candidates): Send messages through the
  recruiter's mailbox and bring the replies back to the candidate.
- Resume parsing (Candidates, Work Experiences): Read an uploaded resume
  and fill in the candidate's contact details and work history.
- Electronic signature of offers (Offers): Send the offer letter for
  electronic signature and take back the signed letter.
- Video meeting links (Interviews): Create a Zoom, Teams or Google Meet
  link for an interview.
- New hire transfer to the HR system (Applications, Candidates, Offers):
  Send the hired candidate's data to the HR or payroll system.
- Background check ordering (Background Checks): Order a check from a
  screening company and take back status and result.
- AI matching of candidates to jobs (Applications, Jobs): Compare resumes
  with the job's requirements and suggest which applications to read first.
- Text messages to candidates (Candidate Messages, Candidates): Send and
  receive text messages with candidates.
- Adding candidates from web profiles (Candidates): Add a person from a
  professional network page with a browser extension.
- Assessment ordering (Assessment Results): Send a test through an outside
  test provider and take back the score.
- Interview recording and notes (Interviews, Scorecards): Record a video
  interview, write it down and draft a summary for the interviewer.
- Detection of fake or mass applications (Applications, Candidates): Check
  applications for signs of fake or automated candidates and mark the
  suspicious ones.
- Scheduled deletion of candidate data (Applications, Candidates): Delete
  or anonymize candidates on a schedule after the retention period.
- Candidate search in outside databases (Candidates): Search outside
  databases of people and add matches as candidates.
- AI screening interviews (Applications, Interviews): Let an AI voice or
  chat agent hold a first screening interview and return a summary.
- Reference check ordering (Reference Checks): Ask a reference check
  service to contact the references and take back its report.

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

3. **Questionnaire or common setup.** The features above decide the
   scope: every entity is in at least one of them. Fields, lifecycle
   states, who takes each step and the instance comparison are
   left to the companion skill. Start with the features. The
   companion skill shows the full entity list after this step,
   before anything is created. If the user asks for details
   earlier, show them.

   First read the initial request against the features above. A feature the
   request already asks for or rules out is taken as answered and is not
   asked again.

   Then ask upfront: "We recommend a short questionnaire first, so the setup
   fits your company. Or we can implement the common setup now." In the same
   message, tell the user what else is possible: "On request we can also add
   Interview plans, Interview self-scheduling, Interview guides, Work
   history and education, Assessments and 24 more. Just ask if you want to
   see the full list." This is information, not a question.

   If the user chooses the common setup, or gives no preference, include the
   core features and the common features (Message templates, EEO responses,
   Background checks, Hiring teams, Employee referrals, Job requisitions,
   Offer letter templates), and apply any feature choices already named in
   the request. Also available features (Hiring pipelines, Scorecard
   criteria, Offer approvals, Candidate tags, Reference checks, Talent
   pools, Job templates, Recruiting agencies) are included only when the
   request or questionnaire chooses them.

   If the user chooses the questionnaire, ask which features to include, in
   two messages. The core features are always included and are not listed.
   List the common features with the entities each holds, say "We recommend
   including all of these" and ask whether the user wants them all. The
   reply is "all", "none" or the features the user wants. After the answer,
   list the also available features the same way, without a recommendation,
   and ask "Do you want any of these too?" The reply is "none", "all" or the
   features the user wants. With one feature in a list, ask in the singular.
   An included feature brings all its entities and enums. A feature that is
   not included brings none of them. An entity that an included feature also
   has is still built.

   After the questionnaire or the common setup, do not ask a second scope
   question.

4. **Build** per the companion skill, as module
   "Applicant Tracking System" with slug `ats`, exactly
   that name and slug, so the next run's check finds it. The
   entity list of the included features is the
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

   Before that response, write `ats-automations-requirements.md` with the
   implementation notes whose entities are all in the module now, in the
   folder you work in, or hand it to the user as a file when there is none.
   Leave out every note with an entity that was not built. For each one:
   what has to happen, the entities it works with, how the work is done by
   hand until then, and what is to be decided (the tool, the connection, how
   often). Set nothing up and ask nothing. When no note is left, write no
   file.

   After the counts, tell the user in one sentence where the file is and
   that the module works without it.

   The user can have any of them set up later, in a separate session, or
   connect it with a tool such as Zapier. When you are asked to, pick the
   most direct way the other tool supports: a webhook if it can send its
   changes, otherwise a schedule for the agent, otherwise a file import.
