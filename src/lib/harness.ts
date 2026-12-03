import data from "./agent-profiles.json";
import {
  DELIV_AGENTS_HREF,
  DELIV_PROMPTS_HREF,
  DELIV_SAFEGUARDS_HREF,
} from "./site-flags";

/**
 * Agent profiles, guardrails and connections, generated from the Nest repo (packages/agents/src/profiles.ts).
 * The prompts are the same constants the runtime sends, so this page cannot drift from the code.
 */
export type Tool = {
  name: string;
  does: string;
  access: "read" | "write";
  kind: "model-tool" | "server-step" | "gateway-allowlist";
  note: string;
};

export type Profile = {
  id: string;
  name: string;
  liveRole: "model" | "code" | "model-and-code";
  summary: string;
  model: string;
  liveChain: string[];
  rosterFallbacks: string[];
  escalation: string | null;
  why: string;
  fit: string;
  budgetUsd: number;
  runsIn: string[];
  prompt: { kind: "system" | "none"; text: string; source: string; note: string };
  tools: Tool[];
  connections: string[];
  canDo: string[];
  cannotDo: string[];
  rules: string[];
  context: { receives: string; keeps: string; memory: string };
  decisions: string[];
  guardrails: string[];
};

export type GuardrailStatus = "live" | "pipeline" | "none";

export type Guardrail = {
  id: string;
  name: string;
  prevents: string;
  enforcedBy: string;
  where: string;
  status: GuardrailStatus;
};

export type Connection = { name: string; use: string; sees: string; access: string };

export const PROFILES = data.profiles as Profile[];
export const GUARDRAILS = data.guardrails as Guardrail[];
export const CONNECTIONS = data.connections as Connection[];
export const MCP_STATEMENT = data.mcp as string;
export const MODEL_TOOL_STATEMENT = data.modelTools as string;

export const STATUS_LABEL: Record<GuardrailStatus, string> = {
  live: "Enforced on Live runs",
  pipeline: "In code, Gateway pipeline only",
  none: "Not implemented",
};

export const ROLE_LABEL: Record<Profile["liveRole"], string> = {
  model: "Model on Live",
  "model-and-code": "Model for chat, code for the rest",
  code: "Plain code on Live",
};

export const KIND_LABEL: Record<Tool["kind"], string> = {
  "model-tool": "Model tool",
  "server-step": "Server step",
  "gateway-allowlist": "Gateway allowlist",
};

export const SHARED_PIPELINE_PROMPT = "You are a Nest integration agent. Reply with one JSON object and no markdown.";

export const guardrailCounts = () => ({
  live: GUARDRAILS.filter((g) => g.status === "live").length,
  pipeline: GUARDRAILS.filter((g) => g.status === "pipeline").length,
  none: GUARDRAILS.filter((g) => g.status === "none").length,
  total: GUARDRAILS.length,
});

export type DeepMeta = { n: string; id: string; href: string; title: string; subtitle: string; tileLine: string };

export const AGENT_PAGES: DeepMeta[] = PROFILES.map((p, i) => ({
  n: `4.2.1.${i + 1}`,
  id: p.id,
  href: `${DELIV_AGENTS_HREF}/${p.id}`,
  title: p.name,
  subtitle: `${p.name}: model, prompt, tools, access, rules, context and guardrails.`,
  tileLine: `${p.model}. ${ROLE_LABEL[p.liveRole]}.`,
}));

export const SAFEGUARD_PAGES: DeepMeta[] = [
  {
    n: "4.2.2.1",
    id: "harness",
    href: `${DELIV_SAFEGUARDS_HREF}/harness`,
    title: "How the agents are harnessed",
    subtitle: "The layers of code around the models: what they see, what they can touch, and when they stop.",
    tileLine: "Six layers, two code paths, and what a model can and cannot influence.",
  },
  {
    n: "4.2.2.2",
    id: "access-and-tools",
    href: `${DELIV_SAFEGUARDS_HREF}/access-and-tools`,
    title: "Access, tools and connections",
    subtitle: "What each agent can touch, every connection Nest makes, and how a customer token is handled.",
    tileLine: "Per-agent tools, read or write, connections, no MCP, and the token lifecycle.",
  },
  {
    n: "4.2.2.3",
    id: "guardrails",
    href: `${DELIV_SAFEGUARDS_HREF}/guardrails`,
    title: "Guardrail catalogue",
    subtitle: "Every guardrail, what it prevents, where it is enforced, and whether it is implemented.",
    tileLine: "All guardrails, labelled enforced on Live, Gateway pipeline only, or not implemented.",
  },
  {
    n: "4.2.2.4",
    id: "sandbox-to-production",
    href: `${DELIV_SAFEGUARDS_HREF}/sandbox-to-production`,
    title: "Customers as developers: sandbox first, then production",
    subtitle: "The answer to the brief's second question, stage by stage.",
    tileLine: "The stages from docs URL to production, who decides at each, and what happens on failure.",
  },
];

export const WORKFLOW_PAGES: DeepMeta[] = [
  {
    n: "4.2.3.1",
    id: "workflows",
    href: `${DELIV_PROMPTS_HREF}/workflows`,
    title: "Workflows and decisions",
    subtitle: "The run states, the handoffs, the repair loop and how each agent decides.",
    tileLine: "States, handoffs, repair and escalation, and how a run resumes.",
  },
  {
    n: "4.2.3.2",
    id: "context-and-memory",
    href: `${DELIV_PROMPTS_HREF}/context-and-memory`,
    title: "Context and memory",
    subtitle: "What each model call receives, what is kept between calls, and what memory is for.",
    tileLine: "Stateless calls, the run record, memory tables, and what is not fed back.",
  },
  {
    n: "4.2.3.3",
    id: "prompts",
    href: `${DELIV_PROMPTS_HREF}/prompts`,
    title: "System prompts, verbatim",
    subtitle: "The exact system prompts from the code, and how the user message is built for each call.",
    tileLine: "Every prompt in full, plus the user message each call sends.",
  },
];

export const DEEP_PAGES: DeepMeta[] = [...AGENT_PAGES, ...SAFEGUARD_PAGES, ...WORKFLOW_PAGES];
