/**
 * Competitor analysis page copy.
 * Every statement comes from teardown.md or competitors.md (researched 30 Nov to 1 Dec 2026, IST).
 * Screens are the redacted set from my free-tier trials on 1 Dec 2026; the three public-site captures
 * were taken on 2 Dec 2026. Nothing here is invented.
 */

export const IMG_HEIGHT: Record<string, number> = {
  "walk-airbyte-catalogue": 462,
  "walk-airbyte-403": 462,
  "walk-fivetran-agent": 659,
  "walk-fivetran-gated": 659,
  "walk-fivetran-sdk": 659,
  "walk-dlthub-validate": 655,
  "walk-dlthub-secret": 580,
  "walk-ampersand-andi": 632,
  "walk-ampersand-envs": 659,
  "card-airbyte": 462,
  "card-fivetran": 659,
  "card-dlthub": 650,
  "card-ampersand": 632,
  "card-zylo": 750,
  "card-zluri": 429,
  "card-cloudeagle": 500
};

export const PAGE_TITLE = "Competitor analysis";
export const PAGE_SUBTITLE = "Who builds integrations with AI today, who serves IT teams, and the gap that is left.";

export const TRIAL_CAPTION = "Free-tier trial, 1 Dec 2026";
export const PUBLIC_CAPTION = "Public site, captured 2 Dec 2026";

export const SECTION_IDS = { walkthrough: "walkthrough", competitors: "competitor-by-competitor", gap: "the-gap" } as const;

export type WalkStep = { key: string; product: string; caption: string; alt: string };

export const WALK_NOTE = "Free-tier walkthroughs on 1 December 2026, signed in with Google. No payment details were entered. Select a screenshot to open it full size.";

export const WALK_STEPS: WalkStep[] = [
  {
    key: "walk-airbyte-catalogue", product: "Airbyte",
    caption: "Searching Calendly in the Sources catalogue: an official connector, plus a link to build your own.",
    alt: "Airbyte Sources catalogue after searching for Calendly. It shows the Calendly connector, a tile reading Need to build your own source, and a Request a new connector tile.",
  },
  {
    key: "walk-airbyte-403", product: "Airbyte",
    caption: "The Connector Builder returned HTTP 403, so AI Assist was never reached.",
    alt: "Airbyte Builder page showing the message Sorry, something went wrong. You don't have the right permissions to take this action. (HTTP 403).",
  },
  {
    key: "walk-fivetran-agent", product: "Fivetran",
    caption: "The AI Connector Agent's How it works: docs in, endpoints chosen, auth set, schema approved.",
    alt: "Fivetran Browse our connectors page on Featured spotlight, showing the AI Connector Agent and a four-step How it works box.",
  },
  {
    key: "walk-fivetran-gated", product: "Fivetran",
    caption: "Opening the agent led to Select a destination. The only destination was incomplete, so the flow stopped.",
    alt: "Fivetran Select a destination page listing a single destination, Warehouse, with a Resume setup link.",
  },
  {
    key: "walk-fivetran-sdk", product: "Fivetran",
    caption: "The Connector SDK guide: test locally against DuckDB, then deploy with fivetran deploy.",
    alt: "Fivetran Connector SDK page with a setup guide on the right showing the local test output and the fivetran deploy command.",
  },
  {
    key: "walk-dlthub-validate", product: "dltHub",
    caption: "dltHub's validate-data checklist: a run without errors is not enough.",
    alt: "dltHub documentation for the validate-data step, with a five-question table of what to check after a pipeline run.",
  },
  {
    key: "walk-dlthub-secret", product: "dltHub",
    caption: "Secret environment variables are masked and stay pending until an explicit Save.",
    alt: "dltHub Environment variables settings with a new Secret row whose value is masked, and a Changes pending badge above the table.",
  },
  {
    key: "walk-ampersand-andi", product: "Ampersand",
    caption: "Ask Andi opened on the free sign-up, but no connector was generated in this session.",
    alt: "Ampersand Ask Andi page asking Which system do you want to integrate with, with a message box and suggested prompts.",
  },
  {
    key: "walk-ampersand-envs", product: "Ampersand",
    caption: "The docs recommend separate dev and prod projects, deployed from the same amp.yaml.",
    alt: "Ampersand documentation page titled Dev and prod environments, with amp deploy commands for a dev project and a prod project.",
  },
];

export type Competitor = {
  id: string;
  name: string;
  chip: string;
  product: string;
  category: string;
  stat: { value: string; label: string };
  imgKey: string;
  imgCaption: string;
  imgAlt: string;
  does: string;
  who: string;
  built: string;
  gap: string;
};

export const COMPETITORS: Competitor[] = [
  {
    id: "airbyte", name: "Airbyte", chip: "Airbyte",
    product: "Connector Builder with AI Assistant (beta)", category: "ELT builder",
    stat: { value: "700+", label: "connectors in the catalogue" },
    imgKey: "card-airbyte", imgCaption: TRIAL_CAPTION,
    imgAlt: "Airbyte Calendly source setup form with the Calendly setup guide beside it.",
    does: "Point the Builder at a source API, or paste a docs or OpenAPI URL, test the stream, and publish a connector your workspace can run.",
    who: "Data and analytics engineers who need a source missing from the catalogue. The buyer is a data or analytics leader, not an IT-admin or procurement buyer.",
    built: "The AI Assistant crawls the docs or OpenAPI spec and pre-fills auth, pagination, streams and incremental sync in a YAML manifest. A human reviews it, tests it in a Live Test panel, then publishes.",
    gap: "The Builder is source-only and its output lands in a warehouse, not a SaaS-management object model. In my trial it returned HTTP 403 during a Cloud outage.",
  },
  {
    id: "fivetran", name: "Fivetran", chip: "Fivetran",
    product: "Connector SDK + AI tools", category: "ELT SDK",
    stat: { value: "700+", label: "managed connectors on the core platform" },
    imgKey: "card-fivetran", imgCaption: TRIAL_CAPTION,
    imgAlt: "Fivetran Connector SDK setup page with data processing location options and a setup guide.",
    does: "Build, test, evaluate and deploy a custom Python source connector in natural language, on Fivetran's managed runtime.",
    who: "Data engineers comfortable in a coding agent and the Python SDK. The buyer is a data platform leader already paying for managed ELT.",
    built: "Agent skills build, test, evaluate and deploy the connector. Credentials go in a separate terminal, not the chat, and a new connection starts paused until a human starts it.",
    gap: "A developer-only path that does not emit users, usage or licence objects. In my trial the AI Connector Agent stopped at an incomplete destination.",
  },
  {
    id: "dlthub", name: "dltHub", chip: "dltHub",
    product: "AI Harness + REST API source", category: "ELT harness",
    stat: { value: "11,000+", label: "sources claimed in dltHub Context" },
    imgKey: "card-dlthub", imgCaption: TRIAL_CAPTION,
    imgAlt: "dltHub Deployment settings showing No configuration found and No deployment found, each with the command dlthub deploy.",
    does: "Teaches a coding agent to build a production-grade REST pipeline from API docs, with secrets kept out of chat and data validated before it is called done.",
    who: "Data engineers and technical analysts working in Cursor, Claude Code or Codex.",
    built: "Skills run in order, from /find-source to /validate-data. The first run is deliberately small: one endpoint, dev_mode and .add_limit(1).",
    gap: "It assumes a developer and a coding agent, so an IT admin cannot complete the flow in a GUI. The output is ELT tables, not users, usage or licence objects.",
  },
  {
    id: "ampersand", name: "Ampersand", chip: "Ampersand",
    product: "Andi (beta) + integration infrastructure", category: "Embedded / agent integrations",
    stat: { value: "5", label: "primitives: Read, Subscribe, Search, Write, Proxy" },
    imgKey: "card-ampersand", imgCaption: TRIAL_CAPTION,
    imgAlt: "Ampersand dashboard Integrations page with the prompt Time to deploy your first integration and a Salesforce demo video.",
    does: "Integration infrastructure with Andi, a beta AI agent that implements and maintains integrations against a deterministic harness rather than emitting one-off code.",
    who: "Engineers at B2B and AI-agent companies who must connect to each customer's Salesforce, NetSuite or similar. The buyer is a CTO or head of engineering, not an IT admin.",
    built: "Integrations are declared in amp.yaml and deployed with the amp CLI. The runtime handles auth, retries, backfills and monitoring, with separate dev and prod projects.",
    gap: "Its depth is CRM and ERP for its customers, not a users, usage and licence inventory for an IT estate. Andi is beta; in my trial it opened but no connector was generated.",
  },
  {
    id: "zylo", name: "Zylo", chip: "Zylo",
    product: "SaaS management for software and AI spend", category: "SaaS management",
    stat: { value: "61", label: "bespoke direct integrations (16 Sep 2026)" },
    imgKey: "card-zylo", imgCaption: PUBLIC_CAPTION,
    imgAlt: "Zylo home page: Remove the Waste Hiding in Your Software, with a spend dashboard on a monitor.",
    does: "An enterprise SaaS management platform for software and AI spend. Clarity AI (GA, October 2026) is agentic SaaS management, not a connector generator.",
    who: "IT, procurement, SAM and FinOps teams at mid-market and enterprise firms. The buyer is a CIO, CPO or head of SAM, the same buyer CloudEagle wants.",
    built: "61 bespoke direct integrations, plus Usage Connect and Zybrary (30,000+ apps) for the long tail through admin reports and S3. SSO is a usage proxy only, which Zylo says plainly.",
    gap: "61 direct APIs cannot cover a modern estate, so the long tail leans on files and SSO. There is no public AI docs-to-connector product.",
  },
  {
    id: "zluri", name: "Zluri", chip: "Zluri",
    product: "SaaS management plus identity governance", category: "SaaS management + IGA",
    stat: { value: "~300", label: "integrations, per its help centre (nearly 300)" },
    imgKey: "card-zluri", imgCaption: PUBLIC_CAPTION,
    imgAlt: "Zluri home page: Discover, Govern and Secure Every Human and Non Human Identity.",
    does: "SaaS management plus identity governance: discover every app, govern access and manage SaaS spend. Acquired by Infotech in October 2026.",
    who: "IT, security and identity teams, typically mid-market. The same competitive set as CloudEagle, with a stronger identity-governance slant.",
    built: "Discovery through several methods: SSO and IdP, finance, direct integrations, browser extensions, CASB, MDM, HRIS and directories. The help centre cites nearly 300 integrations, hand-built or curated.",
    gap: "No evidence of an AI docs-to-connector builder. Sign-up is invite- or demo-based, with no public price or self-serve trial.",
  },
  {
    id: "cloudeagle", name: "CloudEagle today", chip: "CloudEagle today",
    product: "SaaS management platform", category: "This assignment",
    stat: { value: "500+", label: "direct integrations (company blog, 8 Jul 2026)" },
    imgKey: "card-cloudeagle", imgCaption: PUBLIC_CAPTION,
    imgAlt: "CloudEagle.ai home page: One Command Center for SaaS, AI, and Identity Governance.",
    does: "A SaaS management platform. Its connectors log into each app and pull users, usage and licence data so IT and procurement can see the estate, cut unused seats and renew with confidence.",
    who: "IT and procurement teams who need to see the SaaS estate, cut unused seats and renew with confidence.",
    built: "500+ direct integrations across identity, security, finance, HR, DevOps and AI, with custom integrations where a tool is not covered.",
    gap: "Engineers writing each connector by hand does not scale. I found no public evidence that these connectors are AI-generated from API docs: that is this assignment, not today's product.",
  },
];

export const FACTS_NOTE = "Figures are vendor-stated and as recorded in my teardown and landscape notes, 30 Nov to 1 Dec 2026.";

export const GAP_STATEMENT = "Nobody offers an AI builder made for IT admins that pulls SaaS users and usage data into CloudEagle.";

export const MATRIX_COLS = ["Airbyte", "Fivetran", "dltHub", "Ampersand", "Zylo", "Zluri"] as const;
export const MATRIX_ROWS: { label: string; cells: { v: string; yes?: boolean }[] }[] = [
  { label: "AI docs-to-connector, public", cells: [{ v: "Yes (beta)", yes: true }, { v: "Yes (dev plugins)", yes: true }, { v: "Yes", yes: true }, { v: "Partial (beta)" }, { v: "None found" }, { v: "None found" }] },
  { label: "Users, usage and licences", cells: [{ v: "No" }, { v: "No" }, { v: "No" }, { v: "No" }, { v: "Yes (61 APIs)", yes: true }, { v: "Yes (~300)", yes: true }] },
  { label: "IT-admin UI", cells: [{ v: "Low-code" }, { v: "Coding agent" }, { v: "Coding agent" }, { v: "Engineers" }, { v: "Yes", yes: true }, { v: "Yes", yes: true }] },
];

export const GAP_POINTS: { lead: string; body: string }[] = [
  {
    lead: "Users, usage and licence connectors are still hand-built.",
    body: "Airbyte, Fivetran, dltHub and Ampersand help you talk to an API, but none produces a reviewable connector for users, usage and licences. Zylo (61 direct APIs), Zluri (~300) and CloudEagle (500+) still grow their catalogues with engineers, then stretch coverage with SSO, file drops, or browser and finance discovery.",
  },
  {
    lead: "The builders are made for developers, not IT admins.",
    body: "Fivetran, dltHub and Ampersand assume a coding agent, an SDK or a CLI. Airbyte is the only low-code form, and even that expects someone who can debug pagination and YAML. The CloudEagle buyer, IT and procurement, cannot be asked to run Claude Code.",
  },
  {
    lead: "Nobody packages the safeguards as one admin path.",
    body: "dltHub's secrets hidden from the AI, Fivetran's scored checks and paused-by-default deploy, and Ampersand's separate dev and prod projects are all strong pieces. Nobody joins them into sandbox, mapping approval, code approval, then production with a kill switch and audit.",
  },
  {
    lead: "Freshness when the docs change is unsolved.",
    body: "There is no widely shipped loop of: the docs changed, here is a diff, here is a failing contract test, approve or roll back. Ampersand names the drift problem, and Andi is still beta.",
  },
  {
    lead: "The paste-docs path is rarely self-serve end to end.",
    body: "In my trials Airbyte's Builder returned HTTP 403, Fivetran's AI Connector Agent stopped at an incomplete destination, Andi opened without generating a connector, and dltHub's web app only deploys what you built locally.",
  },
];

export const GAP_CLOSING = "That is the whitespace: an AI builder for users, usage and licences, safe enough for an IT admin, feeding an AI-native CMDB.";
