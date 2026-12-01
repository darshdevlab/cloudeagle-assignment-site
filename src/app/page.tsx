import { PageFrame } from "@/components/Page";

export const metadata = { title: "About me" };

const toc = [
  { id: "who", title: "Who I am", depth: 2 },
  { id: "work", title: "What I have done", depth: 2 },
  { id: "education", title: "Education", depth: 2 },
  { id: "papers", title: "Research publications", depth: 2 },
  { id: "prototypes", title: "Product case studies", depth: 2 },
  { id: "awards", title: "Awards", depth: 2 },
];

const links = [
  { href: "https://darshdave.com", label: "darshdave.com" },
  { href: "https://www.linkedin.com/in/darsh-dave", label: "linkedin.com/in/darsh-dave" },
  { href: "https://github.com/darshdevlab", label: "github.com/darshdevlab" },
];

function H2({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2 id={`${id}-h`} className="display scroll-mt-24 border-b border-ink pb-3 text-[1.62rem]">
      {children}
    </h2>
  );
}

function Role({ title, dates, children }: { title: string; dates: string; children: React.ReactNode }) {
  return (
    <div className="border-b border-rule py-5 last:border-b-0">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h3 className="font-semibold text-ink">{title}</h3>
        <p className="num text-[12.5px] text-ink-3">{dates}</p>
      </div>
      <ul className="mt-3 space-y-2.5 text-[15px] leading-relaxed text-ink-2">{children}</ul>
    </div>
  );
}

export default function AboutMe() {
  return (
    <PageFrame
      href="/"
      toc={toc}
      header={
        <header className="pb-10">
          <div className="grid items-start gap-8 sm:grid-cols-[11.5rem_minmax(0,1fr)] sm:gap-10">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/about/darsh-dave.png"
              alt="Darsh Dave"
              width={254}
              height={256}
              className="h-auto w-40 justify-self-start rounded-[4px] bg-khadi ring-1 ring-rule sm:w-[11.5rem]"
            />
            <div className="min-w-0">
              <p className="eyebrow">Section 01 · About me</p>
              <h1 className="display mt-3 text-[clamp(2.1rem,1.5rem+2.6vw,3.6rem)] text-ink">AI Product Manager</h1>
              <p className="mt-3 text-[1.13rem] font-medium text-ink">Darsh Dave</p>
              <p className="mt-1 text-[15px] text-ink-2">Bengaluru, India</p>
              <ul className="mt-5 space-y-1.5 text-[15px] text-ink">
                <li>
                  <a href="tel:+917676121429" className="text-accent underline decoration-[color-mix(in_srgb,var(--accent)_45%,transparent)] underline-offset-4 hover:decoration-accent">
                    +91-7676121429
                  </a>
                </li>
                <li>
                  <a href="mailto:darsh.dave1999@gmail.com" className="text-accent underline decoration-[color-mix(in_srgb,var(--accent)_45%,transparent)] underline-offset-4 hover:decoration-accent">
                    darsh.dave1999@gmail.com
                  </a>
                </li>
              </ul>
              <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-[15px]">
                {links.map((l) => (
                  <li key={l.href}>
                    <a href={l.href} className="text-accent underline decoration-[color-mix(in_srgb,var(--accent)_45%,transparent)] underline-offset-4 hover:decoration-accent">
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </header>
      }
    >
      <section id="who" aria-labelledby="who-h" className="scroll-mt-24 max-w-[68ch]">
        <H2 id="who">Who I am</H2>
        <p className="mt-5 text-[1.05rem] leading-relaxed text-ink">
          I am a product manager building scalable AI products that solve real user problems. At Refyne I own the roadmap for internal AI products, taking them from discovery to launch with engineering, risk, finance and growth teams. I am pursuing a PhD in AI at IIIT Allahabad (for working professionals), and I have 4 published research papers, bringing the research depth to judge what AI can really deliver before building.
        </p>
        <h3 className="mt-8 font-semibold text-ink">Skills</h3>
        <dl className="mt-3 grid gap-3 text-[14.5px] leading-relaxed sm:grid-cols-[9.5rem_minmax(0,1fr)]">
          <dt className="font-medium text-ink">AI and technical</dt>
          <dd className="text-ink-2">Deep Learning, NLP, Computer Vision, Multimodal AI, LLMs, VLMs, SLMs, Agentic AI, Multi-agent Systems, RAG, Text-to-SQL, Prompt Engineering, LLM Evaluation, MLOps, AWS SageMaker, Python, SQL, Apache Airflow, Kafka, Debezium, AWS (S3, Redshift), MongoDB, ETL/ELT Pipelines, Data Engineering</dd>
          <dt className="font-medium text-ink">Product</dt>
          <dd className="text-ink-2">AI Product Management, Product Roadmap, Product Discovery, PRDs, User Research, A/B Testing, Product Metrics & KPIs, Prioritisation, Stakeholder Management, Go-to-Market, Cross-functional Leadership, Product Case Studies</dd>
        </dl>
      </section>

      <section id="work" aria-labelledby="work-h" className="mt-16 scroll-mt-24 max-w-[68ch]">
        <H2 id="work">What I have done</H2>

        <div className="mt-6 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <h3 className="font-semibold text-ink">Refyne, Bengaluru, India</h3>
          <p className="num text-[12.5px] text-ink-3">Sep 2023 – Present</p>
        </div>

        <Role title="SDE-2 (Acting Product Manager)" dates="Jan 2026 – Present">
          <li>
            <span className="font-medium text-ink">AgenticETL.</span> Cut schema-change onboarding time from ~2 hours to 10 minutes, with 0 mapping errors, by leading a multi-agent system that scans the repo, uses RAG over existing column mappings, generates and tests transformations, and raises an automatic PR for developers to approve.
          </li>
          <li>
            <span className="font-medium text-ink">Maya.</span> Cut data-request turnaround by 85%, from ~100 to ~15 minutes, and reached 70% weekly active usage across 110 users, by leading an agentic LLM text-to-SQL assistant that let teams self-serve instead of routing requests through analysts.
          </li>
          <li>
            Owned the roadmap for Maya and AgenticETL and shipped both from discovery to launch, A/B testing new Maya versions, leading a 2-member team, writing PRDs and aligning stakeholders across Engineering, Product, Risk, Finance, FinOps, Growth and the Founder&apos;s Office.
          </li>
        </Role>

        <Role title="SDE-1" dates="Jan 2025 – Dec 2025">
          <li>
            <span className="font-medium text-ink">Chitragupt.</span> Cut regulatory and credit bureau reporting time for the Finance team from 1 week to half a day, with 100% report accuracy, by leading a central financial data platform with rule-based filtering and built-in verification.
          </li>
          <li>
            Cut underwriting model training time by 92%, from 6 hours to 30 minutes, and enabled parallel training of multiple models with team-wide visibility, by moving credit-risk training from local machines to AWS SageMaker with tracked runs and monitoring.
          </li>
          <li>
            <span className="font-medium text-ink">DataOps.</span> Secured sensitive company and legal data across 4 sources (S3, Kafka, MongoDB, Redshift), with 100% of data access logged and monitored, by leading a single self-serve platform with predefined role-based access rules.
          </li>
        </Role>

        <Role title="ASDE" dates="Mar 2024 – Dec 2024">
          <li>
            Cut average query time by 60% across ~1,000 queries by building a notebook-to-Airflow DAG automation in a sandbox, so Analytics and Risk teams could create their own pipelines and snapshot tables without engineering help.
          </li>
        </Role>

        <Role title="Data Engineer Intern" dates="Sep 2023 – Mar 2024">
          <li>
            Raised the app download rate from campaign comms from 30% to 40% by building a marketing data pipeline that unified Meta Ads, WebEngage and Mixpanel data for campaign planning.
          </li>
        </Role>

        <div className="mt-10 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <h3 className="font-semibold text-ink">Parul University, Vadodara, India</h3>
        </div>
        <Role title="Lecturer" dates="Dec 2021 – Nov 2022">
          <li>
            Guided 100+ students to deliver 50+ projects by their second year by teaching Python and Computer Networks with hands-on, project-based mentoring.
          </li>
        </Role>
      </section>

      <section id="education" aria-labelledby="education-h" className="mt-16 scroll-mt-24 max-w-[68ch]">
        <H2 id="education">Education</H2>
        <ol className="mt-2 divide-y divide-rule border-b border-rule">
          <li className="grid gap-1 py-4 sm:grid-cols-[1fr_auto] sm:items-baseline">
            <div>
              <p className="font-semibold text-ink">PhD in AI at IIIT Allahabad (for working professionals)</p>
              <p className="mt-1 text-[15px] text-ink-2">Department of Information Technology, IIIT Allahabad</p>
            </div>
            <p className="num text-[12.5px] text-ink-3">Jan 2026 – Present</p>
          </li>
          <li className="grid gap-1 py-4 sm:grid-cols-[1fr_auto] sm:items-baseline">
            <div>
              <p className="font-semibold text-ink">MTech, Computer Engineering (Deep Learning and Computer Vision)</p>
              <p className="mt-1 text-[15px] text-ink-2">Parul University</p>
            </div>
            <p className="num text-[12.5px] text-ink-3">2023</p>
          </li>
          <li className="grid gap-1 py-4 sm:grid-cols-[1fr_auto] sm:items-baseline">
            <div>
              <p className="font-semibold text-ink">BTech, Computer Science Engineering</p>
              <p className="mt-1 text-[15px] text-ink-2">Parul University</p>
            </div>
            <p className="num text-[12.5px] text-ink-3">2021</p>
          </li>
        </ol>
      </section>

      <section id="papers" aria-labelledby="papers-h" className="mt-16 scroll-mt-24 max-w-[68ch]">
        <H2 id="papers">Research publications</H2>
        <ol className="mt-2 divide-y divide-rule border-b border-rule">
          <li className="grid grid-cols-[2rem_1fr] gap-x-2 py-4">
            <span className="num text-[13px] text-ink-3">01</span>
            <p className="text-[15px] leading-relaxed text-ink"><span className="font-medium">DATS: Driver Assistance Text Spotter</span>, AIP Conference Proceedings, 2024</p>
          </li>
          <li className="grid grid-cols-[2rem_1fr] gap-x-2 py-4">
            <span className="num text-[13px] text-ink-3">02</span>
            <p className="text-[15px] leading-relaxed text-ink"><span className="font-medium">LightHARS: A Light Human Activity Recognition System</span>, Springer (ICMISC 2022 Proceedings), 2023</p>
          </li>
          <li className="grid grid-cols-[2rem_1fr] gap-x-2 py-4">
            <span className="num text-[13px] text-ink-3">03</span>
            <p className="text-[15px] leading-relaxed text-ink"><span className="font-medium">Insect Recognition: A Visionary Step Towards Smart Agriculture</span>, AIP Conference Proceedings, 2023</p>
          </li>
          <li className="grid grid-cols-[2rem_1fr] gap-x-2 py-4">
            <span className="num text-[13px] text-ink-3">04</span>
            <p className="text-[15px] leading-relaxed text-ink"><span className="font-medium">Automated Gas Leakage Security System</span>, JETIR, 2020</p>
          </li>
        </ol>
      </section>

      <section id="prototypes" aria-labelledby="prototypes-h" className="mt-16 scroll-mt-24 max-w-[68ch]">
        <H2 id="prototypes">Product case studies</H2>
        <ol className="mt-2 divide-y divide-rule border-b border-rule">
          <li className="grid grid-cols-[2rem_1fr] gap-x-2 py-4">
            <span className="num text-[13px] text-ink-3">01</span>
            <p className="text-[15px] leading-relaxed text-ink"><span className="font-medium">GitHub Copilot:</span> Confidence Layer helping senior engineers trust AI code, targeting 30–40% verified acceptance in a 90-day pilot.</p>
          </li>
          <li className="grid grid-cols-[2rem_1fr] gap-x-2 py-4">
            <span className="num text-[13px] text-ink-3">02</span>
            <p className="text-[15px] leading-relaxed text-ink"><span className="font-medium">Supabase:</span> AI Backend Architect turning product intent into safe blueprints, targeting under 40% edits and 0% destructive auto-apply.</p>
          </li>
          <li className="grid grid-cols-[2rem_1fr] gap-x-2 py-4">
            <span className="num text-[13px] text-ink-3">03</span>
            <p className="text-[15px] leading-relaxed text-ink"><span className="font-medium">Ollama:</span> Runtime Advisor matching models to use case, hardware and privacy needs, targeting under 10% failed guided runs.</p>
          </li>
          <li className="grid grid-cols-[2rem_1fr] gap-x-2 py-4">
            <span className="num text-[13px] text-ink-3">04</span>
            <p className="text-[15px] leading-relaxed text-ink"><span className="font-medium">Razorpay:</span> Smart Settlement Advisor for D2C merchants, targeting a 15–25% cut in unnecessary instant settlements.</p>
          </li>
        </ol>
      </section>

      <section id="awards" aria-labelledby="awards-h" className="mt-16 scroll-mt-24 max-w-[68ch]">
        <H2 id="awards">Awards</H2>
        <ul className="mt-2 divide-y divide-rule border-b border-rule">
          <li className="py-4 text-[15px] leading-relaxed text-ink">
            <span className="font-medium">Gold Medallist</span>, MTech Computer Engineering, Parul University (2023)
          </li>
          <li className="py-4 text-[15px] leading-relaxed text-ink">
            <span className="font-medium">Above and Beyond Award</span>, Refyne (2025), for owning both product and engineering delivery
          </li>
        </ul>
      </section>
    </PageFrame>
  );
}
