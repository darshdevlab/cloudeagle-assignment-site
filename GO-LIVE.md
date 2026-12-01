# CloudEagle assignment site — go-live steps

**Do not run this file until Darsh posts his own approval line in the Development Lead chat.** A relayed “yes” from another agent is not approval. This document is the sequence for shipping a production deploy and attaching `cloudeagle-assignment.darshdave.com`. The public source is `darshdevlab/cloudeagle-assignment-site`; the original research repo stays private. It does not itself change visibility or production.

v1 to ship is **main**. Confirm the tip SHA before you start (the SHA that passed final QA, including committed redacted media).

## Project settings (Darsh's Team)

| Setting | Value |
|---|---|
| Vercel team | **Darsh's Team** (`darsh-s-team`, `team_OycuQnTE8A0hjswiOx82x07N`) |
| Project name | `cloudeagle-assignment` |
| Git repo | `darshdevlab/cloudeagle-assignment-site` (GitHub) |
| Framework | Next.js (`nextjs`) |
| Install command | `pnpm install` |
| Build command | `pnpm build` (runs `next build`) |
| Output directory | `out` (the app uses `output: "export"`) |
| Node | Vercel default for the Next 15 project (20.x or 22.x is fine) |
| Deployment protection | Keep Vercel Authentication on preview URLs. Production on the custom domain can be public once Darsh has approved go-live. |
| Media | Redacted screenshots and walkthroughs are committed under `public/media/` and copy into `out/media/` at build time. No Vercel Blob and no `NEXT_PUBLIC_MEDIA_BASE` are required for v1. |
| Free tier only | Do not enable a paid add-on. If a step would require a paid plan, stop and ask Darsh. |

These settings are also in `vercel.json`.

## DNS (where `dashboard.darshdave.com` is managed)

`darshdave.com` is a Vercel-verified domain (`serviceType: external`, `zone: false`). Its nameservers are GoDaddy:

- `ns63.domaincontrol.com`
- `ns64.domaincontrol.com`

So the new subdomain is **not** created in the Vercel DNS tab. Add the record in **GoDaddy DNS** for `darshdave.com`, the same place `dashboard.darshdave.com` is managed.

| Type | Host | Value | TTL |
|---|---|---|---|
| CNAME | `cloudeagle-assignment` | `cname.vercel-dns.com` | 600 seconds (or GoDaddy default) |

Do not change the existing `dashboard.darshdave.com` record.

## Commands and steps

Work as `darshdevlab`. Use the Vercel team `darsh-s-team`.

### 1. Public source repo

The public source for this site is `darshdevlab/cloudeagle-assignment-site`.
The original research repo stays private. Do not change its visibility.

### 2. Create or link the Vercel project

If the project does not exist yet:

```bash
cd /path/to/cloudeagle-assignment
vercel link --yes --scope darsh-s-team --project cloudeagle-assignment
# If the project is new, create it on Darsh's Team with the settings above.
# Equivalent API/MCP fields: framework=nextjs, buildCommand="pnpm build",
# outputDirectory="out", installCommand="pnpm install".
```

Or, in the Vercel dashboard: Add New Project → import `darshdevlab/cloudeagle-assignment-site` into **Darsh's Team** → confirm the settings in the table → do not add a domain yet.

If a preview-only project already exists, reuse it. Do not create a second project.

### 3. Production deploy from main

```bash
cd /path/to/cloudeagle-assignment
git checkout main
git pull --ff-only
git log -1 --oneline    # confirm the approved SHA
vercel --prod --scope darsh-s-team --yes
```

The production URL will be `cloudeagle-assignment-darsh-s-team.vercel.app` (or the project’s `.vercel.app` alias) until the custom domain is attached.

### 4. Attach the domain

```bash
vercel domains add cloudeagle-assignment.darshdave.com --scope darsh-s-team
# if the CLI asks, attach it to the cloudeagle-assignment project
```

Or in the dashboard: Project → Settings → Domains → add `cloudeagle-assignment.darshdave.com`.

Then add the GoDaddy CNAME in the table above. Wait for Vercel to mark the domain **Verified**. Do not alter `dashboard.darshdave.com`.

### 5. Smoke-test production

After the domain is verified, open `https://cloudeagle-assignment.darshdave.com` and check:

- Home / start-here, one teardown (for example Fivetran), the comparison table, and a phone-width view
- Screenshots and a walkthrough video load
- No leftover account names or email addresses
- Light QA: overflow at 390 and 1440, no broken images, no console errors besides an optional missing favicon

## What this file does not do

- It does not make the repo public, deploy production, or attach the domain by itself.
- The `seal-brand` branch is a later pass and is not merged by these steps.
- Production of `dashboard.darshdave.com` is out of scope.
