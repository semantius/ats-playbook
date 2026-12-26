---
name: ats-playbook
description: >-
  Build a free Applicant Tracking System (ATS) module on Semantius. Use for
  requests to build an ATS, applicant tracking, recruiting, candidate tracking
  or hiring pipeline system, in any wording. Typical entities: Application,
  Candidate, Job, Hiring Stage, Department, Location, Application Answer,
  Application Question, Job Posting, Job Board, Job Board Posting, Email
  Template, Candidate Message, EEO Self-Identification, Interview,
  Interviewer, Hiring Team Member, Interview Feedback, Job Template, Offer,
  Application Form, Offer Letter Template, Hiring Process, Hiring Process
  Stage. Agent-first system of record: entities, relationships, roles,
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

- Applicant tracking. Entities: Application, Candidate, Job, Hiring Stage.
  Enums: Candidate Source, Rejection Reason, Withdrawal Reason.
- Jobs. Entities: Job, Department, Location. Enums: Employment Type, Job
  Close Reason.
- Application questions. Entities: Application Answer, Application Question,
  Job Posting.
- Job postings. Entities: Job Posting, Job Board, Job Board Posting,
  Location.
- Email templates. Entities: Email Template.
- Candidate emails. Entities: Candidate Message.
- Equal opportunity self-identification. Entities: EEO Self-Identification.
  Enums: Race or Ethnicity Category.

**Common:**

- Interview scheduling. Entities: Interview, Interviewer. Enums: Interview
  Type.
- Hiring teams. Entities: Hiring Team Member. Enums: Hiring Team Role.
- Interview feedback. Entities: Interview Feedback, Interview, Interviewer.
- Job description templates. Entities: Job Template.
- Job offers. Entities: Offer. Enums: Offer Decline Reason.
- Reusable application forms. Entities: Application Form, Application
  Answer, Application Question, Job Posting.
- Offer letter templates. Entities: Offer Letter Template, Offer.
- Hiring processes by job type. Entities: Hiring Process, Hiring Process
  Stage, Hiring Stage.

**Also available:**

- Hiring requests and approvals. Entities: Job Requisition, Department,
  Location, Requisition Approval. Enums: Employment Type.
- Employee referrals. Entities: Referral, Employee.
- Candidate tags. Entities: Candidate Tag.
- Candidate self-scheduling. Entities: Interview Time Slot, Interview,
  Interviewer.
- Scorecards with set criteria. Entities: Criterion Rating, Scorecard
  Criterion, Interview, Interview Feedback, Interviewer.
- Background checks. Entities: Adverse Action Notice, Background Check.
  Enums: Background Check Package.
- Work history and education. Entities: Candidate Education, Work
  Experience.
- Offer approvals. Entities: Offer Approval, Offer.

**Automations and requirements (not part of the build):**

What has to happen besides people entering records. An integration brings
data from another system or sends it there. An automation repeats, or
follows from a change in another record. A feature with either works without
it, with records entered by hand. A requirement is a tool that Semantius
does not have, and without it the feature does nothing. Set none of them up
during the build. Step 5 writes them down for the user.

- Applicant tracking: integration, take in applications and resumes from
  the careers page and the job boards.
- Application questions: integration, show the questions on the online
  application form and bring back the answers.
- Job postings: integration, publish and take down postings on the careers
  page and job boards.
- Candidate emails: integration, send and receive through the company's
  email system.
- Equal opportunity self-identification: integration, show the voluntary
  form with the online application and bring back the answers.
- Interview scheduling: integration, keep interview times in sync with the
  interviewers' calendars and send the invitations.
- Job offers: integration, send the offer letter for electronic signature
  and pass the accepted offer on to the HR system.
- Offer letter templates: automation, when an offer is prepared, fill the
  template with its details and create the letter.
- Hiring requests and approvals: automation, when a request is approved,
  open the job from it.
- Employee referrals: integration, take in referrals from a form employees
  fill in and keep the employee list in sync with the HR system.
- Candidate self-scheduling: integration, read free times from the
  interviewers' calendars and take the candidate's choice from a booking
  page.
- Background checks: integration, order the check from the screening
  company and take status and result back.
- Work history and education: integration, a resume parsing service fills
  the entries from the resume.
- Offer approvals: automation, when one approver agrees, ask the next one,
  and release the offer after the last.

**On request:**

These features are not part of the setup or the questionnaire. Step 3 tells
the user that they exist. Show the whole list when the user wants to see it.
When the user asks for one, in the initial request or later, build it with
these entities as the starting point. Reuse the ones the module already has.

- Candidate texting. Entities: Candidate Consent, Candidate Message.
- Interview guides. Entities: Interview, Interview Guide, Interview
  Question.
- Reusable approval chains. Entities: Approval Chain, Approval Chain Step,
  Department, Job Requisition, Offer, Offer Approval, Requisition Approval.
- Scorecard templates. Entities: Criterion Rating, Interview, Interview
  Feedback, Interviewer, Scorecard Criterion, Scorecard Template.
- Talent pools. Entities: Talent Pool, Talent Pool Member.
- Interview plans. Entities: Hiring Stage, Interview, Interview Plan,
  Planned Interview.
- Reference checks. Entities: Reference Check.
- Recruiting agencies. Entities: Agency Submission, Recruiting Agency.
- Several open positions per job. Entities: Open Position.
- Skills assessments. Entities: Assessment, Assessment Result.
- Source tracking links. Entities: Job Posting, Tracking Link.
- Automated candidate scoring. Entities: Candidate Score.
- Several careers pages. Entities: Careers Page, Job Posting.
- Candidate surveys. Entities: Candidate Survey, Candidate Survey
  Response.
- Outreach sequences. Entities: Candidate Message, Outreach Sequence,
  Outreach Sequence Recipient, Outreach Sequence Step.
- Record retention rules. Entities: Legal Hold, Retention Rule.
- Referral bonuses. Entities: Employee, Referral, Referral Bonus.
- Candidate privacy requests. Entities: Privacy Request.
- Custom demographic questions. Entities: Demographic Answer, Demographic
  Question.
- Interview recordings and transcripts. Entities: Interview, Interview
  Recording.
- Interviewer pools. Entities: Interview, Interviewer, Interviewer Pool,
  Interviewer Pool Member.
- Recruiting costs. Entities: Recruiting Expense.
- Recruiting events. Entities: Event Attendee, Recruiting Event.
- Accommodation requests. Entities: Accommodation Request.
- Bias audits of automated hiring tools. Entities: Automated Hiring Tool,
  Bias Audit.

**Related domains:**

These are separate systems next to this one, not part of this module, each
with the entities it shares with this playbook. A shared entity may already
exist on the instance, also under another name: look for it first and link
to it.

- Core HR (Department, Employee, Location)
- Employee onboarding (Department, Employee, Location)
- Workforce planning (Department, Employee, Location)
- Background screening services
- Contingent workforce management
- Compensation management (Employee)

Similar products: Ashby, Greenhouse, Lever, Workable, JazzHR, BambooHR,
SmartRecruiters, Breezy HR, Teamtailor.

**Notes (modeling facts the build applies):**

- Application records whether a discrimination charge or lawsuit prevents
  its deletion (federal hiring records law).
- Candidate records the latest privacy request, its due date and the date it
  was answered (California privacy law).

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
   Candidate texting, Interview guides, Reusable approval chains, Scorecard
   templates, Talent pools and 20 more. Just ask if you want to see the full
   list." This is information, not a question.

   If the user chooses the common setup, or gives no preference, include the
   core features and the common features (Interview scheduling, Hiring
   teams, Interview feedback, Job description templates, Job offers,
   Reusable application forms, Offer letter templates, Hiring processes by
   job type), and apply any feature choices already named in the request.
   Also available features (Hiring requests and approvals, Employee
   referrals, Candidate tags, Candidate self-scheduling, Scorecards with set
   criteria, Background checks, Work history and education, Offer approvals)
   are included only when the request or questionnaire chooses them.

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

   Before that response, write `ats-automations-requirements.md` for the
   included features listed under "Automations and requirements", in the
   folder you work in, or hand it to the user as a file when there is none.
   For each one: the kind, what has to happen, which entities it writes to,
   how the work is done by hand until then, and what is to be decided (the
   tool, the connection, how often). Set nothing up and ask nothing. When no
   included feature is listed there, write no file.

   After the counts, tell the user in one sentence where the file is and
   that the module works without the integrations and automations.

   The user can have any of them set up later, in a separate session, or
   connect it with a tool such as Zapier. When you are asked to, pick the
   most direct way the other tool supports: a webhook if it can send its
   changes, otherwise a schedule for the agent, otherwise a file import.
