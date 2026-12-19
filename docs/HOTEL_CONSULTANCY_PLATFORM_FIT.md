# Hotel Consultancy Approach: Fit With the Platform Today

## Purpose

This document translates the proposed consultancy approach into an offer that fits the platform as currently developed. It is separate from:

- [`HOTEL_MANAGEMENT_CONSULTANCY_STRATEGY.md`](./HOTEL_MANAGEMENT_CONSULTANCY_STRATEGY.md), which focuses on positioning, business-model comparison, and pricing mechanics; and
- [`HOSPITALITY_BUSINESS_MODEL_BLUEPRINT.md`](./HOSPITALITY_BUSINESS_MODEL_BLUEPRINT.md), which examines the company’s longer-term operating-model choices and path toward a network.

This document is deliberately implementation-aware. It distinguishes what the code shows today from what still needs validation, completion, or future work. Code presence does not prove production readiness, contractual suitability, or that every feature works reliably for a paying customer.

## Executive view

The platform already has more substance than a single-purpose app: it combines a guest-facing hotel experience with a separate staff/manager environment, operational task workflows, a financial-records product, menu ordering and payment flows, and hotel booking and event workflows. That gives the business a plausible base for a **technology-enabled hotel operations consultancy**.

The most credible initial offer is not “we run the hotel through software.” It is:

> **We help hotels organize selected guest, team, and financial workflows using digital solutions, with paid setup, training, and optional ongoing operational reviews.**

The consultancy provides the method, setup, interpretation, and agreed follow-through. The platform provides the shared digital workspace and workflow tools. Hotel owners and their teams retain the decisions and duties that are not explicitly delegated in contract.

The current code does **not** support claiming that all hotel operations are automated, that every report is live, or that the platform replaces a property-management system (PMS), accounting professional, tax adviser, HR function, or hotel operator.

## 1. What the current product presents

### Two audiences in one role-aware application

At the root route, the app selects its home experience according to the signed-in person’s role:

- A guest sees the hospitality experience branded around ZenaHotel/SPECIAL, with hotel discovery and guest-facing actions such as booking, menu, concierge, rewards, travel, and events.
- A worker or manager sees the service-management experience, with links into tasks and reports and access to operational/accounting areas through the application navigation.

This is a useful foundation for a two-sided hospitality product, but the current guest home is not a business-to-business consultancy landing page. A hotel owner considering an engagement needs a clear path that explains the consultancy, its service scope, implementation process, and how to request a discovery conversation. Do not expect the guest-facing home page alone to sell the B2B offer.

### How the platform can support the consultancy story

| Platform area | What the current code indicates | Consultancy relevance | Limit to respect |
|---|---|---|---|
| Guest-facing hotel home | Personalized guest experience with hotel offers and links to guest services | Demonstrates the guest-service side of a hotel’s digital experience | It is not itself evidence of operational improvement or owner ROI |
| Tasks and team workflows | Supabase-backed tasks, complaints, responses, proposals, checklists, evidence, messages, and todo workflows | A practical base for coordination, accountability, documentation, and follow-up | Do not describe this as fully automated scheduling or workforce management without validating those specific capabilities |
| Books | Organization-scoped contacts, invoices, expenses, accounts, journals, tax settings, multi-currency views, and related records | Can support financial record organization and management visibility | It is software for records/workflows, not outsourced accounting, statutory sign-off, tax advice, or guaranteed compliance |
| Menu, ordering, and payments | Hotel menu items are loaded from an API; order data and payment attempts are persisted; Flutterwave payment flows exist | Supports a defined guest commerce workflow and its operational/financial records | It is not automatically a full restaurant POS, inventory-control, kitchen-display, or settlement system |
| Hotel booking | Room and reservation data are stored; manager room setup, availability checks, booking recovery, and backend booking routes exist | Shows progress toward a direct booking workflow | This does not establish a full PMS, channel manager, all reservation edge cases, or integration with external booking channels |
| Events | Events, bookings, tickets, proposals, and related records have persisted flows | May support selected hotel event experiences | Validate payment, capacity, check-in, refunds, reporting, and role controls before selling it as a complete event-management service |
| Reports page | The top-level Reports page contains fixed sample report and staff/vendor metrics | Useful as a UI concept for future owner reporting | Do not present its sample metrics as live hotel results or client analytics |
| Accounts page | Vendor, quote, and invoice examples are stored in local page state | Shows intended supplier/accounts workflows | Do not sell it as connected vendor management or live accounting; it is not backed by persistent data in the page code reviewed |

The main code references are listed in Section 8. The separate platform feasibility study remains useful for broader architecture and security findings, but its hotel-booking maturity notes are older than the booking code now present. Reconcile that study against the current repository before using it as a definitive status report.

## 2. The offer that fits now

### Recommended initial identity

The working positioning is:

> **Hotel management consultancy providing digital solutions to improve performance.**

This can work if the business provides actual consulting and implementation—not only logins to software. If the service does not include authority to manage hotel operations, **“hotel operations consultancy”** may avoid the implication that the company takes over day-to-day hotel management.

A practical supporting description would be:

> We help hotel teams organize selected guest-service, task-coordination, and financial-record workflows through digital tools, with setup, training, and defined ongoing support.

That copy stays close to current capabilities and avoids promising a universal hotel operating system. It can become more specific as the company validates which workflow owners will pay to improve.

### First service package: operational workflow setup

A first packaged engagement can combine consultancy work with existing product areas:

1. **Discovery:** meet the owner/manager and team to select one real operational process to improve.
2. **Current-state map:** document the people, handoffs, records, tools, delays, and existing workarounds.
3. **Configuration:** set up the relevant task, complaint, evidence, reporting, or Books workflow that is available and tested for the customer.
4. **Data and role setup:** agree who can see, enter, approve, and act on each record.
5. **Training and launch:** train the named users and provide a simple operating guide.
6. **Review:** check adoption, unresolved issues, data completeness, and one or two agreed measures at a defined interval.
7. **Owner update:** share a factual summary of what was configured, used, completed, and still needs a decision.

The consultancy fee is for the defined work, expertise, and follow-through. The platform fee is for access to the agreed digital capabilities and product support. Keep those line items and obligations distinct even if they are sold in one package.

### Suitable initial service areas

Subject to customer discovery and verification that each workflow is stable for commercial use, the strongest fit appears to be:

- task coordination, assignments, priorities, due dates, proposals, checklists, and evidence;
- complaint and service-issue intake and follow-up;
- organizing invoices, expenses, contacts, accounts, journals, and related financial records in Books;
- menu publication, guest ordering, and payment workflow;
- direct booking setup for properties whose booking needs match the current implementation;
- training and periodic review of adoption, work completion, and record quality.

Do not bundle every module into every engagement. Start with one important operational outcome and add modules only when they support that outcome.

## 3. What the consultancy should not claim yet

The following claims need stronger product evidence, integration, people, or professional qualifications than the code alone establishes:

- “We run your entire hotel” or “the platform handles all hotel management.”
- “Real-time hotel performance analytics” based on the current top-level Reports sample data.
- Automated workforce scheduling, payroll, staffing decisions, or full HR management.
- Full PMS replacement, channel distribution, or complete reservation operations.
- Complete POS, inventory, kitchen, procurement, or supplier-payment workflows.
- Statutory accounting, audit assurance, tax preparation/advice, or compliance guarantees.
- Guaranteed revenue, profit, occupancy, guest satisfaction, or cost reductions.
- 24/7 human availability unless an actual staffed service and response commitment exist.

For each capability, maintain a commercial readiness register:

| Status | Meaning | How to sell it |
|---|---|---|
| Ready | Tested end to end, supportable, and appropriate for the intended customer workflow | May be included in a defined offer |
| Pilot | Partially verified or dependent on close assistance | Offer only with written scope, limitations, and customer consent |
| Not ready | Mock data, incomplete persistence, missing integration, or unvalidated workflow | Do not include as a current deliverable; list as future roadmap only |

Recheck this register before proposals and renewals. A page or navigation item is not proof that the capability is ready for commercial use.

## 4. Service boundaries and customer expectations

The consultancy angle may help the customer understand that the company provides a service relationship, not only a software login. It does not automatically make customers ask for less support or make the business passive. A consultancy brand can raise expectations for expertise, responsiveness, and outcomes.

Protect delivery capacity by separating four kinds of work:

### Product support included with subscription

Examples: access issues, defect reporting, documented how-to questions, and escalation of product incidents. Publish operating hours, channels, response targets, and exclusions.

### Onboarding and implementation

Examples: configuration, data import, role setup, training, and agreed integrations. Price as a fixed scope or explicitly estimated project; state what happens when source data or customer dependencies are incomplete.

### Consultancy services

Examples: workflow assessment, process redesign, management-report setup, or a scheduled performance review. Define deliverables, hours or limits, required data, meeting cadence, and responsibility for decisions.

### Managed services / delegated operations

Examples: work the team performs repeatedly on behalf of the property. These require a clear service level, named decision authority, escalation, staffing plan, and contractual allocation of liability. They are a later-stage option, not an automatic part of product support.

A useful package structure is **core platform + defined onboarding + optional advisory/operational services**. Charge for professional attention when it is part of the agreed work; don’t hide unlimited consultancy inside a software subscription or leave customers uncertain about what they receive.

## 5. How to deliver owner reporting with the current platform

The idea of monitoring activity and sharing progress reports is viable only when the data is trustworthy and the report clearly distinguishes fact from interpretation.

### What can be reported from verified workflows

For workflows with real persisted data, an initial service report might show:

- tasks created, assigned, completed, overdue, or awaiting approval;
- complaints or issues opened and resolved;
- required evidence/checklists submitted or still missing;
- invoice and expense records entered or needing review in Books;
- menu orders and payment statuses, where the source records are reliable;
- booking counts/statuses, only if the report uses verified booking data and definitions.

### What requires more product work

The current top-level Reports screen shows sample data rather than querying live hotel records. A client-ready owner dashboard therefore requires a separate implementation and validation step. It should source data from the correct organization/property, establish clear time periods and denominators, handle missing data, and show when information was last updated.

Until then, the consultancy can provide a **manual, evidence-based review** using records the customer and consultant can verify. Label it as a service report, not as an automated analytics product. Do not repeat sample values from the Reports UI in customer materials.

## 6. Commercial design for a service-led platform

The economics should be designed around work delivered, not the assumption that software eliminates labor.

### Separate the revenue streams

| Revenue stream | Customer pays for | Pricing basis to test |
|---|---|---|
| Platform access | Agreed modules and ongoing product availability | Per property, room band, user band, or module |
| Setup | Configuration, data work, and go-live | Fixed scope, room/module count, or estimated implementation effort |
| Training | Team enablement and refresher sessions | Per session, cohort, or included allowance |
| Advisory | Review, recommendations, and follow-up | Fixed deliverable or bounded recurring retainer |
| Managed work | Named recurring tasks performed for the hotel | Work volume, service level, staffing, and accountability |

### Price against the delivery model

Before quoting, estimate:

- discovery and diagnostic time;
- setup and data-migration effort;
- team training and follow-up;
- monthly account review and reporting time;
- support load and expected exceptions;
- travel, contractors, infrastructure, integrations, and third-party services;
- the margin needed to fund product development and future capacity.

A consultancy can command a higher fee per property when the customer is paying for relevant expertise, implementation, accountability, or measurable improvement. A SaaS plan can scale more readily when the product is standardized and support remains predictable. A hybrid may be appropriate, but calculate each part separately so service labor does not silently consume the subscription margin.

### Build repeatability before promising passive income

Delegation and automation become possible after the company has a clear delivery method. Standardize discovery questions, setup checklists, role templates, training, reporting definitions, escalation, and quality review. Track hours per property and customer exceptions. If every hotel requires custom founder attention, the consultancy is not passive; if the process becomes repeatable and trainable, the founder can move from doing the work to reviewing delivery.

## 7. A practical pilot suited to the existing product

### Pilot objective

Prove that one customer will pay for a defined workflow-improvement engagement using the current platform, and that the engagement can be delivered reliably without excessive custom work.

### Candidate pilot scope

Choose **one** operational workflow such as task/issue coordination or financial-record organization. Do not attempt to sell a full hotel operating transformation in the first pilot.

A pilot can include:

- a paid diagnostic and baseline;
- a small set of agreed workflows and user roles;
- configuration using features verified as ready;
- training for named users;
- a fixed review cadence;
- a short factual outcome report;
- a separately stated subscription and consultancy fee.

### Success measures

Agree one or two before setup, for example:

- time from issue creation to acknowledgment or closure;
- share of tasks completed by the agreed due date;
- completeness of required evidence or records;
- time required to assemble the owner’s operating summary;
- staff adoption of the selected workflow.

Only select financial or guest-performance metrics when the data source, definitions, and attribution are strong enough. An observed change is not automatically caused by the consultancy.

### Pilot gate

Continue or expand only if:

1. the hotel paid for the engagement or has a credible buying process;
2. users adopt the configured workflow;
3. the selected measure is observable and useful;
4. delivery effort and support load are recorded;
5. the service has a plausible contribution margin;
6. the next property can use the same core process with less custom work.

## 8. Brand and site implications

The current root route is role-aware and guest-oriented for guests, while staff/managers receive a service-management experience. That architecture supports distinct audiences, but the proposed consultancy has its own B2B sales need.

A dedicated `/consultancy` route now provides the business-facing path while preserving the role-aware guest and staff home at `/`. It explains the initial service scope, the distinction between consultancy and platform capabilities, the implementation sequence, evidence-based measures, and a discovery enquiry form. The form stores validated enquiries in a private server-side table; it does not currently send an acknowledgement or notification, so an operating process for reviewing and responding to new enquiries still needs to be established before launch.

Keep the guest experience guest-focused. A guest should not have to interpret consultancy positioning to book a room or order from a menu. The guest footer provides a secondary route to the consultancy page, while the consultancy page remains a distinct B2B experience.

The brand architecture should answer whether ZenaHotel is:

1. the guest-facing brand for participating hotels;
2. the consultancy/platform company’s own name;
3. a white-label product for each hotel; or
4. a combination with clearly differentiated sub-brands.

This is a strategic decision, not a reason to change the current guest UI before a B2B offer is validated.

## 9. Recommended sequence from the current build

### Now: establish a reliable service offer

- Inventory production-ready workflows and mark sample/prototype areas clearly.
- Pick one hotel segment and one expensive or recurring process.
- Create a fixed-scope paid diagnostic and implementation offer.
- Include product support with explicit boundaries; price advisory separately.
- Avoid presenting live analytics until the reports have been connected to verified data.

### Next: make delivery repeatable

- Build an owner report from verified records.
- Add property-level permissions and audit review for every client workflow.
- Standardize onboarding, training, and escalation.
- Record implementation hours, support load, retention, and outcome measures.
- Collect consented case studies only after results can be substantiated.

### Later: expand the responsibility

- Add recurring performance reviews if buyers renew for them.
- Add managed services only where each recurring task has a named owner, service level, and backup.
- Consider a broader management-company identity only after operating capacity, legal structure, insurance, finance controls, and customer demand support it.
- Consider a shared hotel network or brand only when owners value common standards and the company can enforce them consistently.

## 10. Current-platform constraints to resolve before scaling

The platform feasibility study describes meaningful strengths but also highlights security, tenancy, deployment, and production-readiness issues. For a consultancy serving multiple hotels, these are not background engineering concerns; they affect customer trust and the service promise.

Before expanding the number of client properties:

- verify each business record is scoped to the right hotel/organization;
- review authorization and RLS for every role and table involved;
- confirm backups, restore procedures, audit trails, and incident response;
- test payment, booking, invoice, and refund edge cases end to end;
- document which backend and hosting path is authoritative;
- ensure customer support can identify and resolve incidents;
- avoid using one hotel’s guest, worker, vendor, or financial data in another hotel’s reports or examples.

The platform feasibility study should be updated to distinguish what has since become persistent/backend-backed (including current booking and event workflows) from what remains sample or incomplete. In particular, the code reviewed here shows actual booking and event data paths, while the older document describes those areas as more prototype-like. Current behavior and deployment should be tested before changing the product-wide readiness ratings.

## 11. Working recommendation

Present the near-term business as a **hotel operations consultancy using digital solutions to help teams organize and improve selected operating processes**. Begin with the strongest current foundations—persisted task and issue workflows, financial records in Books, and selected guest commerce flows—rather than claiming that the platform already performs all finance, HR, reporting, scheduling, or hotel-management work.

Sell a clear sequence: diagnose one process, configure and train the team on a verified workflow, provide bounded support, and review agreed evidence. Make additional professional services available as paid scope. This lets the consultancy earn from expertise and implementation while using the platform to standardize delivery; it preserves the possibility of higher-tier operations services without making the present-day offer depend on unfinished automation or unproven passive delivery.

## 12. Repository references

- `client/App.tsx` — role-aware guest versus staff/manager home selection.
- `client/pages/HomePage.tsx` — guest-facing hotel experience and consumer service links.
- `client/pages/ServicesHomePage.tsx` — staff/manager service-management positioning and feature links.
- `client/components/layout/Header.tsx` — application navigation for guest and operations contexts.
- `client/pages/TasksPage.tsx` and `client/pages/tasks/components/ReportsTab/` — persisted task, complaint, report, checklist, and evidence workflows.
- `client/pages/BooksPage.tsx` — organization-scoped financial records, currencies, tax settings, and journal views.
- `client/pages/MenuPage.tsx`, `client/pages/MenuManagementPage.tsx`, and `server/routes/flutterwave.ts` — menu/order and payment flows.
- `client/pages/BookingPage.tsx` and `server/routes/hotelBookings.ts` — room, availability, booking, and manager reservation flows.
- `client/pages/EventsPage.tsx` — event, booking, ticket, and proposal flows.
- `client/pages/ReportsPage.tsx` — current sample report content; not a live analytics source.
- `client/pages/AccountsPage.tsx` — current in-memory vendor/quote/invoice examples.
- [`PLATFORM_FEASIBILITY_STUDY.md`](./PLATFORM_FEASIBILITY_STUDY.md) — broader architecture, maturity, security, and commercial feasibility context.
