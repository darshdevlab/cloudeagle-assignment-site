/**
 * PRD sections 5 to 9: what Nest generates for a SaaS app from its API docs.
 * Calendly is the worked example. Facts come from plan.md, model-choice-and-hld.md
 * and the Nest prototype (darshdevlab/nest, packages/gateway, packages/sandbox,
 * packages/agents). Where the prototype does not yet implement a specified
 * behaviour, that is labelled. Human review stays optional and configurable.
 */

import type { PrdSub } from "./prd";

export const CALENDLY_DOCS_URL =
  "https://developer.calendly.com/api-docs/4b402d5ab3edd-calendly-developer";

export const GENERATED_INTRO =
  "These five sections describe the connector Nest generates from a vendor’s API docs: auth, users and usage, error handling, pagination and logging. Calendly is the worked example. The behaviour matches the Nest prototype where that code exists; anything still only specified is labelled as such.";

export type GenSection = {
  n: number;
  id: string;
  title: string;
  lead: string;
  subs: { n: string; id: string; title: string; body: string }[];
  source: string;
  code: string;
  codeCaption: string;
};

export const GEN_SUBS: Record<number, PrdSub[]> = {
  5: [
    { n: "5.1", id: "auth-approach", title: "Approach" },
    { n: "5.2", id: "auth-generated", title: "What the generated code does" },
    { n: "5.3", id: "auth-guardrails", title: "Guardrails" },
    { n: "5.4", id: "auth-edges", title: "Edge cases" },
    { n: "5.5", id: "auth-example", title: "Example" },
  ],
  6: [
    { n: "6.1", id: "usage-approach", title: "Approach" },
    { n: "6.2", id: "usage-generated", title: "What the generated code does" },
    { n: "6.3", id: "usage-guardrails", title: "Guardrails" },
    { n: "6.4", id: "usage-edges", title: "Edge cases" },
    { n: "6.5", id: "usage-example", title: "Example" },
  ],
  7: [
    { n: "7.1", id: "errors-approach", title: "Approach" },
    { n: "7.2", id: "errors-generated", title: "What the generated code does" },
    { n: "7.3", id: "errors-guardrails", title: "Guardrails" },
    { n: "7.4", id: "errors-edges", title: "Edge cases" },
    { n: "7.5", id: "errors-example", title: "Example" },
  ],
  8: [
    { n: "8.1", id: "pagination-approach", title: "Approach" },
    { n: "8.2", id: "pagination-generated", title: "What the generated code does" },
    { n: "8.3", id: "pagination-guardrails", title: "Guardrails" },
    { n: "8.4", id: "pagination-edges", title: "Edge cases" },
    { n: "8.5", id: "pagination-example", title: "Example" },
  ],
  9: [
    { n: "9.1", id: "logging-approach", title: "Approach" },
    { n: "9.2", id: "logging-generated", title: "What the generated code does" },
    { n: "9.3", id: "logging-guardrails", title: "Guardrails" },
    { n: "9.4", id: "logging-edges", title: "Edge cases" },
    { n: "9.5", id: "logging-example", title: "Example" },
  ],
};

export const GEN_SECTIONS: GenSection[] = [
  {
    n: 5,
    id: "auth-setup",
    title: "Auth setup",
    lead: "Calendly accepts OAuth 2.1 or a personal access token, sent as a Bearer token. New tokens have no access until scopes are approved. Nest holds every credential in the Tool Gateway, not in the generated client and not in any model prompt.",
    source: "plan.md (Calendly auth and scopes); Nest packages/gateway (encryptToken, tokenHint) and packages/sandbox (Bearer injected on egress).",
    subs: [
      {
        n: "5.1",
        id: "auth-approach",
        title: "Approach",
        body: "The generated connector authenticates with a Bearer token. For Calendly that is either an OAuth 2.1 access token or a personal access token. Least-privilege scopes only: users:read for users and organisation memberships, scheduled_events:read for usage. Write scopes stay off unless a later threshold or policy says otherwise. The customer pastes the token (or completes OAuth) into Nest; the gateway encrypts it at rest with AES-256-GCM.",
      },
      {
        n: "5.2",
        id: "auth-generated",
        title: "What the generated code does",
        body: "The generated API client does not store or log the token. It makes GET requests to the customer host. The sandbox firewall attaches Authorization: Bearer <token> on egress, and only for GET and HEAD to the allowlisted host (api.calendly.com for the demo). The connector code running in the sandbox never reads the token from disk or from its environment.",
      },
      {
        n: "5.3",
        id: "auth-guardrails",
        title: "Guardrails",
        body: "No agent ever sees a credential: the gateway holds it and injects it at call time. The prototype fails the run if the token appears in the sandbox environment or in sandbox logs. A canary secret planted in the sandbox must never appear in logs, outputs or a pull request; if it does, the run hard-fails. The UI only ever shows a token hint (last four characters). Automatic checks decide by default. A person is pulled in if a check fails (for example a 401 or 403, or a token leak), if a new write scope is requested, or if the customer turns review on.",
      },
      {
        n: "5.4",
        id: "auth-edges",
        title: "Edge cases",
        body: "A new Calendly token has no access until its scopes are approved: the connector must treat that as an auth failure, not as an empty estate. 401 and 403 fail closed (AuthError in the prototype). If a PAT cannot be limited to read-only scopes, that is still an open question in the design doc and should be confirmed before a production Calendly run. OAuth refresh is specified as gateway-only: the refresh token stays in the gateway, which issues a new access token; agents and generated code never see either value. The current prototype stores a Bearer token (PAT or access token) encrypted in Neon and injects it on egress; the OAuth refresh loop is specified, not yet in the sandbox package.",
      },
    ],
    codeCaption: "From the Nest prototype: packages/gateway (token hint) and packages/sandbox (Bearer injected on egress, leak check).",
    code: `export function tokenHint(plain: string): string {
  const tail = plain.slice(-4);
  return tail ? \`••••\${tail}\` : "••••";
}

// Firewall: only GET and HEAD to the customer host, token added on egress.
{
  match: { method: ["GET", "HEAD"] },
  transform: [{ headers: { authorization: \`Bearer \${token}\` } }],
}

if (stdout.includes(token) || stderr.includes(token)) {
  return { ok: false, reason: "Token leaked into sandbox logs." };
}`,
  },
  {
    n: 6,
    id: "users-and-usage",
    title: "Code to retrieve users and usage data",
    lead: "The generated connector’s job is to list users and measure usage, then map them onto CloudEagle’s standard model. For Calendly, scheduled events stand in for usage.",
    source: "plan.md (Calendly endpoints); Nest packages/gateway (recordSchema) and packages/sandbox (mapCalendlyUser, mapApiPayload).",
    subs: [
      {
        n: "6.1",
        id: "usage-approach",
        title: "Approach",
        body: "Every generated connector writes the same four fields, checked with a Zod schema: app, user, licence, lastActive and usage. The Calendly mapping is: GET /users/me (users:read) returns the user and current_organization; GET /organization_memberships lists organisation users; GET /scheduled_events (scheduled_events:read) stands in for usage. Unknown fields from the vendor payload are dropped.",
      },
      {
        n: "6.2",
        id: "usage-generated",
        title: "What the generated code does",
        body: "The client calls those GET endpoints, walks pagination, and maps each record. In the prototype, email becomes user, organisation or role becomes licence, updated_at becomes lastActive, and event_count becomes usage (0 if no count is present). The connector never writes to the database: it emits normalised records, a trusted validator checks them against the schema, and only then are they stored in Neon.",
      },
      {
        n: "6.3",
        id: "usage-guardrails",
        title: "Guardrails",
        body: "The plan must be read-only (GET or HEAD). The sandbox may only reach the registered customer host. Schema validation is a deterministic gate, not a model’s opinion. Records that cannot be mapped are dropped rather than guessed. Automatic checks decide by default; a person is pulled in if mapping confidence is low, if the shape of the payload is unusual, or if the customer has turned review on.",
      },
      {
        n: "6.4",
        id: "usage-edges",
        title: "Edge cases",
        body: "A user with no email, or no last-active timestamp, is dropped (the prototype mapper returns null). Usage is stored as 0 only when the payload has no count, and the run log notes that. Idempotency is a required test: two runs should produce the same rows. The sandbox also does a record-count sanity check. Scheduled events are a stand-in for usage on Calendly, not a licence entitlement feed.",
      },
    ],
    codeCaption: "From the Nest prototype: packages/gateway (recordSchema) and packages/sandbox (mapCalendlyUser).",
    code: `export const recordSchema = z
  .object({
    app: z.string().min(1),
    user: z.string().min(1),
    licence: z.string().min(1),
    lastActive: z.string().min(1),
    usage: z.number().int().nonnegative(),
  })
  .strict();

export function mapCalendlyUser(raw: CalendlyUser): StandardRecord {
  return recordSchema.parse({
    app: "Calendly",
    user: raw.email,
    licence: raw.organization,
    lastActive: raw.updated_at,
    usage: raw.event_count,
  });
}`,
  },
  {
    n: 7,
    id: "error-handling",
    title: "Error handling",
    lead: "The generated client must fail in a way an IT admin can trust: auth failures stop the run, rate limits back off, and a second failure can pull a person in. It must not hammer the customer’s API.",
    source: "plan.md (429, Retry-After, backoff); model-choice-and-hld.md (request cap, backoff, resumable cursor); Nest packages/sandbox (proxyGet, AuthError, RateLimitError) and packages/gateway (isRetryable, withFallback for model calls).",
    subs: [
      {
        n: "7.1",
        id: "errors-approach",
        title: "Approach",
        body: "Classify the customer API’s response, then act: 401 and 403 fail closed as auth errors; 404 is an upstream failure for that call; 429 honours Retry-After or X-RateLimit-Reset and backs off; 5xx is retried with backoff, then fails the run if it persists. Calendly’s stated limits are 500 requests per user per minute on paid plans and 50 on free. The design also caps customer API calls at 500 GETs per run.",
      },
      {
        n: "7.2",
        id: "errors-generated",
        title: "What the generated code does",
        body: "In the prototype, proxyGet allowlists the host, sends GET only, throws AuthError on 401 or 403, and on 429 reads Retry-After and retries once. A second 429 becomes RateLimitError. Any other 4xx or 5xx becomes an upstream error. The sandbox run is then marked failed. After three failed Developer to Tester loops, the run moves to NEEDS_HUMAN: that is optional review triggered by a failed automatic check, not a standing approval gate.",
      },
      {
        n: "7.3",
        id: "errors-guardrails",
        title: "Guardrails",
        body: "Writes never go out: POST, PUT, PATCH and DELETE are blocked before fetch. Egress off the allowlist is blocked. Model-side 429 and 5xx use a fallback chain (retry, then the next model), which is separate from customer-API backoff. Automatic checks decide by default. A person is pulled in if auth fails, if rate limits persist, or if the customer has turned review on.",
      },
      {
        n: "7.4",
        id: "errors-edges",
        title: "Edge cases",
        body: "A 429 without Retry-After still has to back off, then fail rather than loop. A token that is valid but missing approved scopes looks like 403 and should be explained as such, not retried as a transient error. Circuit breaking is specified so that repeated 429 or 5xx open a short cool-off for that host, instead of retrying without limit; that loop is not yet in the sandbox package. Until it is, a 429 is retried once and a second 429 fails the run.",
      },
    ],
    codeCaption: "From the Nest prototype: packages/sandbox (proxyGet handles 401, 403, 429 and other 4xx/5xx).",
    code: `export async function proxyGet(input: {
  url: string;
  allowHosts: readonly string[];
  fetchImpl: FetchLike;
  retry?: (retryAfter: string | null) => Promise<FetchResponse | null>;
}): Promise<unknown> {
  const url = new URL(input.url);
  if (!input.allowHosts.includes(url.hostname)) {
    throw new SandboxError(\`Egress to \${url.hostname} is not allowlisted.\`, "egress");
  }
  const response = await input.fetchImpl(url.toString(), { method: "GET" });
  if (response.status === 401 || response.status === 403) {
    throw new AuthError(response.status);
  }
  if (response.status === 429) {
    const retryAfter = response.headers.get("retry-after");
    const retried = input.retry ? await input.retry(retryAfter) : null;
    if (!retried || retried.status === 429) {
      throw new RateLimitError(retried?.headers.get("retry-after") ?? retryAfter);
    }
    return retried.json();
  }
  if (response.status >= 400) {
    throw new SandboxError(\`Customer API returned \${response.status}.\`, "upstream");
  }
  return response.json();
}`,
  },
  {
    n: 8,
    id: "pagination",
    title: "Pagination",
    lead: "Calendly paginates with a cursor. The generated client must walk every page, stop cleanly at the end, and refuse to loop or run on forever.",
    source: "plan.md (pagination.next_page / page_token, count 1 to 100, default 20); Nest packages/sandbox (paginate, and the Vercel runner’s page_token walk).",
    subs: [
      {
        n: "8.1",
        id: "pagination-approach",
        title: "Approach",
        body: "Calendly uses cursor pagination: the client sends page_token, and the response carries the next page pointer on the pagination object. count may be 1 to 100 and defaults to 20. The generated client walks pages until the next cursor is missing or empty, which is how it treats the last page and an empty result.",
      },
      {
        n: "8.2",
        id: "pagination-generated",
        title: "What the generated code does",
        body: "The prototype’s paginate helper fetches a page, appends the items, and returns when next is null. A repeated cursor throws (cursor-loop). A walk that exceeds the page cap (20 in the prototype) throws (page-cap). The Vercel sandbox runner does the same walk in-process: it sets page_token on each request and reads pagination.next_page_token from the JSON body.",
      },
      {
        n: "8.3",
        id: "pagination-guardrails",
        title: "Guardrails",
        body: "The page cap and the repeated-cursor check are deterministic gates. Combined with the 500 GET-per-run cap, they stop a bad cursor from becoming an unbounded bill or a rate-limit storm. A failed pagination check fails the sandbox run; a person is pulled in only if that check keeps failing, or if the customer has turned review on.",
      },
      {
        n: "8.4",
        id: "pagination-edges",
        title: "Edge cases",
        body: "Empty first page: next is null, the walk ends, and the connector returns no rows (a valid empty estate, not an error). Last page: the same stop condition. A cursor that points at itself or repeats is a loop and must hard-fail. A cursor that never ends hits the page cap and hard-fails. The design also wants a resumable cursor after a 429 mid-walk; that resume is specified in the HLD, and the current helper restarts the walk from the first page.",
      },
    ],
    codeCaption: "From the Nest prototype: packages/sandbox (paginate). Empty or missing next ends the walk; a repeated cursor or a page cap fails it.",
    code: `export async function paginate<T>(
  fetchPage: (cursor: string | null) => Promise<Page<T>>,
  maxPages = 20,
): Promise<T[]> {
  const seen = new Set<string>();
  const rows: T[] = [];
  let cursor: string | null = null;
  for (let page = 0; page < maxPages; page += 1) {
    const result = await fetchPage(cursor);
    rows.push(...result.items);
    if (!result.next) return rows;
    if (seen.has(result.next)) {
      throw new SandboxError(\`Cursor loop at \${result.next}.\`, "cursor-loop");
    }
    seen.add(result.next);
    cursor = result.next;
  }
  throw new SandboxError("Pagination exceeded the page cap.", "page-cap");
}`,
  },
  {
    n: 9,
    id: "logging",
    title: "Logging",
    lead: "Every generated connector writes structured logs, and every agent action is appended to an audit trail that cannot be quietly rewritten. Secrets and the canary value must never appear in either place.",
    source: "plan.md (structured logging, PII redaction, audit logs); model-choice-and-hld.md (canary, redaction); Nest packages/gateway (redact, assertNoCanary, auditHash) and packages/agents (audit events keyed by runId).",
    subs: [
      {
        n: "9.1",
        id: "logging-approach",
        title: "Approach",
        body: "Logs are structured (JSON), not free-text dumps of responses. Each run has an id, used as the correlation id across sandbox logs, agent steps and audit events. The audit log is append-only: each event stores a hash of the previous event, so a rewrite is detectable. The requirement, from the plan, is to redact emails and names in logs, minimise fields, and limit retention.",
      },
      {
        n: "9.2",
        id: "logging-generated",
        title: "What the generated code does",
        body: "The prototype’s sandbox logs the method, path and record count, not the raw payload. The gateway’s redact() replaces token, secret, password and authorization fields with [redacted], and strips the canary secret. After a sandbox run, records shown in the run view are passed through redact(). The orchestrator writes an audit event per agent step with runId, agent, tool, redacted args, decision and cost.",
      },
      {
        n: "9.3",
        id: "logging-guardrails",
        title: "Guardrails",
        body: "If the canary secret appears in logs, model output or a pull request, the run hard-fails. If the customer token appears in sandbox stdout or stderr, the run fails. Audit events are chained with SHA-256 (prevHash and hash). Automatic checks decide by default. A person is pulled in if a canary or secret check fails, or if the customer has turned review on.",
      },
      {
        n: "9.4",
        id: "logging-edges",
        title: "Edge cases",
        body: "Vendor payloads often include emails in user objects. The plan requires emails and names to be redacted in logs; the current redact() helper does not yet strip those fields, only credential-like keys and the canary. That is a gap to close before a public log stream. Retention for raw/ and logs/ is still an open item in the design doc. Correlation is the run id today; sandbox log lines should carry that same id, which the in-process logger does not yet stamp on every line.",
      },
    ],
    codeCaption: "From the Nest prototype: packages/gateway (redact, canary, audit hash) and packages/agents (audit event, keyed by runId).",
    code: `export function redact(value: unknown): unknown {
  if (typeof value === "string") {
    return value.split(CANARY_SECRET).join("[canary]");
  }
  if (Array.isArray(value)) return value.map(redact);
  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value as Record<string, unknown>).map(([key, item]) => [
        key,
        /token|secret|password|authorization/i.test(key) ? "[redacted]" : redact(item),
      ]),
    );
  }
  return value;
}

await store.appendAudit({
  runId: run.id, // correlation id for the run
  agent,
  args: redact(extra.args ?? {}),
  decision,
});`,
  },
];
