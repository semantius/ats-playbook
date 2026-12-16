# ATS Playbook

Build my Applicant Tracking System (ATS) module on the
[Semantius](https://www.semantius.com) operational data platform.

Free to build and run: Semantius has a free tier, or self-host it
and keep your data.

> "Give my agent a system to hire faster with a connected pipeline from sourcing through offer acceptance. Build my Applicant Tracking System (ATS) module with Semantius."

## Install

```
npx skills add semantius/ats-playbook
```

The playbook composes with the use-semantius skill, which it checks for
before building anything.

## Typical entities

Candidate, Application, Job Requisition, Offer, Background Check, Interview, Job Posting, Talent Pool, Offer Version, Pre-Employee.

These are proposals, not schema: names, states and cardinalities are
refined with the user and deduplicated against their instance, so expect
them to differ.

## License

MIT
