# Product teardowns: AI-generated integration builders

**For:** CloudEagle assignment: AI-Generated Integration Builder  
**Date:** 1 December 2026 (Asia/Calcutta)  
**Built on:** `/workspace/cloudeagle/competitors.md` (researched 30 November 2026) plus public docs, product/pricing pages, blogs, GitHub, and G2 / forum reviews fetched 1 December 2026.

**Method.** Every factual claim has a source URL or a dated hands-on observation. Numbers are not invented. If no reliable public figure was found, the cell says **not public**. Where databases or marketing pages disagree, the conflict is recorded and a preferred source is named. Hands-on free-tier walkthroughs on 1 December 2026 (Asia/Calcutta), using Google sign-up with a personal account and no payment details entered, are written up under section 5 of each full teardown (and Nango). Screenshots live under `screens/`; recordings under `recordings/`.

**Scope.** Full teardowns of the five closest “docs → connector” products. Short teardowns of four adjacent or market peers (Nango now includes a hands-on section 5). This document analyses each product on its own (strengths, weaknesses, and market problems) before stating the gap CloudEagle can fill.

---

## Index

1. [How to read this document](#how-to-read-this-document)
2. Full teardowns
    1. [Airbyte Connector Builder (AI Assistant)](#1-airbyte-connector-builder-ai-assistant)
    2. [Fivetran Connector SDK + AI tools](#2-fivetran-connector-sdk--ai-tools)
    3. [dltHub AI Harness / REST API source](#3-dlthub-ai-harness--rest-api-source)
    4. [Workato AIRO custom connectors](#4-workato-airo-custom-connectors)
    5. [Ampersand (Andi)](#5-ampersand-andi)
3. Short teardowns
    1. [Merge](#6-merge-short)
    2. [Nango](#7-nango-short)
    3. [Zylo](#8-zylo-short)
    4. [Zluri](#9-zluri-short)
4. [Side-by-side summary](#13-side-by-side-summary) and [What hands-on use showed](#what-hands-on-use-showed)
5. [Problems in the market](#14-problems-in-the-market)
6. [Opportunity for CloudEagle](#15-opportunity-for-cloudeagle)

### How to read this document

Each full teardown uses the same twelve sections, in this order:

1. Snapshot: name, company, launch, one-line pitch  
2. Target users and buyer  
3. Problem it solves  
4. Solution and core features  
5. User workflow: documented path, then a 1 Dec 2026 hands-on (free tier) write-up where a trial was run  
6. Technology  
7. Trust and safeguards  
8. Market and positioning  
9. Pricing and business numbers  
10. Strengths: what to borrow  
11. Weaknesses and user complaints  
12. Lesson for CloudEagle: one line  

Merge, Zylo and Zluri are short teardowns (sections **1, 2, 4, 8, 9, 10, 11, 12**, briefly). Nango has its own page, including a section 5 from the 1 Dec 2026 free-tier walkthrough.


## 1. Airbyte Connector Builder (AI Assistant)

### 1. Snapshot

| | |
|---|---|
| **Product** | Connector Builder, with **AI Assistant (beta)** |
| **Company** | Airbyte (open-source + cloud ELT) |
| **Launch** | Connector Builder launched on Product Hunt on 18 May 2023. AI Assistant shipped with Airbyte 1.0 on 24 September 2024. Still labelled beta in current docs. |
| **Pitch** | Point the Builder at a source API (or paste a docs / OpenAPI URL), test the stream, and publish a connector your workspace can run. |

Sources: [Product Hunt recap](https://www.hunted.space/product/connector-builder-by-airbyte/launches/connector-builder-by-airbyte), [Show HN: Airbyte 1.0](https://news.ycombinator.com/item?id=41637452), [AI Assistant docs](https://docs.airbyte.com/platform/connector-development/connector-builder-ui/ai-assist), [product page](https://airbyte.com/connector-builder).

### 2. Target users and buyer

**Users:** data engineers and analytics engineers who need a source that is missing from the catalogue, and who can review a draft manifest (form or YAML).  
**Buyer:** data / analytics leaders at companies that already (or will) land SaaS and database data in a warehouse or lake for analytics and AI context. Not an IT-admin or procurement buyer.

Sources: [Builder overview](https://docs.airbyte.com/platform/connector-development/connector-builder-ui/overview), [product page](https://airbyte.com/connector-builder).

### 3. Problem it solves

Catalogues have limits. A missing source otherwise means weeks of custom Python for auth, pagination, incremental sync, and tests, glue the team then owns. Airbyte’s pitch is “minutes, not days” for a workspace-usable source connector.

Source: [airbyte.com/connector-builder](https://airbyte.com/connector-builder).

### 4. Solution and core features

- No-code / low-code UI on top of a declarative YAML manifest. Switch between the form and YAML. Source connectors only. Destinations are out of scope. ([overview](https://docs.airbyte.com/platform/connector-development/connector-builder-ui/overview))
- **AI Assistant (beta)** crawls a public API docs URL or an OpenAPI spec and pre-fills endpoint URL, auth (API key, OAuth, basic), pagination (offset, cursor, page), primary keys, streams, request options, and incremental sync. Human review is required. Best with REST APIs that return JSON; GraphQL is possible but weaker. ([AI Assistant docs](https://docs.airbyte.com/platform/connector-development/connector-builder-ui/ai-assist))
- Live Test panel against the API; schema detection from returned records; secrets stored as encrypted user inputs. Publish to the workspace or contribute to the Airbyte catalogue. ([product page](https://airbyte.com/connector-builder))
- Catalogue of **700+** connectors. ([pricing](https://airbyte.com/pricing), [catalogue recap](https://www.consultantsinabox.com/airbyte-consulting/airbyte-connectors))

### 5. User workflow

1. Open **Builder** in the Airbyte web app. Start from scratch, import a YAML manifest, or fork a catalogue connector. ([overview](https://docs.airbyte.com/platform/connector-development/connector-builder-ui/overview), [product page](https://airbyte.com/connector-builder))
2. Click **AI Assist**. Paste a public API documentation URL or an OpenAPI specification. The Assistant crawls the docs and pre-fills auth, pagination, streams, and incremental sync. ([AI Assistant docs](https://docs.airbyte.com/platform/connector-development/connector-builder-ui/ai-assist))
3. Review and correct the draft in the form or YAML. The docs say output will not always be perfect in beta.
4. Run the stream in the **Test** panel against the live API. Confirm records and detected schema. Adjust headers or pagination and re-test if needed.
5. Publish the connector to the workspace (or contribute it to the marketplace). Configure a Source from the released connector and use it in a connection to sync.

**Caveat for a 1 Dec 2026 trial:** after a mid-November 2026 incident, Airbyte said Cloud was back but “The Airbyte MCP and the Connector Builder stay offline until further notice.” Check [status.airbyte.com](https://status.airbyte.com) before assuming the Cloud UI is available. Self-hosted Core is the fallback; do not use `--low-resource-mode`, which disables Builder. ([Airbyte on X, 20 Nov 2026](https://x.com/AirbyteHQ/status/2123686439942857087), [OSS quickstart](https://docs.airbyte.com/platform/using-airbyte/getting-started/oss-quickstart))

**Hands-on (free tier, 1 Dec 2026).** Recording: `recordings/airbyte_walkthrough.mp4` (source 7m43s; published walkthrough 7m27s after trimming a leftover opener). Account created with Google (personal account). No card was requested. Banner: “Your 14-day trial of Airbyte will start once your first sync has succeeded.” Workspace labelled Trial.

**Workflow seen.**
1. [status.airbyte.com](https://status.airbyte.com) showed **Experiencing partial outage**. The saved frame lists Platform, Connectors, Data Sync, WebApp, and related components (uptimes in the 80 to 100% range on that view). The walkthrough reported **Connector Builder** and **Airbyte MCP** in **Major outage** at **56.77%** uptime; those rows are not in the visible frame of `screens/airbyte/01_status_page.png`.
2. Sign-up and a welcome survey (occupation, data-tool role, company size; Skip available). Landed on an empty Connections canvas (“Create your first connection”) and an org Home with one workspace (the trial user’s personal account) and a New workspace control.
3. Sources catalogue: search “Calendly” returned the official **Calendly** connector (Data replication), plus “Need to build your own source? Use our low-code connector builder” and “Request a new connector.”
4. Calendly source form: **OAuth** or **Personal access token**; required Start date (UTC); Save as a draft / Save & Test. In-app setup guide: API access on all Calendly plans including Free; some streams are plan-gated. Auth was not completed.
5. Destinations catalogue was browsable (16 connectors on the visible page, including warehouses, lakes, and “End-to-End Testing (dev/null)”). No destination was created.
6. **Builder** opened from the workspace nav and returned: “Sorry, something went wrong. You don’t have the right permissions to take this action. **(HTTP 403)**.” AI Assist was not reached. “Install MCP” remains in the org nav (NEW badge) despite the outage report.

**Safeguards observed.** Org Members lists the trial user as Admin, with an “Interested in Single Sign-On (SSO)?” prompt. Workspace settings: region US-Central; the only workspace cannot be deleted. User Applications can mint API tokens (none created). No audit-log page was present in the workspace or org settings that were opened.

**Gated / paywalled.** Plan page (in-product): **Standard $20/month**, **Plus $189/month**, **Pro** Custom / Talk to Sales, **Flex** Custom / Talk to Sales. Standard shows 5 credits/month, 1 workspace, 1-hour max sync frequency. User Groups is in the org nav; the walkthrough reported it as licence-gated. A capture labelled as User Groups was a mis-capture of the empty Connections page and is not shown. An unsaved capture of User Groups showed a load error (“Something went wrong loading groups. Please try again”) rather than an explicit upgrade CTA. Connector Builder was unusable (HTTP 403) during the outage.

**Screenshots:** `screens/airbyte/01_status_page.png`, `screens/airbyte/02_signup_page.png`, `screens/airbyte/03_google_account_chooser.png`, `screens/airbyte/04_google_consent.png`, `screens/airbyte/05_onboarding_welcome_survey.png`, `screens/airbyte/06_workspace_connections_empty.png`, `screens/airbyte/07_org_home_workspaces.png`, `screens/airbyte/08_sources_catalogue_search_calendly.png`, `screens/airbyte/09_calendly_source_setup_form.png`, `screens/airbyte/10_destinations_catalogue.png`, `screens/airbyte/11_builder_403_error.png`, `screens/airbyte/12_workspace_settings_general.png`, `screens/airbyte/13_org_settings_general.png`, `screens/airbyte/14_org_members_roles.png`, `screens/airbyte/15_org_plan_pricing.png`, `screens/airbyte/17_user_account_profile.png`, `screens/airbyte/18_user_applications_api_tokens.png`.

### 6. Technology

- Runtime: Airbyte’s declarative / low-code CDK. The UI writes a YAML manifest; syncs run on Airbyte Cloud or self-hosted Core (Elastic License 2.0). ([overview](https://docs.airbyte.com/platform/connector-development/connector-builder-ui/overview), [GitHub `airbytehq/airbyte`](https://github.com/airbytehq/airbyte))
- AI: Assistant reads HTML docs or OpenAPI and fills the manifest. The specific model is **not public** in the docs fetched here.
- Specs: OpenAPI is a first-class input; HTML docs are crawled when no spec is provided. ([AI Assistant docs](https://docs.airbyte.com/platform/connector-development/connector-builder-ui/ai-assist))
- MCP: Airbyte launched an MCP server / Context Layer (October 2026, per the 30 Nov landscape note). The Cloud MCP was taken offline with Builder after the November incident. ([X post](https://x.com/AirbyteHQ/status/2123686439942857087))
- Where code runs: connector config is authored in the Airbyte UI; sync compute runs in Airbyte Cloud or in the customer’s self-hosted deployment.

### 7. Trust and safeguards

- Human review is explicitly required; the Assistant is beta. ([AI Assistant docs](https://docs.airbyte.com/platform/connector-development/connector-builder-ui/ai-assist))
- Secrets are stored as encrypted user inputs, not pasted into the AI chat, per the product page. ([product page](https://airbyte.com/connector-builder))
- Test-before-publish is built into the UI. There is no separate “sandbox account” product; testing hits whatever API credentials the user supplies.
- Higher cloud plans add SSO, audit logging, RBAC, field hashing, and external secret references. ([pricing](https://airbyte.com/pricing))
- **Material gap:** a public GitHub security advisory documents remote code execution via Connector Builder custom components in affected versions (fixed in 2.2.0; 1.x was described as unpatched in public advisories). Combined with the mid-November 2026 Cloud incident that took Builder offline, this is the starkest published warning that a connector builder is an attack surface, not just a convenience UI. ([GHSA-g35w-6r6v-h4r7](https://github.com/airbytehq/airbyte/security/advisories/GHSA-g35w-6r6v-h4r7), [JVN#12040144](https://jvn.jp/jp/JVN12040144/), [Airbyte X post](https://x.com/AirbyteHQ/status/2123686439942857087))
- **Hands-on, 1 Dec 2026:** that warning was concrete: Builder returned HTTP 403 while the status page showed a partial outage (walkthrough: Connector Builder and Airbyte MCP in major outage, 56.77% uptime). No audit-log page in the trial UI. User Groups was not usable. Treat the builder as an attack surface, and do not assume Cloud Builder is up.

### 8. Market and positioning

Open-source-led ELT for warehouses, lakes, and AI context. Competes with Fivetran and dltHub on pipelines, not with SaaS-management platforms. Closest **screen-by-screen** analogue to CloudEagle’s assignment (paste docs → review → test → publish), but the output is analytics extract, not users / usage / licences.

### 9. Pricing and business numbers

| Item | Figure | Source |
|---|---|---|
| Cloud trial | 14 days, 400 credits (~100 GB), no credit card | [airbyte.com/pricing](https://airbyte.com/pricing) |
| Airbyte Core | Free to self-host (Elastic License 2.0) | same |
| Standard | From **$20**/month (5 credits, ~1 GB); volume-based; hourly syncs | same, also [pricing recap 30 Nov 2026](https://www.consultantsinabox.com/airbyte-consulting/airbyte-pricing) |
| Plus | From **$189**/month for 40 credits; packages up to $4,999 for 2,000 credits; 15-min syncs, SSO | same recap |
| Pro / Enterprise Flex | Custom, capacity-based (Data Workers); 5-min syncs; Flex adds in-boundary / hybrid | [pricing](https://airbyte.com/pricing) |
| Funding | **$181M** raised; last priced round Series B, Dec 2021 | [CB Insights](https://www.cbinsights.com/company/airbyte) |
| Valuation | **not public** | not listed |
| Employees | PitchBook **126** (databases may disagree) | [PitchBook](https://pitchbook.com/profiles/company/433405-09) |
| Customers / scale | Vendor: **25,000+** companies, including 20% of the Fortune 500, 2M syncs/day (recorded 30 Nov 2026) | landscape note; [Airbyte site](https://airbyte.com/) |
| Connectors | **700+** | [pricing](https://airbyte.com/pricing) |
| GitHub | **22,463** stars on 30 Nov 2026, ELv2 (`airbytehq/airbyte`) | [GitHub](https://github.com/airbytehq/airbyte) |
| G2 | **4.4 / 5** from **80** reviews (Nov 2026) | [G2](https://www.g2.com/products/airbyte/reviews) |

### 10. Strengths (what to borrow)

- The four-step loop: start path → configure / AI-prefill → test live → publish. This is the spine of the Figma flow.
- Docs URL **or** OpenAPI as input, with the spec path as the quality upgrade.
- Human review is mandatory, not optional, even when AI fills the form.
- Secrets as encrypted inputs, outside the chat.
- Contribute-or-keep-private publish path (workspace vs catalogue).

### 11. Weaknesses and user complaints

- AI Assistant is still beta and “won’t always be perfect.” ([docs](https://docs.airbyte.com/platform/connector-development/connector-builder-ui/ai-assist))
- G2 reviewers praise quick setup, breadth, and price, but report **unpredictable cloud pricing**, **uneven connector maturity**, incomplete docs for edge cases, a steep curve for advanced/custom connectors, and syncs that break after updates. ([G2 pros and cons](https://www.g2.com/products/airbyte/reviews?qs=pros-and-cons))
- Builder is source-only. Output lands in a warehouse, not a SaaS-management object model.
- Builder / MCP availability on Cloud was withdrawn after the November 2026 incident; a public RCE advisory on Builder custom components undercuts the “safe low-code” story until hardening is obvious. ([GHSA](https://github.com/airbytehq/airbyte/security/advisories/GHSA-g35w-6r6v-h4r7), [X post](https://x.com/AirbyteHQ/status/2123686439942857087))

### 12. Lesson for CloudEagle

Copy Airbyte’s paste-docs → review → test → publish loop, then treat the builder itself as production-critical attack surface: sandbox it, review generated code, and never let custom components run with the privileges of the control plane.


## 2. Fivetran Connector SDK + AI tools

### 1. Snapshot

| | |
|---|---|
| **Product** | Connector SDK (Python) plus official **AI coding-agent plugins** |
| **Company** | Fivetran (merged with dbt Labs, close announced as 1 June 2026) |
| **Launch** | Connector and Destination SDKs announced **2 November 2023**. SDK expanded to “any source” on **2 June 2025**. A separate public launch date for the AI plugins was **not found**; they are documented on the current AI tools page. |
| **Pitch** | Build, test, evaluate, and deploy a custom Python source connector in natural language, on Fivetran’s managed runtime. |

Sources: [SDK announcement](https://www.fivetran.com/press/fivetran-unveils-software-developer-kits-for-connectors-and-destinations), [SDK expansion](https://www.fivetran.com/press/fivetran-expands-connector-sdk-to-support-any-source-with-native-grade-reliability-and-performance), [AI tools docs](https://fivetran.com/docs/connector-sdk/building-connectors/ai-tools). Patent: [US 12,613,789 B2](https://patentsgazette.uspto.gov/week17/OG/html/1545-4/US12613789-20260428.html) (“Artificial intelligence based generation of data connectors,” gazette 28 Apr 2026).

### 2. Target users and buyer

**Users:** data engineers comfortable in a coding agent (Claude Code, Codex, Gemini CLI, Copilot, Cursor) and the Python SDK.  
**Buyer:** data platform leaders already paying Fivetran for managed ELT, who need a long-tail or internal source the catalogue does not cover.

Source: [AI tools docs](https://fivetran.com/docs/connector-sdk/building-connectors/ai-tools).

### 3. Problem it solves

Fivetran’s catalogue is large, but custom or internal APIs still need a connector. Writing one by hand, then operating it, is slow. The SDK plus agent skills are meant to produce a Fivetran-hosted source that behaves like a managed connector, without the engineer writing boilerplate or memorising CLI steps.

### 4. Solution and core features

Agent skills cover the full lifecycle ([AI tools docs](https://fivetran.com/docs/connector-sdk/building-connectors/ai-tools)):

| Skill | What it does |
|---|---|
| `build-connector` | Checks for an existing managed connector; if none, researches the source, scaffolds `connector.py` / `configuration.json` / `requirements.txt` / `README.md`, local-tests, and tries to auto-fix errors |
| `test-connector` | Runs locally, inspects the output database, reports tables and row counts |
| `evaluate-connector` | Static analysis for SDK compliance, security, and reliability; scored report with REQUIRED vs GOOD_TO_HAVE |
| `deploy-connector` | Validates, local-tests, deploys; the new connection **starts paused** |
| Migration skills | Port from Fivetran Functions, Meltano/Singer, or Airbyte |

Also: 700+ managed connectors on the core platform. ([pricing recap](https://www.consultantsinabox.com/fivetran-consulting/fivetran-pricing))

### 5. User workflow

1. Create a Fivetran account and destination. Install the SDK (`pip install fivetran-connector-sdk`) and a supported agent. Run `fivetran init`, which can wire the plugin. ([AI tools docs](https://fivetran.com/docs/connector-sdk/building-connectors/ai-tools), [signup](https://fivetran.com/signup))
2. Prompt `build-connector` with the API (base URL, auth type, endpoints). For private or undocumented APIs, the user must supply endpoint details and sample responses, because the agent cannot discover those on its own.
3. Enter credentials in a **separate terminal** when prompted. Docs forbid pasting keys into the agent chat; the plugin is designed so credentials never enter the conversation.
4. Run `test-connector` locally. Inspect tables and row counts. Iterate in plain language on failures.
5. Run `evaluate-connector`. Fix every REQUIRED issue (missing checkpoints, secrets in logs, no pagination, bare `except:`, and similar). REQUIRED items deduct 10 to 30 points; the report scores overall, SDK adherence, required, and good-to-have, each starting at 100.
6. Run `deploy-connector`. The connection is created **paused**. A human starts it in the Fivetran account. Docs recommend reviewing AI-generated code before production.

Limits the official page states: local testing only (the agent cannot run the connector in Fivetran cloud or debug post-deploy syncs); source connectors only; migrations are not one-shot.

**Hands-on (free tier, 1 Dec 2026).** Recording: `recordings/fivetran_walkthrough.mp4` (source 6m37s; published walkthrough 6m21s after trimming a leftover opener). Google sign-in; no payment details entered. Banner: “Your 14-day account trial begins once the initial sync is complete.” Onboarding stepper: Connect source → Connect destination → Start initial sync. Account name Independent.

**Workflow seen.**
1. Post-login landed on **Browse our connectors** (784 connectors on that view; overview later said 793). Purple banner: “Generate connectors for REST API data sources with AI” / Get started. “Try new connections free for 14 days.”
2. Overview: “Welcome [trial user]!” with Select connector / Select destination. Connections empty. Destinations listed a default **Warehouse** with status **Incomplete**.
3. **Featured spotlight → AI Connector Agent** (NEW). In-product “How it works”: (1) source name + REST API documentation (link, PDF, or Swagger); (2) agent analyses the API, identifies endpoints, you choose what to sync; (3) configure auth (API key, HTTP Basic, Bearer, or OAuth 2.0); (4) **review and approve the schema**, then start the initial sync. Hover shows More info and Set up.
4. Opening the agent (`/dashboard/ai-agent`) went to **Select a destination**. The only destination was Warehouse with **Resume setup**, and the flow could not continue. Official docs (`/docs/connectors/ai-connector-agent`) were opened (REST/JSON sources; same auth methods; schema review before initial sync). AI terms were not presented because a completed destination was never set up.
5. **Connector SDK** setup page was reachable: Python SDK, `pip install fivetran-connector-sdk`, data-processing location US / AWS `us-east-1`. Setup guide: build from a template (`fivetran init`) or from scratch; plugins for Claude Code, Codex CLI, Gemini CLI, GitHub Copilot, and Cursor CLI; local test against a DuckDB `warehouse.db`; `fivetran deploy`. The guide states a newly built connection is **paused by default**; unpause via terminal, dashboard (Start Initial Sync / Unpaused → Enabled / Sync Now), or the REST API.
6. Other surfaces opened: Transformations; Activations (enable Reverse ETL); Skills (Preview) with “Data Not Connected”; empty Alerts; Account Settings.

**Safeguards observed.** Deploy-paused-by-default and the evaluate-then-deploy checks are in the SDK guide (required checks are documented; they were not executed in this trial). Users & Permissions: standard roles (Account Administrator, Analyst, Reviewer, Billing, and destination roles) plus Teams / Users / Roles / API Key tabs. Authentication settings: required type None; SAML toggle off. Billing & Usage was viewable with usage estimate “Not ready” until a first sync; no card form was used.

**Gated / paywalled.** AI Connector Agent is blocked until a destination setup is finished; AI terms were not reached. Creating a test destination was not done (pending approval). Skills and Activations were visible as Preview / enable flows, not completed. Billing remains unused until a sync.

**Screenshots:** 30 files in `screens/fivetran_v2/` (`screens/fivetran_v2/01_signup_page.png` … `screens/fivetran_v2/30_destinations_add_flow_catalog_scrolled.png`). Key frames: `screens/fivetran_v2/03_post_login_landing_connector_browse_trial_banner.png`, `screens/fivetran_v2/06_destinations_list_incomplete_warehouse.png`, `screens/fivetran_v2/17_featured_spotlight_ai_connector_agent_how_it_works.png`, `screens/fivetran_v2/19_ai_agent_select_destination_gated_warehouse_incomplete.png`, `screens/fivetran_v2/20_ai_connector_agent_docs_page.png`, `screens/fivetran_v2/22_connector_sdk_setup_page.png`, `screens/fivetran_v2/25_connector_sdk_guide_step3_build.png`, `screens/fivetran_v2/26_connector_sdk_guide_step4_test_deploy.png`, `screens/fivetran_v2/27_connector_sdk_guide_unpause_connection.png`.

### 6. Technology

- Language / runtime: Python Connector SDK; generated connectors deploy onto Fivetran’s infrastructure. ([SDK docs](https://fivetran.com/docs/connector-sdk))
- AI: plugins for Claude Code, Codex CLI, Gemini CLI, GitHub Copilot CLI, Cursor CLI, and Copilot in VS Code / JetBrains. The customer’s agent (and its model) does the generation; Fivetran supplies skills, not a hosted model. ([AI tools](https://fivetran.com/docs/connector-sdk/building-connectors/ai-tools))
- OpenAPI / MCP: not described as first-class product inputs on the AI tools page (the agent “researches your source”). MCP for the connector itself is **not public** here.
- Patent on AI-based connector generation: [US 12,613,789 B2](https://patentsgazette.uspto.gov/week17/OG/html/1545-4/US12613789-20260428.html).

### 7. Trust and safeguards

- Credentials entered outside the chat, by design. ([AI tools: anti-patterns](https://fivetran.com/docs/connector-sdk/building-connectors/ai-tools))
- `evaluate-connector` is a scored, read-only quality gate. REQUIRED issues must be fixed before `deploy-connector`.
- Deploy starts the connection **paused**, so a human must promote it.
- Official recommendation: review AI-generated code before production.
- Static checks cover secrets in state or logs, hardcoded secrets, pagination, retries (good-to-have), and exception handling.
- Gap: no cloud-side test by the agent; no documented docs-drift monitor for custom SDK connectors in the pages fetched here.
- **Hands-on, 1 Dec 2026:** the SDK guide in the product states a newly built connection is **paused by default** until a human unpauses it, and the documented path still runs `evaluate-connector` (REQUIRED checks) before `deploy-connector`. The AI Connector Agent itself was gated on a completed destination (and AI terms were not reached).

### 8. Market and positioning

Managed ELT, now combined with dbt Labs as “data infrastructure for trusted AI agents” in 2026 coverage of the merger. The SDK is how customers cover sources Fivetran does not sell. It is a **developer** tool, not an IT-admin builder, and it feeds warehouses, not a SaaS CMDB.

Sources: [pricing recap](https://www.consultantsinabox.com/fivetran-consulting/fivetran-pricing), [AI tools](https://fivetran.com/docs/connector-sdk/building-connectors/ai-tools).

### 9. Pricing and business numbers

| Item | Figure | Source |
|---|---|---|
| Pricing model | Usage-based **monthly active rows (MAR)** per connection; $5 base charge on connections between 1 and 1M MAR (Free plan exempt) | [fivetran.com/pricing](https://fivetran.com/pricing), [recap 21 Nov 2026](https://www.consultantsinabox.com/fivetran-consulting/fivetran-pricing) |
| Free plan | 500,000 MAR for connections, 3,500 MAR for activations, 5,000 monthly model runs | same |
| Standard examples (1 to 200 employees, vendor medians) | GA4 **$15.88**, Facebook Ads **$22.06**, Google Ads **$48.67**, Marketo **$424.54** per month | same |
| Enterprise / Business Critical | Custom | same |
| Trial | 14-day connector trial (usage counts as free MAR during the trial), per the 1 Dec access note | [signup](https://fivetran.com/signup) |
| Funding | **$853M** raised | [PitchBook](https://pitchbook.com/profiles/company/56374-48), [TrueUp](https://www.trueup.io/co/fivetran) |
| Valuation | Last public priced mark **$5.6B** (Sep 2021). Post-merger valuation **not public**. | landscape note |
| Combined ARR | Reuters/TechTarget: combined company expected about **$600M** ARR (treat as reporting, not a filing) | landscape note |
| Headcount | Conflicts: TrueUp **~1,300**; PitchBook **1,849** | same |
| Connectors | **700+** managed | [pricing recap](https://www.consultantsinabox.com/fivetran-consulting/fivetran-pricing) |
| GitHub | Tools repo public: [fivetran/connector_sdk_tools](https://github.com/fivetran/connector_sdk_tools). Star count **not pulled** as a headline metric (product is commercial). | not listed |
| G2 | **4.3 / 5** from **857** reviews | [G2](https://www.g2.com/products/fivetran/reviews?qs=pros-and-cons) |

### 10. Strengths (what to borrow)

- The **evaluate → fix REQUIRED → deploy paused** gate is the cleanest published promotion rule in this set.
- Secrets never in the agent conversation.
- “Review AI-generated code before production” as official policy, not a footnote.
- Check-for-existing-connector before generating a new one (avoids duplicate, lower-quality sources).

### 11. Weaknesses and user complaints

- G2’s top cons are **high and unpredictable MAR cost** (42 mentions of rising usage costs; 13 on a confusing model). Reviewers also cite limited customisation and hard-to-diagnose sync failures. One G2 review is titled “Predatory Billing.” ([G2 pros and cons](https://www.g2.com/products/fivetran/reviews?qs=pros-and-cons))
- Reddit threads describe MAR bills much larger than expected ([r/Fivetran, “MAR pricing is deadly”](https://www.reddit.com/r/Fivetran/comments/1knsu3g/mar_pricing_is_deadly/)). Third-party 2026 guides note deletes started counting toward paid MAR on 1 January 2026. ([LeanOps](https://leanopstech.com/blog/fivetran-pricing-mar/))
- AI path is developer-only. The agent cannot test in Fivetran cloud or debug after deploy. Private APIs need hand-supplied samples. ([AI tools](https://fivetran.com/docs/connector-sdk/building-connectors/ai-tools))
- Does not emit users / usage / licence objects for SaaS management.

### 12. Lesson for CloudEagle

Steal the scored evaluation report and the “starts paused until a human promotes it” deploy, and do not let an agent declare a connector production-ready on a green local run alone.


## 3. dltHub AI Harness / REST API source

### 1. Snapshot

| | |
|---|---|
| **Product** | **dltHub AI Harness** + **REST API source** toolkit, on the open-source `dlt` Python library |
| **Company** | dltHub |
| **Launch** | Open-source `dlt` library predates the hosted platform (company blog in April 2025 already counted OSS users). AI Harness is documented as part of the dltHub platform in current (v1.32) docs; a single public “GA date” for the Harness was **not found**. Pay-as-you-go hosted runtime was announced **24 November 2026**. |
| **Pitch** | Teach a coding agent to build a production-grade REST pipeline from API docs, with secrets kept out of chat and data validated before you call it done. |

Sources: [AI Harness intro](https://dlthub.com/docs/hub/ai-harness/introduction), [REST API walkthrough](https://dlthub.com/docs/hub/ingestion/rest-api-source), [pay-as-you-go blog](https://dlthub.com/blog/dlthub-pay-as-you-go), [3,000th OSS customer, 22 Apr 2025](https://dlthub.com/blog/our-3000th-oss-customer).

### 2. Target users and buyer

**Users:** data engineers and technical analysts who work in Cursor, Claude Code, or Codex.  
**Buyer:** data teams that want agent-built pipelines into DuckDB or a warehouse (Snowflake, BigQuery, Databricks), including teams without a full-time data engineer, per the pricing page.

Sources: [intro](https://dlthub.com/docs/hub/ai-harness/introduction), [pricing](https://dlthub.com/pricing).

### 3. Problem it solves

Ad-hoc LLM codegen for pipelines is sloppy: secrets leak into chat, first runs pull too much data, and a pipeline that “runs” may still be wrong. dltHub’s problem statement is that agents can write pipelines, but humans must validate, and deterministic tooling must enforce the boundaries.

Source: [intro: “Agents propose, humans validate”](https://dlthub.com/docs/hub/ai-harness/introduction).

### 4. Solution and core features

- Open-source `dlt` library (Apache-2.0): config-driven REST API source for auth, pagination, incremental load. ([GitHub](https://github.com/dlt-hub/dlt), [REST API source](https://dlthub.com/docs/hub/ingestion/rest-api-source))
- AI Harness: installable **skills, rules, workflows, and an MCP server**. The `rest-api-pipeline` toolkit orchestrates `/find-source` → scaffold → secrets → debug → validate → harden. Claims **11,000+** sources in dltHub Context. ([REST API source](https://dlthub.com/docs/hub/ingestion/rest-api-source))
- First run is deliberately small: `dev_mode=True` and `.add_limit(1)`.
- Hosted runtime, observability, quality checks, and background agents on paid plans. ([pricing](https://dlthub.com/pricing))

### 5. User workflow

From the official REST API walkthrough ([docs](https://dlthub.com/docs/hub/ingestion/rest-api-source), [install](https://dlthub.com/docs/hub/ai-harness/installation)):

1. Scaffold a workspace: `uvx dlthub-init@latest`. Init the agent (`dlthub ai init --agent cursor` / `claude` / `codex`) and install `rest-api-pipeline`.
2. `/find-source`: describe the API (for example GitHub issues, or an internal fulfilment API). The assistant researches docs.
3. `/create-rest-api-pipeline`: runs `dlt init`, reads docs, offers endpoints, writes a `RESTAPIConfig` pipeline. Starts with one endpoint, `dev_mode`, and `.add_limit(1)`.
4. `setup-secrets`: the assistant tells the user which credentials to add and where. It uses MCP tools and is instructed **not** to read `secrets.toml`. Recommended rule: “never ask for credentials in chat.”
5. `/debug-pipeline`: run, inspect traces, iterate until the load into local DuckDB succeeds.
6. `/validate-data`: a run without errors is not enough. Checklist: row counts (not just page 1), incremental cursor, schema, required business entities, types. Optional dashboard: `dlthub local pipeline show`.
7. `/adjust-endpoint`: remove dev limits, confirm pagination, add incremental loading. `/new-endpoint` adds resources, tested individually. Then optionally install `dlthub-platform` to deploy, schedule, and monitor in production.

**Hands-on (free tier, 1 Dec 2026).** Recording: `recordings/dlthub_walkthrough.mp4` (source 4m52s; published walkthrough 4m39s after trimming a leftover opener). The AI harness is open-source / CLI-first, so this pass captured official docs and the hosted app after a Google sign-up (name and email only on the consent screen). No card was requested. The local `uvx` / skill run was not executed in this session.

**Workflow seen (docs, v1.32.0).**
1. Install: `uvx dlthub-init@latest` (Python 3.10+, `uv`, and Claude Code / Cursor / Codex). Cursor/Codex: `uv run dlthub ai init --agent cursor`. Scaffold includes `.dlt/secrets.toml` (workspace secrets, gitignored) and an MCP register.
2. Documented skills, in order: `/find-source` → `/create-rest-api-pipeline` → `setup-secrets` → `/debug-pipeline` → `/validate-data`, then `/adjust-endpoint` / `/new-endpoint`.
3. First pipeline run is limited: one endpoint, `dev_mode=True`, and `.add_limit(1)`.
4. `setup-secrets`: the assistant uses MCP tools and is instructed **not** to read `secrets.toml`. It can see secret *shape*, not values.
5. `/validate-data`: a run without errors is not enough. Checklist covers row counts (not just page 1), incremental cursor, schema, required entities, and types. Then remove dev limits.

**Workflow seen (app).**
1. Banner: “Your 14-day trial with $30 in credits starts with your first job run.” Welcome / onboarding: paste `uvx dlthub-start@latest` into Claude/Codex/Cursor, or Skip onboarding.
2. Default workspace is named **playground**. Settings that opened: General, Environment variables, Members, API keys, Deployment, Alerts; org General, Billing, Members, Workspaces.
3. Environment variables: empty list, then a Secret-type row (name + value, eye icon) with **Changes pending** until an explicit **Save**. Import `.env` is offered. No secret was stored.
4. Deployment UI: “No configuration found” / “No deployment found”; both sides tell you to run `$ dlthub deploy`. The web app deploys locally built pipelines; it does not author them in the browser.
5. Billing: plan **Trial**, usage **0 of 30 credits**, “Trial organizations are not billed until they upgrade to a paid plan.” The expiry date was not shown.
6. Skip onboarding / Finish setup opens **Set up your organization**, including **Data region** (the form showed Europe (eu1) `europe-west4` as a value). Copy: chosen once for the whole organization, “This cannot be changed later.” **Continue was not clicked**; the region remains **Not set**.

**Safeguards observed.** Secrets hidden from the AI (docs + MCP rule). Limited first run and validate-data checklist (docs). In the app: secret env vars need an explicit Save; alerts for job-run failures and successes are **off** by default (no Slack connected). Inviting org members is blocked until the region is set. Workspace API keys: “API keys aren’t available for playground workspaces.”

**Gated / paywalled.** 14-day trial / $30 credits, no card; billing starts only after upgrade. Playground API keys unavailable. Core app sections (Overview, pipelines, and so on) stay behind onboarding, and finishing onboarding requires the irreversible region choice, which was not made.

**Screenshots:** 24 files in `screens/dlthub/` (`screens/dlthub/01_docs_ai_harness_install_top.webp` … `screens/dlthub/24_skip_onboarding_requires_org_region_setup.webp`). Key frames: `screens/dlthub/01_docs_ai_harness_install_top.webp` to `screens/dlthub/06_docs_rest_validate_data.webp` (docs install, REST scaffold, secrets, validate-data), `screens/dlthub/07_github_dlt_repo_stars_license.webp`, `screens/dlthub/11_app_onboarding_welcome.webp`, `screens/dlthub/14_settings_env_variables_secrets.webp`, `screens/dlthub/15_env_variable_row_secret_masked.webp`, `screens/dlthub/17_settings_deployment_cli_only.webp`, `screens/dlthub/18_settings_alerts.webp`, `screens/dlthub/19_org_billing_trial_30_credits.webp`, `screens/dlthub/20_org_members_region_gate.webp`, `screens/dlthub/21_org_general_region_unset_irreversible.webp`, `screens/dlthub/22_workspace_api_keys_gated_playground.webp`, `screens/dlthub/24_skip_onboarding_requires_org_region_setup.webp`.

### 6. Technology

- Library: Python `dlt`, RESTAPIConfig, destinations including DuckDB and major warehouses. ([docs](https://dlthub.com/docs/hub/ingestion/rest-api-source))
- AI: customer’s coding agent (Claude Code, Cursor, Codex; pricing also lists Cortex Code and Genie). Harness supplies skills/rules/MCP, not a proprietary hosted model. ([intro](https://dlthub.com/docs/hub/ai-harness/introduction), [pricing](https://dlthub.com/pricing))
- MCP: `dlt-workspace-mcp` exposes pipelines, tables, and secrets-shape tools (`list_pipelines`, `get_table_schema`, `execute_sql_query`). ([REST API source](https://dlthub.com/docs/hub/ingestion/rest-api-source))
- Where code runs: locally during build (DuckDB). Production on dltHub managed runtime, or (Private Preview as of 25 Nov 2026) inside the customer’s Snowflake account via Snowpark Container Services. ([Snowpark blog](https://dlthub.com/blog/dlthub-on-snowpark-container-services))

### 7. Trust and safeguards

- Hard rule: assistant must not read secret values; user edits `secrets.toml`; MCP sees shape, not values. ([REST API source](https://dlthub.com/docs/hub/ingestion/rest-api-source))
- Limited first run (`dev_mode`, `.add_limit(1)`).
- Validate-data checklist **before** calling the pipeline done, the most explicit “correctness is not a green run” gate in this set.
- “Agents propose, humans validate, deterministic tooling enforces the boundaries.” ([intro](https://dlthub.com/docs/hub/ai-harness/introduction))
- Paid plans: usage alerts, quality metrics, observability. Annual commitment adds separate dev / staging / production and tighter governance. ([pricing](https://dlthub.com/pricing))
- Gap vs an IT-admin product: there is no non-developer UI; safety lives in the agent harness and local/dev limits, not a click-through sandbox promotion screen.
- **Hands-on, 1 Dec 2026:** docs match the harness rules (secrets hidden from the AI via MCP, `dev_mode` + `.add_limit(1)`, validate-data checklist). In the app: secret env vars need an explicit Save; alerts default to off; the data-region choice is irreversible and was left unset; the web UI only deploys locally built pipelines (`dlthub deploy`).

### 8. Market and positioning

AI-native / agentic ELT. Open-source wedge (`dlt`) plus a hosted runtime billed on hours, positioned against row-priced tools such as Fivetran. Still a data-pipeline product, not a SaaS-management connector.

### 9. Pricing and business numbers

| Item | Figure | Source |
|---|---|---|
| OSS library | Free (Apache-2.0) | [GitHub](https://github.com/dlt-hub/dlt) |
| Hosted trial | 14 days, **$30** credits, **no card** | [pricing](https://dlthub.com/pricing) |
| Pay-as-you-go | **$10 per runtime hour**, all-in excl. VAT; no per-row, per-seat, or idle charge; 1 production workspace, unlimited users | same; [blog 24 Nov 2026](https://dlthub.com/blog/dlthub-pay-as-you-go) |
| Vendor examples | ~**$80**/month (5 sources, mostly daily); ~**$800**/month (~20 pipelines, mixed cadence) | same |
| Annual Commitment | Custom, volume discounts; recommended if usage is above about 120 hours/month | same |
| Funding | CB Insights lists **$14.2M** raised, last **$8M**, Seed VC-II. A primary company press release was not re-fetched in this pass, so treat it as a database figure. Employees and valuation **not public**. | [CB Insights](https://www.cbinsights.com/company/dlthub) |
| OSS users (historical) | **3,000+** OSS users and **1.4M** monthly downloads as of **22 April 2025**. Current 2026 counts **not public** here. | [company blog](https://dlthub.com/blog/our-3000th-oss-customer) |
| Sources in Context | **11,000+** | [REST API source](https://dlthub.com/docs/hub/ingestion/rest-api-source) |
| GitHub | **6,160** stars on 30 Nov 2026, Apache-2.0 (`dlt-hub/dlt`) | [GitHub](https://github.com/dlt-hub/dlt) |
| Review sites | No meaningful G2 rating found in this pass | not listed |

### 10. Strengths (what to borrow)

- Secret hygiene is the best published pattern in this set.
- Skill-ordered workflow instead of a single “write me a connector” prompt.
- Tiny first run, then a five-question data-validation checklist, then remove limits.
- MCP for pipeline/schema inspection so the agent does not need pasted logs or raw secrets.

### 11. Weaknesses and user complaints

- Independent review-site coverage is thin; most public material is docs and company posts, so complaint volume is low and should not be over-read.
- The Harness assumes a developer and a coding agent. An IT admin cannot complete this flow in a GUI.
- Hosted production is a commercial add-on on top of the OSS library; the Harness itself is licensed as part of the dltHub platform. ([docs licence note](https://dlthub.com/docs/hub/ingestion/rest-api-source))
- Output is ELT tables, not users / usage / licence objects.
- Quality still depends on the underlying agent following the rules. The harness instructs, it does not cryptographically prevent a model from misbehaving if the user overrides it.

### 12. Lesson for CloudEagle

Make “agents propose, humans validate” the operating model: secrets never in chat, first run limited, and a written validation checklist before anything is marked production.


## 4. Workato AIRO custom connectors

### 1. Snapshot

| | |
|---|---|
| **Product** | **AIRO Connector Builder**, an AI-generated custom connectors on the Connector SDK, in-app or via **AIRO Connect** (MCP) |
| **Company** | Workato (enterprise iPaaS / “Enterprise AI Control and Execution Platform”) |
| **Launch** | Product Hub post dated **November 2026**. In-app Builder is for select customers; MCP path is for every workspace with AIRO enabled. |
| **Pitch** | Describe the API and the business process; AIRO writes, validates, and releases Connector SDK code for connection, actions, triggers, and schemas, for you to review. |

Sources: [Product Hub, Nov 2026](https://www.workato.com/product-hub/scaling-enterprise-connectivity-with-airo-connector-builder/), [custom connector docs](https://docs.workato.com/en/airo/build/custom-connectors).

### 2. Target users and buyer

**Users:** automation / integration specialists and enterprise developers who already live in Workato (recipes, Connector SDK privileges). MCP users work from Claude, Cursor, or similar.  
**Buyer:** enterprise IT / operations / integration leaders buying Workato for automation and governed agents, not a standalone connector-builder SKU for SaaS management.

### 3. Problem it solves

Agents can only act on systems they can reach. Workato already has a large connector catalogue, but long-tail and internal apps still need custom SDK work. General-purpose coding assistants autocomplete syntax and mishandle the SDK DSL, pagination, and enterprise APIs. AIRO is meant to generate connectors that are safe enough to release into recipes.

Source: [Product Hub](https://www.workato.com/product-hub/scaling-enterprise-connectivity-with-airo-connector-builder/).

### 4. Solution and core features

- AIRO writes Connector SDK (Ruby hash DSL) for connection, test block, actions, triggers, and schemas. ([docs](https://docs.workato.com/en/airo/build/custom-connectors))
- Two surfaces: **AIRO Connect** (MCP, all AIRO workspaces) and **in-app** chat beside the SDK editor (select customers; diffs accept/reject line by line; rollback via chat history). ([Product Hub](https://www.workato.com/product-hub/scaling-enterprise-connectivity-with-airo-connector-builder/))
- Design-from-PRD, not raw OpenAPI: a Front example contrasts a 246-operation CRUD wrapper with a five-action “Front (Support)” connector that omits delete/archive. ([Product Hub](https://www.workato.com/product-hub/scaling-enterprise-connectivity-with-airo-connector-builder/))
- Patch-and-validate against SDK structure and Ruby syntax; flag high-risk / destructive actions; diff against the previous release for breaking changes; save as draft, then release. Playbooks (“org rules applied to every connector”) are “coming soon.”
- Catalogue: official Product Hub says custom SDK work helped Workato grow to **more than 17,000 connectors**. Some 2026 review pages instead say **1,200+ pre-built** connectors on every edition. These are different cuts (all connectors vs pre-built). Prefer the official 17,000 figure for total, and treat 1,200+ as a third-party “pre-built” count unless Workato’s pricing page is re-checked. ([Product Hub](https://www.workato.com/product-hub/scaling-enterprise-connectivity-with-airo-connector-builder/), [AppsInsight 30 Nov 2026](https://appsinsight.co/apps/workato/))

### 5. User workflow

Official sequence ([docs](https://docs.workato.com/en/airo/build/custom-connectors), [Product Hub](https://www.workato.com/product-hub/scaling-enterprise-connectivity-with-airo-connector-builder/), [AIRO Connect](https://docs.workato.com/airo/mcp)):

1. Enable AIRO. Confirm Connector SDK privileges. Point AIRO Connect at the intended workspace and environment.
2. Supply API docs. In-app: upload OpenAPI, Postman, PDF, MD, or TXT, or paste if under 10,000 lines (AIRO in Workato cannot search the web). In an MCP client: include a docs URL; **verify** anything the client finds against official docs.
3. Use a **non-production account** or safe test data if the API can create, update, or delete. Never paste passwords, tokens, or client secrets into the prompt; define connection fields and store values in a Workato connection.
4. Describe the connector and first behaviour (title, actions, optional PRD). AIRO plans from the docs, loads app-specific guidance, and applies patches that must pass syntax and SDK structure checks.
5. Review the complete implementation in **Tools > Connector SDK**. Accept or reject inline diffs (in-app). AIRO flags high-risk actions and asks for manual testing. A passing validation does not replace API-specific review or runtime testing.
6. Test the connection (test block, typically a simple GET) and the actions/triggers in Workato.
7. Save a version, then **release**. A saved version is not live in recipes until released. AIRO diffs against the previous release for breaking changes. Share across workspaces or publish to the Workato Community.

**Hands-on (free tier, 1 Dec 2026).** Recording: `recordings/workato_walkthrough.mp4` (3m15s, **partial**). the trial workspace on `app.trial.workato.com`, badge **Free**. No payment details entered. Banner: “You have 30 days left in your AIRO free trial … until Dec 30, 2026. Upgrade to PRO to keep using AIRO after your trial ends.”

**Workflow seen.**
1. After a role question (Product selected), Home / Projects was empty. Nav includes AIRO (+ New chat), Enterprise MCP, Agent studio, Tools, Workspace admin, and Usage.
2. Tools → **Connector SDK** was available on this trial (`/custom_adapters`). “Create your first custom connector”; supported types include JSON, XML, URL-encoded, or multipart forms.
3. New-connector wizard starting points: **Get guided from a Workato template**, or **Import OpenAPI specification (BETA)**. The template path was used. After a details form, the UI showed “Generating connector code…”, then opened **Demo Sandbox Connector**.
4. Editor tabs: **Source code**, **Versions**, **Share**. The generated source was a Calendly-titled Connector SDK template (API-key / `X-Token` connection, with a commented OAuth2 sample). Right-hand **Test** console: connection name, API key field, Connect, and a Triggers list. A test connection was not completed (no secret entered).
5. Persistent warning: “Release your connector to use it in recipes,” with **Release latest version**. Versions listed Version 1, updated by the trial user, **Released on** blank. Share tab: “Release a version to share it.”
6. Also opened: Recipe lifecycle management (export/import manifests); Workspace admin (collaborators, environment roles, settings). AIRO custom-connector docs were opened; the in-app AIRO builder (accept/reject diffs in chat) was **not** exercised.

**Safeguards observed.** Explicit **release** gate: a saved version is not usable in recipes or shareable until released. Versions table records who updated a version and whether it was released. Test console keeps the API key in a connection field, not in the source. Workspace admin: Access control, environment roles (system roles Environment admin, Environment manager, Member). Settings sidebar showed General, Notifications, Workato AI, Tags, login methods, Error alerts, Network trace, Data retention, AWS IAM, and **no Audit log** item in that list (docs still describe `(via AIRO)` audit labels; they were not visible in this trial UI).

**Gated / paywalled.** AIRO trial is time-boxed to 30 days, then Pro. Docs on the same day: “Building custom connectors with **AIRO Connect** is available in all workspaces with AIRO enabled,” but “Building custom connectors with **AIRO in Workato** is available to select customers. Contact your Customer Success Representative to enable it in your workspace.” The path used here was Connector SDK + template, not the in-app AIRO builder. Accept/reject of AI diffs is documented (review and confirm); it was not seen in the product UI on this pass.

**Screenshots:** 23 files in `screens/workato/` (`screens/workato/01_signup_welcome_onboarding.webp` … `screens/workato/22_docs_airo_connector_workflow_scroll.webp`, including `screens/workato/10b_connector_name_typed.webp`). Key frames: `screens/workato/05_home_projects_trial_banner.webp`, `screens/workato/07_tools_menu_connector_sdk_env_lifecycle.webp`, `screens/workato/08_connector_sdk_landing.webp`, `screens/workato/09_new_connector_wizard_start_point.webp`, `screens/workato/11_generating_connector_code.webp`, `screens/workato/12_connector_editor_source_code_and_test_console.webp`, `screens/workato/14_versions_tab.webp`, `screens/workato/15_share_tab_release_required.webp`, `screens/workato/16_recipe_lifecycle_management_export_import.webp`, `screens/workato/17_workspace_admin_access_control_roles.webp`, `screens/workato/18_environment_roles.webp`, `screens/workato/19_workspace_settings_no_audit_log_listed.webp`, `screens/workato/21_docs_airo_custom_connectors_top.webp`, `screens/workato/22_docs_airo_connector_workflow_scroll.webp`.

### 6. Technology

- Connector SDK is a Ruby DSL (connection, actions, triggers, object definitions). ([Product Hub](https://www.workato.com/product-hub/scaling-enterprise-connectivity-with-airo-connector-builder/))
- AIRO is Workato’s agent; MCP server is **AIRO Connect**, usable from Claude Code, Claude Desktop, Cursor, ChatGPT, and Codex CLI. Auth is OAuth 2.0 (acts as the user) or API token (acts as workspace owner, environment-wide). ([AIRO Connect docs](https://docs.workato.com/airo/mcp))
- OpenAPI / Postman / PDF docs are supported inputs in-app. ([custom connector docs](https://docs.workato.com/en/airo/build/custom-connectors))
- Where code runs: connectors execute on Workato’s iPaaS (cloud recipes). The specific foundation model is **not public** in the pages fetched here.

### 7. Trust and safeguards

This is the strongest **enterprise checklist** in the set:

- Non-production account for destructive APIs.
- No secrets in prompts; values live in connection fields.
- Privilege-bounded: AIRO cannot exceed the Workato account’s Connector SDK permissions.
- Structural + syntax validation before save; human review of full source; runtime test before release.
- High-risk actions flagged (14 destructive deletes in the raw Front build).
- Draft vs released version; breaking-change diff; in-app rollback via chat history.
- Audit log labels AIRO Connect actions with `(via AIRO)`. ([AIRO Connect](https://docs.workato.com/airo/mcp))
- Warns if the MCP client is set to auto-approve tools without prompting.

Gap: in-app Builder is gated; safety quality therefore depends on which surface the customer can actually use. No SMAT-specific object model.

- **Hands-on, 1 Dec 2026:** the **release** gate and **Versions** tab were visible on a template-generated connector (“Release your connector to use it in recipes”). Accept/reject of AI changes is in the AIRO docs (review and confirm) but was not exercised: in-app AIRO connector building is still “select customers.” No audit-log item appeared in Workspace admin settings on this Free / AIRO trial.

### 8. Market and positioning

Enterprise iPaaS and governed AI agents. Connector Builder exists so recipes and Genies can reach more systems. It is not a users/usage/licence inventory product, and it is sold as part of Workato, not as a standalone builder.

### 9. Pricing and business numbers

| Item | Figure | Source |
|---|---|---|
| Pricing model | **Quote only.** Editions listed in 2026 recaps: Standard, Business MCP, Enterprise MCP, Workato ONE. No official list price. | [AppsInsight 30 Nov 2026](https://appsinsight.co/apps/workato/), Workato pricing page (contact sales) |
| Free / trial | Official docs and trial signup exist (“Start for free”; trial URL in the 1 Dec access note). Some third-party pricing pages say “no free plan.” They appear to describe paid editions. Do not invent a credit amount here beyond what Workato currently prints on the pricing page. | [docs](https://docs.workato.com/en/airo/build/custom-connectors), [trial signup](https://app.trial.workato.com/users/sign_up_trial) |
| Funding | Last priced round: **$200M Series E at $5.7B**, Nov 2021. Total raised about **$415 to 441M** (databases disagree slightly). | [TrueUp](https://www.trueup.io/co/workato), TechCrunch via landscape note |
| Valuation | Last official priced **$5.7B** (Nov 2021). Secondary marks are lower and **not official**. | same |
| Headcount | Conflicts: TrueUp **~1,100**; LeadWave **833**; one 2026 recap **1,348** | landscape note |
| Connectors | Official: **17,000+**. Third-party “pre-built” count: **1,200+**. | [Product Hub](https://www.workato.com/product-hub/scaling-enterprise-connectivity-with-airo-connector-builder/), [AppsInsight](https://appsinsight.co/apps/workato/) |
| G2 | **4.7 / 5**, **860** reviews on the Workato seller page (a May 2026 recap cited 751+) | [G2 seller](https://www.g2.com/sellers/workato) |
| GitHub | Not a meaningful public-star product | not listed |

### 10. Strengths (what to borrow)

- The written safeguard checklist: non-prod account, no secrets in prompts, review before release.
- Build around a **PRD / business process**, not a raw OpenAPI dump. Omit destructive actions by default.
- Patch validation, risk flags, draft-vs-release, breaking-change diffs, and rollback.
- Audit attribution for agent actions.

### 11. Weaknesses and user complaints

- In-app Connector Builder is **select-customer** only; Free/trial users may be limited to docs or MCP. ([docs](https://docs.workato.com/en/airo/build/custom-connectors))
- Pricing is opaque. Review and pricing sites repeatedly flag “contact sales” as buyer friction. ([AppsInsight](https://appsinsight.co/apps/workato/), [TechHarry review](https://www.techharry.com/2026/11/workato-review-workflow-automation.html))
- Platform is recipe/agent automation. It will not become a system of record for licence utilisation.
- API-token MCP connections act as the workspace owner with environment-wide AIRO tool access, a foot-gun the docs themselves warn about. ([AIRO Connect](https://docs.workato.com/airo/mcp))

### 12. Lesson for CloudEagle

Adopt Workato’s enterprise language almost verbatim: non-prod credentials, no secrets in prompts, review the SDK, flag destructive operations, and require an explicit release, and add a PRD step so the connector is scoped to users, usage, and licences, not a raw API wrapper.


## 5. Ampersand (Andi)

### 1. Snapshot

| | |
|---|---|
| **Product** | Ampersand integration infrastructure, plus **Andi**, an AI integration agent (**beta**) |
| **Company** | Ampersand (ampersand.ai / withampersand.com) |
| **Launch** | Product launch post **1 October 2024**. **Andi** announced in beta with the **$15M Series A on 6 October 2026**. |
| **Pitch** | Define integrations in `amp.yaml`; the runtime handles auth, retries, backfills, and monitoring. Andi implements and maintains them against that deterministic harness, rather than emitting one-off code. |

Sources: [Series A blog](https://www.ampersand.ai/blog/series-a-integration-infrastructure-for-enterprise-agents), [quickstart](https://docs.ampersand.ai/quickstart).

### 2. Target users and buyer

**Users:** engineers at B2B / AI-agent companies who must connect their product to each customer’s Salesforce, NetSuite, or similar system of record.  
**Buyer:** CTOs and heads of engineering at those product companies, not IT admins building a company-internal SaaS inventory.

Source: [Series A blog](https://www.ampersand.ai/blog/series-a-integration-infrastructure-for-enterprise-agents).

### 3. Problem it solves

“Tripartite drift”: the provider API, the vendor’s integration code, and the customer’s customised Salesforce/NetSuite all change independently. Every customer becomes a new implementation (the post cites 1 to 2 months to understand one customer’s Salesforce). Unified or shallow connectors are not deep enough for systems of record that agents must **write back** to.

Source: [Series A blog](https://www.ampersand.ai/blog/series-a-integration-infrastructure-for-enterprise-agents).

### 4. Solution and core features

- Five primitives: **Read, Subscribe, Search, Write, Proxy**. ([Series A](https://www.ampersand.ai/blog/series-a-integration-infrastructure-for-enterprise-agents))
- Integrations declared in `amp.yaml` (objects, required/optional fields, customer-mapped fields, schedules, backfill). Deploy with the `amp` CLI. ([quickstart](https://docs.ampersand.ai/quickstart))
- Runtime: managed auth, token refresh, retries, backfills, monitoring, per-customer installs.
- Embeddable install UI (`InstallIntegration` in React).
- Separate **projects** for development and production. ([quickstart](https://docs.ampersand.ai/quickstart))
- **Andi (beta):** an AI agent that implements and maintains integrations against Ampersand’s infrastructure, configuration, observability, and validation: “not one-off integration code.” ([Series A](https://www.ampersand.ai/blog/series-a-integration-infrastructure-for-enterprise-agents))
- Coding-agent / MCP setup is documented; a dedicated public Andi product guide was **not found** in this pass (Andi remains a blog/beta description). ([use with AI IDE](https://docs.ampersand.ai/use-with-ai-ide))

### 5. User workflow

From the public quickstart (Salesforce example), which is the documented path; Andi’s own click-path is not fully documented publicly:

1. Sign up (docs: create an account for free). Create an org and a **project** (use separate projects for dev and production). ([quickstart](https://docs.ampersand.ai/quickstart), [signup](https://dashboard.withampersand.com/sign-up))
2. Create a provider app (for example a Salesforce Connected App) and store the client ID and secret in the Ampersand dashboard, not in source.
3. Create a destination (e.g. a webhook) for reads.
4. Author `amp.yaml`: provider, Read objects and fields, Write objects, schedule, backfill, customer-mappable fields.
5. `amp login` then `amp deploy <folder> --project=...`.
6. Embed the install UI so each customer authenticates and maps fields.
7. Operate via dashboard logs and notifications. Andi (beta, Growth plan and above per pricing) is intended to help implement and maintain this configuration over time. Exact in-product steps **not public** in a product guide.

**Hands-on (free tier, 1 Dec 2026).** Recording: `recordings/ampersand_walkthrough.mp4` (source 6m40s; published walkthrough 6m26s after trimming a leftover opener). Google sign-up; no payment details entered. Claim-domain step offered the trial user’s email domain with **Skip for now**, so the domain claim was skipped.

**Workflow seen.**
1. Onboarding: create org, skip domain claim, create a project. Project name `the trial project`. Docs later recommend at least two projects (dev and prod); only this one was created.
2. Project nav: Customers, Integrations, Project settings, API keys, JWT keys, Provider apps, Destinations, Notifications, **Ask Andi**, plus org Projects / Org settings / Users.
3. Integrations was empty (“Time to deploy your first integration”), with a Salesforce demo video and a quickstart link, consistent with a CLI / `amp.yaml` deploy, not an in-browser builder.
4. **Ask Andi** (`…/andi`): “Ask for a connector” / “Which system do you want to integrate with?” Composer “Message Andi…”, plus suggested prompts (request a new connector; “What would my amp.yaml look like to read Notion pages?”; Salesforce custom objects; HubSpot read/write). Sidebar: “Couldn’t load your chats. Refresh to try again.” Chats “are recorded to improve the service.” No connector was generated in this session.
5. Provider apps: create dialog for Provider, **Client ID**, **Client secret**, with copy that this is only for OAuth (or when the provider guide requires it) and **not** to reuse the same app across projects. Nothing was saved.
6. API keys and JWT keys pages were empty (create actions available). Destinations and Customers/Installations were opened empty. Users: the trial user, Active, joined 1 Dec 2026; invite dialog exists. Docs opened: Use with AI IDE, Quickstart, and **Dev and prod environments**.

**Safeguards observed.** Provider secrets are entered in the dashboard, not in `amp.yaml`. Docs: create **separate dev and prod projects**, deploy the same `amp.yaml` with `amp deploy … --project=…`, and do not reuse a Provider App across projects (OAuth tokens can be invalidated). Invite-user and org settings are present. Andi was reachable on this free sign-up (the public pricing page in the earlier research had placed Andi on Growth+; that plan gate was not shown on the Ask Andi screen itself).

**Gated / paywalled.** No in-product paywall was hit during this tour. First integration still requires a local/CLI deploy. Andi was opened but not run to a finished connector. Domain claim was skipped.

**Screenshots:** 28 files in `screens/ampersand/` (`screens/ampersand/01_signup_page.png` to `screens/ampersand/12_after_project.png`, then `screens/ampersand/14_integrations.png` to `screens/ampersand/29_docs_dev_and_prod_environments.png`; no `13_`). Key frames: `screens/ampersand/09_claim_domain_skip_offered.png`, `screens/ampersand/11_create_project_filled.png`, `screens/ampersand/14_integrations.png`, `screens/ampersand/15_ask_andi.png`, `screens/ampersand/17_provider_app_create_dialog.png`, `screens/ampersand/18_api_keys.png`, `screens/ampersand/24_org_users_team.png`, `screens/ampersand/27_docs_use_with_ai_ide.png`, `screens/ampersand/28_docs_quickstart.png`, `screens/ampersand/29_docs_dev_and_prod_environments.png`.

### 6. Technology

- Config-as-code: `amp.yaml` (specVersion 1.0.0). CLI deploy. React embed SDK (`@amp-labs/react`). ([quickstart](https://docs.ampersand.ai/quickstart))
- AI: Andi is Ampersand’s own agent, in beta. Builder and docs MCP servers exist for coding agents. ([use with AI IDE](https://docs.ampersand.ai/use-with-ai-ide), [Series A](https://www.ampersand.ai/blog/series-a-integration-infrastructure-for-enterprise-agents))
- Underlying model for Andi: **not public**.
- Where code runs: Ampersand-managed infrastructure by default; Enterprise adds BYOC and self-hosted options, plus EU residency. ([pricing](https://www.ampersand.ai/pricing))

### 7. Trust and safeguards

- Secrets for provider apps live in the dashboard, not in `amp.yaml`.
- Dev and production are **separate projects**.
- Deterministic runtime (auth, retries, rate limits, backfills, logs) rather than generated one-off scripts. This is the core trust thesis. ([Series A](https://www.ampersand.ai/blog/series-a-integration-infrastructure-for-enterprise-agents))
- Enterprise: BYOC / self-host, EU residency, hands-on validation and launch.
- Gap: Andi is beta; public docs do not yet spell out approval gates, evaluation scores, or a kill switch the way Fivetran and Workato do. Dashboard logs and notifications are the documented observability.
- **Hands-on, 1 Dec 2026:** org + project onboarding, with docs still recommending **separate dev and prod projects** and not reusing a Provider App across them. Client ID/secret stay in the dashboard create-app dialog. Andi opened on this free account but was not run through to a generated `amp.yaml`.

### 8. Market and positioning

Deep integration infrastructure for **product companies and enterprise agents** that must sit on CRM/ERP systems of record. Competes more with embedded iPaaS and unified APIs on depth, not with SaaS-management catalogues. Named customers in the Series A post: 11x, Orb, Square, and other high-growth startups.

### 9. Pricing and business numbers

| Item | Figure | Source |
|---|---|---|
| Pricing model | Quote, by **Ampersand actions** (Read, Write, Subscribe, Search, Proxy). Plans: Startups, Growth, Enterprise. No public dollar amounts. | [ampersand.ai/pricing](https://www.ampersand.ai/pricing) |
| Andi | Listed under **Growth** (“Andi, your dedicated AI integration expert”) and above | same |
| Signup | Free self-serve account to start building | [docs](https://docs.ampersand.ai/quickstart), [sign-up](https://dashboard.withampersand.com/sign-up) |
| Funding | **$15M Series A** led by Bessemer, 6 Oct 2026; **$20M** total raised | [Series A blog](https://www.ampersand.ai/blog/series-a-integration-infrastructure-for-enterprise-agents) |
| Valuation, employees, customer count | **not public** (customers named, not counted) | same |
| GitHub / G2 | No meaningful public star count or G2 rating found in this pass | not listed |

### 10. Strengths (what to borrow)

- **AI on a deterministic harness**, not raw codegen, the single most important architectural idea for a safe builder.
- Config (`amp.yaml`) as the reviewable artefact; runtime owns auth, retries, and monitoring.
- Explicit dev vs production projects.
- Customer-specific field mapping as a first-class config concern (useful later for messy licence and usage fields).

### 11. Weaknesses and user complaints

- Public end-user reviews are scarce, so complaint themes are thin; absence of G2 is itself a maturity signal.
- Andi is beta, and a dedicated product guide was not found, so it is harder to evaluate the AI path than Airbyte, Fivetran, dltHub, or Workato.
- Pricing is opaque and aimed at product companies, not IT buyers.
- Depth is CRM/ERP for **their** customers, not users/usage/licence inventory for an IT estate.
- Requires engineers and a CLI/YAML workflow.

### 12. Lesson for CloudEagle

Do not let the model emit one-off scripts against live tenants; have it fill a reviewable config and run inside a deterministic, observable harness with separate dev and production.


## 6. Merge (short)

### 1. Snapshot

**Merge** (merge.dev) is a **unified API** plus **Agent Handler**. Integrate once, get a normalised schema across HRIS, ATS, CRM, accounting, ticketing, file storage, knowledge, and chat. Founded 2020. One-line pitch: add a category of integrations through a single API; Merge maintains the connectors. It does not generate a new one from arbitrary docs. Sources: [merge.dev](https://www.merge.dev/pricing), [G2 product page, updated 27 Nov 2026](https://www.g2.com/products/merge-unified/reviews), [docs](https://docs.merge.dev/home.md).

### 2. Target users and buyer

Developers and product teams at B2B SaaS and AI companies who must offer “we integrate with your HRIS/ATS/CRM.” Buyer is a product or engineering leader, not an IT admin building an internal CMDB.

### 4. Solution and core features

Unified Common Models; Merge Link for auth; pagination, rate limits, and connector maintenance on Merge’s side. **Agent Handler** adds 190+ agent connectors with OAuth, tool packs, a security gateway (redaction / guardrails), and audit trails (docs floor recorded 30 Nov 2026). Passthrough / remote data for fields outside the common model. ([Agent Handler](https://docs.merge.dev/merge-agent-handler/how-it-works), [Unified quickstart](https://docs.merge.dev/merge-unified/quickstart))

Connector-count conflict: landscape note cites docs (Aug 2026) at **260+** Unified integrations and **190+** Agent Handler connectors; the G2 blurb (27 Nov 2026) says **“over 220 integrations.”** Prefer the docs figures until re-verified on docs.merge.dev.

### 8. Market and positioning

Category unified API. Adjacent to the assignment (auth, scopes, audit) but a different job: Merge will not paste Calendly docs and emit a licence-usage connector.

### 9. Pricing and business numbers

Launch plan: first **3** production Linked Accounts free, then **$650/month** for up to **10**, then **$65** per additional Linked Account; Professional and Enterprise are contract-based (custom fields, field-level scopes, sandboxes, audit trail). ([pricing](https://www.merge.dev/pricing)). Funding **$75M**; last public valuation **$317M** (2023, [Sacra](https://sacra.com/c/merge/)). PitchBook employees **176**. Sacra earlier cited 2,500 customers (historical; current count **not public**). G2: **4.7 / 5** from **253** reviews ([G2](https://www.g2.com/products/merge-unified/reviews)).

### 10. Strengths (what to borrow)

Common Models (a SMAT equivalent would be users, usage, licences, entitlements); scoped OAuth; field-level data minimisation; Agent Handler’s redaction, guardrails, and audit trail; developer sandboxes on higher plans.

### 11. Weaknesses and user complaints

G2 FAQ themes: users want **broader coverage**, richer custom mapping, and better logging / troubleshooting; some slower support. ([G2](https://www.g2.com/products/merge-unified/reviews)). Unified APIs are shallow on long-tail and custom objects by design. Does not generate connectors from docs. Launch pricing can jump once a product leaves the three free accounts.

### 12. Lesson for CloudEagle

Borrow Merge’s common model, scoped OAuth, redaction, and audit log, not its “we maintain a fixed catalogue” shape.

---

## 7. Nango

### 1. Snapshot

**Nango** is an open-source plus commercial **integration layer for AI agents and products**: managed auth, tools, syncs, and webhooks across a large API catalogue. Founded 2022. Pitch: connect agents and apps to 1,500+ APIs with pre-built tools, or write custom ones. Sources: [nango.dev/pricing](https://nango.dev/pricing), [GitHub](https://github.com/NangoHQ/nango), [intro](https://nango.dev/docs/getting-started/intro-to-nango).

### 2. Target users and buyer

Product engineers embedding integrations or agent tool-calling in their own SaaS. Buyer is a product/engineering lead. Not an IT-admin SMAT buyer.

### 4. Solution and core features

Official pricing page (fetched 1 Dec 2026): auth with **1,500+** APIs and MCPs; **27,000+** pre-built tools, triggers, and syncs; custom tools; real-time webhooks; embeddable auth UI; logs; SOC 2 Type II. Isolated environments (dev / staging / prod). Self-hosting is an Enterprise feature; the core repo is Elastic License 2.0. Custom tools are code-first (extend templates), not a docs-URL builder. ([pricing](https://nango.dev/pricing), [customize tools](https://nango.dev/docs/guides/tools/customize-tools)). Note: the GitHub tagline recorded on 30 Nov 2026 said **1,600+** APIs. Prefer the live pricing page’s 1,500+ / 27,000+ wording, and record the conflict.


### 5. User workflow (hands-on)

**Hands-on (free tier, 1 Dec 2026).** Recording: `recordings/nango_walkthrough.mp4` (source 5m54s; published walkthrough 5m39s after trimming a leftover opener). Google sign-up (basic profile consent) and a short “how did you hear about us” step. No payment details entered. Plan in Billing: **Free**.

**Workflow seen.**
1. Getting started (env **dev**): “Explore integrations” and “Browse all 1,579 APIs” (a later frame of the same control showed 1,570). “Add Nango to your agent”: copy a prompt, copy an API key.
2. Environment switcher lists **dev** and **prod**. “+ Create environment” is blocked: “Max number of environments reached. Upgrade for more.”
3. Catalog search for Calendly opened a first-party page: OAuth 2, Instant setup, Productivity; **18 tools** and **6 syncs**. Instant setup: “Use Nango’s OAuth app and skip Calendly’s developer app review. You can switch to your own app any time.”
4. **Add integration** created a `calendly` integration. Functions lists the catalogue tools. **+ Add → Build custom**: “Bring your own code or leverage AI agents to build for your use case.” Docs describe three paths: use the template catalogue, build locally with the CLI, or build with the Functions API (`npx skills add NangoHQ/skills -s building-nango-functions`).
5. Settings for that integration: webhook forwarding on; **Client ID** and **Client secret** masked and labelled **Nango-managed**; scopes listed and labelled Nango-managed. Actions: Add test connection, Test run, Try in Playground. A live Calendly OAuth connection was not completed. Connections stayed empty. Logs and Metrics were empty (“logs older than 15 days are automatically cleared”).
6. Environment settings: General; API keys (a default **Full access** key, 38 scopes); Auth / callback / Connect UI; Webhooks (signing key masked, with Rotate key); Functions env vars; Telemetry. Team settings and Billing were opened.

**Safeguards observed.** Isolated **dev** and **prod** environments from the first screen. OAuth client secrets and the webhook signing key are masked in the UI (Nango-managed credentials for instant setup). Logs page with filters (status, type, integration, connection, script, agent session). Scoped API keys. “Danger zone” on the integration settings page.

**Gated / paywalled.** Free plan, as shown: **$0/mo**, hard-capped **10 connections**, **10h** compute, **10 GB** transfer, 1,300+ API auth, pre-built tools, logs; usage was 0 of each cap. Pay-as-you-go $50/mo and Enterprise (self-host, SCIM, audit trail, SLA) are upgrade paths. A third environment requires an upgrade. No card was collected.

**Screenshots:** 26 files in `screens/nango/` (`screens/nango/01_signup_page.png` … `screens/nango/26_billing_usage_free_plan.png`). Key frames: `screens/nango/05_getting_started_dashboard.png`, `screens/nango/06_environment_switcher_dev_prod.png`, `screens/nango/09_catalog_search_calendly.png`, `screens/nango/10_calendly_catalog_page_tools.png`, `screens/nango/11_calendly_catalog_syncs.png`, `screens/nango/13_add_function_build_custom_menu.png`, `screens/nango/14_docs_functions_guide_three_ways.png`, `screens/nango/15_calendly_setup_settings_oauth_masked.png`, `screens/nango/17_logs.png`, `screens/nango/21_env_api_keys_scoped.png`, `screens/nango/22_env_webhooks_signing_key_masked.png`, `screens/nango/26_billing_usage_free_plan.png`.

### 8. Market and positioning

Agent/product integration infrastructure, alongside Composio, Paragon, and unified APIs. Catalogue-plus-auth, not docs-to-connector.

### 9. Pricing and business numbers

**Free:** $0, hard-capped **10** connections, **10** compute hours/month, **10 GB**/month. **Pay-as-you-go:** **$50**/month (includes $50 credits), then **$0.29**/connection, **$0.72**/compute hour, **$0.50**/GB egress. **Enterprise:** custom, self-host, MSA/SLA, volume discounts (docs say connections can be as low as $0.01 at scale). Growth add-on **$450**/month. ([pricing](https://nango.dev/pricing)). PitchBook: **18 employees**, latest deal **$7.5M seed**; valuation **not public**. GitHub: **13,354** stars on 30 Nov 2026, ELv2 (`NangoHQ/nango`). Public G2 rating: **not found** in this pass.

### 10. Strengths (what to borrow)

Managed OAuth and token refresh; **isolated environments** for test-then-promote; logs, metrics, and (on higher plans) audit trail, RBAC, and spend alerts; a large API catalogue as a complement, not a substitute, for generated connectors.

**Hands-on, 1 Dec 2026:** dev and prod were present from sign-up (a third env is paywalled). Calendly instant-setup credentials and the webhook signing key were masked (Nango-managed). Logs page exists on the free plan (empty in this trial; 15-day retention noted). Free caps: 10 connections / 10h / 10 GB.

### 11. Weaknesses and user complaints

Independent review-site volume is low. Product limits vs the assignment: no paste-docs builder; custom work is code-first; self-host is gated; no EU cloud (BYOC on Enterprise only), per the pricing FAQ. Not a users/usage/licence model.

### 12. Lesson for CloudEagle

Reuse Nango’s isolated dev / staging / prod environments and managed OAuth patterns, and do not confuse a large tool catalogue with a generated SMAT connector.

---

## 8. Zylo (short)

### 1. Snapshot

**Zylo** is an enterprise **SaaS management platform** for software and AI spend. Direct integrations, file import, Usage Connect, an Enterprise API, and an MCP server. **Clarity AI** (GA, October 2026) is agentic SaaS management, not a connector generator. Pitch: discover and optimise SaaS, cloud, and AI spend with deep usage and consumption data. Source: [integrations blog, 16 Sep 2026](https://zylo.com/blog/does-zylo-work-with-your-tech-stack), [G2](https://www.g2.com/products/zylo/reviews), [Clarity AI](https://zylo.com/news/zylo-agentic-saas-management).

### 2. Target users and buyer

IT, procurement, SAM, and FinOps at mid-market and enterprise (G2: strongest in 51 to 1,000 and 1,000+ employee firms). Named customers on G2’s product copy include AbbVie, Adobe, Atlassian, Hyatt, Intuit, Salesforce, and The Home Depot. Buyer is a CIO / CPO / Head of SAM, the same buyer CloudEagle wants.

### 4. Solution and core features

Five connection methods. As of 16 Sep 2026: **61 bespoke direct integrations** (licence usage and, for usage-priced tools, cost consumption). **Usage Connect** plus **Zybrary (30,000+ apps)** covers the long tail via admin reports / S3. SSO is a **usage proxy only**. Zylo says this plainly, and calls it the least reliable method across the category. MCP exposes Zylo data to assistants. No public AI connector builder. ([blog](https://zylo.com/blog/does-zylo-work-with-your-tech-stack))

### 8. Market and positioning

Direct SMAT competitor. Positions on **data depth over connector count**. Still hand-builds (or curates) direct APIs. 2026 SMAT market is consolidating around it (Productiv shut down; Torii joining Freshworks; Vendr into Vertice).

### 9. Pricing and business numbers

Pricing is **demo or quote only**, with no public rate card found. ([book a demo](https://zylo.com/book-a-demo)). Funding: **$72.1M** raised, including **$31.5M Series C** (Nov 2022). ([CB Insights](https://www.cbinsights.com/company/zylo), [PR](https://www.prnewswire.com/news-releases/zylo-secures-31-5m-series-c-to-help-companies-reduce-saas-costs-and-operationalize-renewals-301688319.html)). Valuation **not public**. PitchBook employees **164** (other databases disagree). Direct integrations **61** (16 Sep 2026). G2: **4.7 / 5** from **53** reviews, last updated 4 Nov 2026. ([G2](https://www.g2.com/products/zylo/reviews)).

### 10. Strengths (what to borrow)

Honesty about data depth: licence usage vs consumption vs SSO-as-proxy. A generated CloudEagle connector must clear this bar, not just “the app exists.” Consumption integrations for AI spend are the 2026 must-have. MCP as a way to query the inventory, not to bypass governance.

### 11. Weaknesses and user complaints

G2 FAQ: most common go-live is **1 to 3 months**; users ask for **broader direct integrations**, more flexible reporting, and some report difficult onboarding or contract interactions. ([G2](https://www.g2.com/products/zylo/reviews)). Structurally, **61** direct APIs cannot cover a modern estate; the long tail leans on files and SSO. No AI docs-to-connector product. Access is demo-only.

### 12. Lesson for CloudEagle

Compete on coverage *and* documented data depth: an AI builder is how to grow past 61 hand-built APIs without slipping to SSO-proxy quality.

---

## 9. Zluri (short)

### 1. Snapshot

**Zluri** is **SaaS management plus identity governance**. Help centre: “nearly **300** integrations.” Acquired by Infotech, announced 14 Oct 2026 and completed around 27 Oct 2026; Zluri said it continues as a standalone division. Pitch: discover every app, govern access, and manage SaaS spend. Sources: [acquisition blog](https://www.zluri.com/blog/infotech-acquires-bengaluru-based-zluri-to-expand-saas-management-and-identity-governance-capabilities), [integrations list](https://help.zluri.com/docs/zluri-integrations-list), [G2](https://www.g2.com/products/zluri/reviews).

### 2. Target users and buyer

IT, security, and identity teams, typically mid-market (a 2026 review describes a 500 to 10,000 employee band). Buyer sits in IT/security, with finance on spend. Same competitive set as CloudEagle, with a stronger IGA slant.

### 4. Solution and core features

Discovery via multiple methods (SSO/IdP, finance, direct integrations, browser extensions, CASB, MDM, HRIS, directories). Help centre: nearly **300** integrations; a mid-2026 secondary review also cites a large app library and an iPaaS path for the rest. Access reviews, lifecycle automation, licence optimisation, NHI / AI-app visibility. **No** evidence of an AI docs-to-connector builder. Signup is invite- or demo-based. ([help: integrations overview](https://help.zluri.com/docs/integrations-overview), [catalogue](https://www.zluri.com/catalog), [Siit review, facts verified Aug 2026](https://www.siit.io/tools/trending/zluri-review))

### 8. Market and positioning

Closest SMAT peer on catalogue size (nearly 300 vs CloudEagle’s 500+). Now owned by a research/advisory firm, which is a positioning contrast for an independent CloudEagle. Still hand-built / curated connectors.

### 9. Pricing and business numbers

**No public rate card or self-serve trial** found (Siit, Aug 2026, same conclusion). Deal value **not public**. Pre-deal funding total is **not stated in a primary source fetched here** (do not treat secondary database totals as confirmed). PitchBook: **223** employees at acquisition. G2: **4.6 / 5** from **177** reviews (Nov 2026). ([G2](https://www.g2.com/products/zluri/reviews), [acquisition](https://www.zluri.com/blog/infotech-acquires-bengaluru-based-zluri-to-expand-saas-management-and-identity-governance-capabilities)).

### 10. Strengths (what to borrow)

Multi-method discovery (direct API is only one signal). Identity + spend in one platform. CloudEagle’s CMDB story should include human and non-human identities. High G2 volume relative to Zylo.

### 11. Weaknesses and user complaints

Secondary review (Aug 2026): no published price, no free trial, module add-ons can escalate a quote; browser/desktop discovery agents have coverage gaps. ([Siit](https://www.siit.io/tools/trending/zluri-review)). No AI connector generator. New ownership may worry buyers who just watched Productiv disappear. This is a market context point, not a proven Zluri product defect. Access is not self-serve.

### 12. Lesson for CloudEagle

Zluri shows the ceiling of a hand-built ~300-connector catalogue plus discovery tricks; an AI builder, plus independence, is a credible contrast if the generated data is as trustworthy as a direct integration.


## 13. Side-by-side summary

Ratings and stars are as of the dates in the sources (G2 pages fetched 1 Dec 2026; GitHub stars 30 Nov 2026). “n/a” means the cut does not apply. “Partial” means the capability exists in a limited or developer-only form.

| | Airbyte Builder + AI | Fivetran SDK + AI | dltHub AI Harness | Workato AIRO connectors | Ampersand + Andi | Merge | Nango | Zylo | Zluri |
|---|---|---|---|---|---|---|---|---|---|
| **Category** | ELT builder | ELT SDK | ELT harness | Enterprise iPaaS | Embedded / agent integrations | Unified API | Agent/product integrations | SMAT | SMAT + IGA |
| **Input** | Docs URL or OpenAPI | Natural language + optional samples | Docs via agent skills | Docs upload / URL + PRD | `amp.yaml` + (beta) Andi | Catalogue only | Catalogue or custom code | Hand-built + files/SSO | Hand-built + discovery |
| **Output** | YAML source connector | Python source connector | `dlt` REST pipeline | Ruby Connector SDK | Config on a managed runtime | Normalised Common Models | Auth, tools, syncs | Licence / usage records | Users, access, spend |
| **Users / usage / licences** | No | No | No | No | No | No (HR/ATS/CRM etc.) | No | **Yes** (depth varies; 61 direct APIs) | **Yes** (~300 integrations) |
| **IT-admin UI** | Low-code, still technical | No (coding agent) | No (coding agent) | iPaaS specialists; in-app gated | No (engineers) | Developer | Developer | **Yes** | **Yes** |
| **Secrets out of chat** | Encrypted inputs | Separate terminal | MCP; no read of `secrets.toml` | Connection fields; docs forbid prompt secrets | Dashboard, not yaml | Merge Link / vaulted auth | Managed auth | Vendor-managed | Vendor-managed |
| **Sandbox / limited first run** | Test panel (hits real API) | Local test; deploy starts paused | `dev_mode` + `.add_limit(1)` | Non-prod account required by docs | Separate dev/prod projects | Dev sandboxes on paid plans | Isolated envs | Demo tenant | Demo / invite |
| **Human review / promotion gate** | Review + test + publish | Scored REQUIRED issues; paused deploy | Validate-data checklist | Diffs, risk flags, explicit release | Review config; Andi gates **not fully public** | Merge maintains connectors | Env promotion | n/a (vendor-built) | n/a (vendor-built) |
| **Docs-drift / freshness alerts** | Not found as a first-class Builder feature | Not found for custom SDK | Background agents on paid runtime (maintenance, not specifically “docs changed”) | Not found as docs-crawl alerts | Andi “maintain as things change” (beta, thesis) | Merge maintains catalogue | Nango maintains catalogue | Vendor maintains 61 APIs | Vendor maintains ~300 |
| **Kill switch / rollback** | Unpublish / stop sync (platform-level, not a dedicated builder kill switch) | Pause connection | Stop / undeploy pipeline | Chat-history rollback; unrelease | Logs; project isolation | Disconnect Linked Account | Disable connection / env | Vendor ops | Vendor ops |
| **Public AI docs→connector?** | **Yes** (beta) | **Yes** (developer plugins) | **Yes** | **Yes** (MCP; in-app gated) | **Partial** (Andi beta) | No | No | No | No |
| **Self-serve to try** | 14-day Cloud trial, no card; OSS. Builder may be offline on Cloud. | 14-day trial; SDK local | OSS + 14-day hosted, $30 credits, no card | Free/trial signup; in-app builder may be gated | Free signup | 3 Linked Accounts free | Free tier | Demo only | Invite / demo only |
| **Pricing (public)** | Core free; Standard from $20/mo; Plus from $189/mo | Free MAR cap; then usage (examples ~$16 to $425/connector/mo) | OSS free; hosted $10/hour | Quote only | Quote, by actions | $650/mo Launch after 3 free | Free; then $50/mo + usage | Quote only | Quote only |
| **Funding / valuation** | $181M / val. not public | $853M / last $5.6B (2021) | $14.2M listed by CB Insights (unconfirmed vs press release) | ~$415 to 441M / last $5.7B (2021) | $20M / val. not public | $75M / $317M (2023) | $7.5M seed / val. not public | $72.1M / val. not public | Deal value not public |
| **Scale marker** | 700+ connectors; 22.5k GH stars; G2 4.4/80 | 700+ connectors; G2 4.3/857 | 6.2k GH stars; 11k+ Context sources | 17k+ connectors (official); G2 4.7/860 | Customers named, not counted | 260+ / 190+ (docs floor); G2 4.7/253 | 1,500+ APIs; 13.4k GH stars | 61 direct APIs; G2 4.7/53 | ~300 integrations; G2 4.6/177 |

### What hands-on use showed

Free-tier walkthroughs on **1 December 2026** (Google sign-up, no payment details). Recordings: `recordings/fivetran_walkthrough.mp4` (source 6m37s, published 6m21s), `workato_walkthrough.mp4` (3m15s, partial), `ampersand_walkthrough.mp4` (source 6m40s, published 6m26s), `nango_walkthrough.mp4` (source 5m54s, published 5m39s), `airbyte_walkthrough.mp4` (source 7m43s, published 7m27s), `dlthub_walkthrough.mp4` (source 4m52s, published 4m39s). Published walkthroughs are trimmed to the first real product scene.

- **The “paste docs, get a connector” path is rarely self-serve end-to-end.** Airbyte’s Builder returned HTTP 403 during a documented Cloud outage. Fivetran’s AI Connector Agent stopped at an incomplete destination (AI terms not reached). Workato’s in-app AIRO builder is still “select customers”; the trial path was Connector SDK + a template (Calendly-titled). Ampersand’s Andi opened but the first integration is still a CLI/`amp.yaml` deploy. dltHub’s harness is local (`uvx dlthub-init` and skills); the web app only deploys what you built locally, and finishing onboarding means an irreversible data-region choice (left unset). Nango is catalogue-first (Calendly was one click, with Nango-managed OAuth), not a docs-to-connector builder.
- **The best safeguards showed up as product defaults, not just docs.** Fivetran: new SDK connections **paused by default**, plus documented REQUIRED checks before deploy. Workato: **Versions** + “release to use in recipes.” Nango: **dev/prod** from sign-up, masked secrets, a logs page. Ampersand: docs-level **separate dev and prod projects**, secrets in the dashboard. dltHub: secrets hidden from the AI, limited first run, validate-data checklist, secret env vars saved explicitly, alerts off by default.
- **Trials generally did not ask for a card** (Airbyte trial starts after the first successful sync; Fivetran after the initial sync; Workato 30-day AIRO trial until 30 Dec 2026; dltHub 14 days / $30 credits; Nango hard-capped Free; Ampersand free sign-up). What *is* gated is often the AI surface, a third environment, or a destination you must finish first. Airbyte User Groups was reported as licence-gated; the saved shot is a mis-capture, and an unsaved page showed a load error, not an upgrade CTA.
- **Governance holes remain.** No Airbyte audit-log page in the trial UI; Workato’s audit log was not in the settings nav either. Airbyte’s outage plus the public Builder RCE advisory is the practical warning: a connector builder is an attack surface. None of these tools produce a users / usage / licence connector, and none package sandbox → mapping approval → code approval → production + kill switch as one admin path.

---

## 14. Problems in the market

These are gaps that **no player in this set solves well**, including the closest AI builders and the SMAT incumbents.

1. **Users, usage, and licence connectors are still hand-built.** Airbyte, Fivetran, dltHub, Workato, and Ampersand will help you talk to an API. None of them produce a reviewable connector whose job is “list users, measure usage, and explain licences and entitlements.” Zylo (61 direct APIs), Zluri (~300), Flexera/Snow (26 official SaaS connectors in the earlier landscape note), and CloudEagle (500+) still grow those catalogues with engineers, then stretch coverage with SSO, file drops, or browser/finance discovery. SSO is a **usage proxy**, as Zylo itself says.

2. **The builder UX is built for developers, not IT admins.** Fivetran, dltHub, Ampersand, and Workato’s MCP path all assume a coding agent or an SDK. Airbyte is the only low-code form, and even that expects someone who can debug pagination and YAML. The CloudEagle buyer, IT and procurement, cannot be asked to run Claude Code.

3. **Governance is uneven, and the builder itself can be dangerous.** dltHub’s secret hygiene (values hidden from the AI, limited first run, validation), Fivetran’s scored REQUIRED checks and paused-by-default deploy, Workato’s accept/reject-then-release-and-versions gate, Nango’s dev/prod environments with masked secrets and logs, and Ampersand’s separate dev/prod projects are all strong *pieces*. Nobody packages them as one admin-facing path: sandbox → mapping approval → code approval → production + kill switch + audit. The 1 Dec 2026 Airbyte walkthrough (Builder HTTP 403 during a major/partial Cloud outage, on top of the public Connector Builder RCE advisory) is the practical warning: generated or low-code connectors run with real credentials and must be treated as an attack surface.

4. **Freshness when the docs change is unsolved as a product.** Vendors maintain their own catalogues. Custom / generated connectors are mostly fire-and-forget. There is no widely shipped “the Calendly docs changed, here is a diff, here is a failing contract test, approve or roll back” loop. Ampersand names the drift problem; Andi is still beta. dltHub’s background agents are the closest commercial hint, and they are aimed at pipeline maintenance, not SMAT contract tests.

5. **Data depth is not the same as a connector logo.** A “Calendly integration” that only proves the app exists is useless for a renewal. Licence tier, last activity, consumption, and entitlements vary by vendor API. Zylo documents this honestly; most builder tools never even ask the question.

6. **Safe promotion to production is rare.** Local tests (Fivetran, dlt) and a Test panel (Airbyte) still hit real APIs if the user pastes production keys. Workato tells you to use a non-prod account; it cannot enforce that the account *is* non-prod. A true sandbox with synthetic or scoped data, followed by a human promotion, is still mostly a design, not a default.

7. **The 2026 SMAT market made lock-in and catalogue risk salient.** Productiv shut down (customers notified 2 Aug 2026, shutdown 6 Aug 2026). Torii agreed to join Freshworks (12 Oct 2026). Zluri was acquired by Infotech (14 to 27 Oct 2026). Vendr joined Vertice (1 Jun 2026). Buyers now care who owns the connectors and whether the data can leave. A builder that emits reviewable, portable connectors is an answer; a black-box catalogue is not.

8. **Unified APIs and iPaaS will not become the system of record for renewals.** Merge, Nango, Workato, and Zapier-class tools automate or normalise other jobs. They will not, on their current trajectories, hold renewal-grade usage history for every long-tail app.

---

## 15. Opportunity for CloudEagle

**Where the builder fits.** CloudEagle already claims **500+** direct integrations on a **$3.5M** raise and a small team (PitchBook **76** employees; LinkedIn **89** as of 25 Nov 2026): broader direct coverage than Zylo’s 61 APIs or Zluri’s ~300, without a public AI builder today. ([CloudEagle blog, 8 Jul 2026](https://www.cloudeagle.ai/blogs/cloudeagle-ai-hits-500-integrations-what-full-stack-coverage-actually-unlocks), [CB Insights](https://www.cbinsights.com/company/cloudeagleai)). The assignment is the missing path on top of that library: paste any app’s API docs (Calendly as the prototype) → AI maps users and usage → human reviews the mapping and the code → run in a sandbox → promote to production → monitor, alert on doc drift, and kill-switch.

**Why now.** The codegen idea is proven in ELT and iPaaS, so the assignment is credible, not science fiction. The SMAT peers have not applied it. The market just lost or absorbed several alternatives, so a durable, customer-owned connector path is timely. AI and usage-priced tools are multiplying faster than a 61- or 300-connector team can hand-write APIs.

**How to win, given this teardown.** Do not compete with Airbyte or Workato on warehouse ELT or recipe automation. Compete on **SaaS-management objects** and **governance as the product**:

- Borrow Airbyte’s paste-docs → review → test → publish screens, and treat its outage plus the Builder RCE advisory as an attack-surface warning (sandboxing, least-privilege scopes, a kill switch).
- Borrow dltHub’s secrets hidden from the AI, limited first run (`dev_mode`, `add_limit(1)`), and validate-before-done checklist.
- Borrow Fivetran’s scored REQUIRED checks and paused-by-default promotion (a human must unpause).
- Borrow Workato’s accept/reject of AI changes, explicit release gate, and version history, plus its non-prod / no-secrets language and PRD habit (only users, usage, licences, and no destructive wrappers).
- Borrow Ampersand’s deterministic harness and separate dev vs prod projects.
- Borrow Nango’s isolated dev/prod environments, masked secrets, and logs.
- Borrow Merge’s common model, scopes, redaction, and audit log, applied to SMAT objects.
- Borrow Zylo’s honesty about data depth, and clear that bar in every generated connector.

**AI-native CMDB tie-in.** An AI-native CMDB, a live inventory of apps, human and non-human identities, usage, and spend, only works if every app can be connected quickly and safely. The builder is how data flows into that CMDB. Unified APIs and iPaaS remain complementary (MCP out, perhaps a common model in). They are not the system of record. CloudEagle should own the SMAT object model and the promotion / audit / kill-switch layer, and treat client codegen, pagination, and MCP as borrowed machinery.

That is the whitespace: **an AI builder for users, usage, and licences, safe enough for an IT admin, feeding an AI-native CMDB.**

---

## Source index

Primary URLs are cited in-line above. This document also rests on the 30 November 2026 landscape file `/workspace/cloudeagle/competitors.md`, whose source index covers funding databases, GitHub star pulls, and SMAT deal announcements (Productiv, Torii/Freshworks, Vendr/Vertice, Zluri/Infotech, Fivetran/dbt).

Hands-on free-tier walkthroughs were run on 1 December 2026 (Asia/Calcutta) for Airbyte, Fivetran (v2, from the start), dltHub, Workato (recording partial), Ampersand, and Nango. Screenshots are under `screens/` (Fivetran: `screens/fivetran_v2/`). Recordings are under `recordings/`. No payment details were entered. Claims in each section 5 are limited to what those sessions showed or reported; gaps are noted there (Airbyte Builder 403 / outage; Fivetran AI agent not run past an incomplete destination; Workato in-app AIRO builder not enabled; dltHub local harness not executed in-session; Andi not run to a finished connector..
