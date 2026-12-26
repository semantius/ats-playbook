---
name: ats-playbook
description: >-
  Build a free Applicant Tracking System (ATS) module on Semantius. Use for
  requests to build an ATS, applicant tracking, recruiting, candidate tracking
  or hiring pipeline system, in any wording. Typical entities: Application,
  Candidate, Hiring Stage, Job, Department, Location, Interview, Interviewer
  Assignment, Job Posting, Job Board, Offer, Application Answer, Application
  Question, Candidate Message, Scorecard, EEO Response, Email Template, Hiring
  Team Member, Background Check, Adverse Action Notice, Referral, Offer Letter
  Template. Agent-first system of record: entities, relationships, roles,
  permissions, rules and business logic, from a data model driven by metadata.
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

- Application tracking. Entities: Application, Candidate, Hiring Stage, Job.
  Enums: Candidate Source, Rejection Reason, Withdrawal Reason.
- Jobs. Entities: Job, Department, Location. Enums: Close Reason, Employment
  Type.
- Interviews. Entities: Interview, Application, Interviewer Assignment.
  Enums: Interview Type.
- Job postings. Entities: Job Posting, Job, Job Board, Location.
- Offers. Entities: Offer, Application. Enums: Offer Decline Reason.
- Application questions. Entities: Application Answer, Application Question,
  Application, Job Posting.
- Candidate messages. Entities: Candidate Message, Candidate.

**Common:**

- Interview feedback. Entities: Scorecard, Interview.
- EEO responses. Entities: EEO Response, Application. Enums: Disability
  Status, Race or Ethnicity, Veteran Status.
- Email templates. Entities: Email Template, Candidate Message.
- Hiring teams. Entities: Hiring Team Member. Enums: Hiring Team Role.
- Background checks. Entities: Background Check, Adverse Action Notice,
  Application.
- Employee referrals. Entities: Referral, Application, Candidate, Job.
- Offer letter templates. Entities: Offer Letter Template, Offer.

**Also available:**

- Interview scorecards. Entities: Criterion Rating, Scorecard Criterion,
  Interview, Job, Scorecard.
- Job requisitions. Entities: Job Requisition, Department, Job, Location.
  Enums: Employment Type, Requisition Reason.
- Candidate tags. Entities: Candidate Tag, Candidate.
- Hiring processes per job. Entities: Hiring Process, Hiring Stage.
- Offer approvals. Entities: Offer Approval, Offer.
- Job templates. Entities: Job Template, Department, Job. Enums: Employment
  Type.
- Reference checks. Entities: Reference Check, Application.
- Talent pools. Entities: Talent Pool, Talent Pool Member, Candidate.

**On request:**

These features are not part of the setup or the questionnaire. Step 3 tells
the user that they exist. Show the whole list when the user wants to see it.
When the user asks for one, in the initial request or later, build it with
these entities as the starting point. Reuse the ones the module already has.

- Requisition approvals. Entities: Job Requisition, Requisition Approval.
- Interview plans. Entities: Hiring Stage, Interview, Interview Plan,
  Planned Interview.
- Recruiting agencies. Entities: Agency Submission, Application,
  Candidate, Job, Recruiting Agency.
- Interview self-scheduling. Entities: Interview, Interview Slot.
- Approval workflows. Entities: Approval Chain Step, Approval Workflow,
  Job Requisition, Offer, Offer Approval, Requisition Approval.
- Work history and education. Entities: Candidate, Education, Work
  Experience.
- Candidate assessments. Entities: Application, Assessment, Assessment
  Result.
- Interview guides. Entities: Interview, Interview Guide, Interview
  Question.
- Referral bonuses. Entities: Employee, Referral, Referral Bonus.
- Job boards. Entities: Job Advertisement, Job Board, Job Posting.
- Openings. Entities: Opening.
- Custom feedback forms. Entities: Feedback Answer, Feedback Form,
  Feedback Question, Interview, Scorecard.
- Scorecard templates. Entities: Scorecard Criterion, Scorecard Template,
  Scorecard Template Criterion.
- Outreach campaigns. Entities: Campaign Recipient, Campaign Step,
  Candidate, Outreach Campaign.
- Recruiting events. Entities: Candidate, Event Attendee, Recruiting
  Event.
- Candidate availability. Entities: Candidate Availability, Interview.
- Interview loops. Entities: Interview, Interview Loop.
- Interview question library. Entities: Interview Question, Interview
  Question Assignment, Planned Interview.
- Interviewer pools. Entities: Interviewer Pool, Interviewer Pool Member.
- Question sets. Entities: Application Question, Question Set.
- Recruiting expenses. Entities: Recruiting Expense.
- Tracking links. Entities: Job Posting, Tracking Link.
- Privacy requests. Entities: Candidate, Privacy Request.
- Interview transcripts. Entities: Interview, Interview Transcript.
- Pay ranges by location. Entities: Location, Pay Range.
- Agency job assignments. Entities: Agency Assignment, Job, Recruiting
  Agency.
- AI candidate screening. Entities: AI Screening Result, Application.
- Candidate consents. Entities: Candidate, Candidate Consent.
- Candidate forms. Entities: Candidate Form, Candidate Form Response.
- Candidate skills. Entities: Candidate, Candidate Skill, Job, Job Skill,
  Skill.
- Candidate surveys. Entities: Application, Candidate Survey, Candidate
  Survey Response.
- Careers pages. Entities: Careers Page, Job Posting.
- Accommodation requests. Entities: Accommodation Request.

**Related domains:**

These are separate systems next to this one, not part of this module, each
with the entities it shares with this playbook. A shared entity may already
exist on the instance, also under another name: look for it first and link
to it.

- Employee onboarding (Employee, Location)
- Core HR (Department, Employee, Location, Skill)
- Background screening services
- Workforce planning (Department)
- Compensation management (Department, Employee)
- Payroll (Department, Employee, Location)

Similar products: Ashby, Greenhouse, JazzHR, Lever, Workable, BambooHR,
SmartRecruiters, Teamtailor.

**Notes (modeling facts the build applies):**

- Each Job Posting is published on one job board or the careers page, with
  its own publish and end dates; a job advertised in several places has one
  posting for each.
- Each Application Question is set for the job and asked on every posting of
  that job.
- Each Candidate Tag is one keyword on one candidate; a candidate can have
  several.
- Job Posting states the benefits beside the pay range (state pay
  transparency laws).
- Application records whether a discrimination charge is open (federal
  recordkeeping rules).
- EEO Response records whether it was given before or after the offer
  (veterans' hiring rules for federal contractors).
- Background Check records when the written disclosure was given (Fair
  Credit Reporting Act).

**Implementation notes (not part of the build):**

What systems of this kind can do with these entities beyond keeping their
records, such as exchanging data with another system, the most used first.
The module works without it, with records entered by hand. A note belongs to
all the entities it names: when one of them is not built, because the user
left out its feature or the entity, the note is dropped too. Set none of it
up during the build, and do not ask about it. Step 5 writes it down for the
user.

- Publishing to job boards (Job Posting): Send job postings to job boards
  such as Indeed and LinkedIn and take them down when the job closes.
- Careers page (Application, Candidate, Job Posting): Show open jobs on
  the organization's website and take in applications from there.
- Calendar sync (Interview): Read interviewers' free times from Google or
  Outlook calendars and put interviews in them.
- Resume parsing (Candidate, Education, Work Experience): Read an uploaded
  resume and fill in the candidate's data from it.
- Email sync (Candidate Message): Send candidate emails through the
  recruiter's mailbox and bring the replies back.
- Electronic signature of offers (Offer): Send the offer letter for
  electronic signature and bring back the signed copy.
- Video meeting links (Interview): Create a video meeting for an interview
  in Zoom, Teams or Google Meet.
- New hire transfer to HR system (Candidate, Offer): Send the hired
  candidate's data to the HR system.
- Background check ordering (Background Check): Order a check from a
  screening company and take back status and result.
- Candidate self-scheduling of interviews (Interview): Send the candidate
  a booking link with free times and enter the interview they pick.
- Collect candidates from LinkedIn (Candidate): Bring a person's public
  profile, such as from LinkedIn, into the system with a browser extension.
- Text messages to candidates (Candidate Message): Send and receive text
  messages with candidates through a phone service.
- Interview recording and notes (Interview): Record an interview, write it
  down as text and summarize it.
- AI candidate matching (Application): Compare applications with the job's
  requirements by artificial intelligence and suggest which fit.
- Connection to LinkedIn Recruiter (Candidate): Exchange candidates and
  their status with LinkedIn Recruiter.
- Assessment provider exchange (Assessment Result): Send a test from a
  testing provider and bring back the score.
- Scheduled deletion of candidate data (Application, Candidate): Delete or
  anonymize candidates on a schedule when the retention time is over.
- Detection of fake applications (Application): Check incoming
  applications for false identities and mass applications and mark the
  suspicious ones.
- AI screening interviews (Application, Interview): Have an AI hold a
  first interview with the candidate and take back its summary.
- Collecting references through a service (Reference Check): Send
  references a questionnaire through a reference service and take back the
  answers.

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
   Requisition approvals, Interview plans, Recruiting agencies, Interview
   self-scheduling, Approval workflows and 28 more. Just ask if you want to
   see the full list." This is information, not a question.

   If the user chooses the common setup, or gives no preference, include the
   core features and the common features (Interview feedback, EEO responses,
   Email templates, Hiring teams, Background checks, Employee referrals,
   Offer letter templates), and apply any feature choices already named in
   the request. Also available features (Interview scorecards, Job
   requisitions, Candidate tags, Hiring processes per job, Offer approvals,
   Job templates, Reference checks, Talent pools) are included only when the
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
