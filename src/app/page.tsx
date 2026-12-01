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

const contactLinks = [
  [
    { href: "tel:+917676121429", label: "+91-7676121429" },
    { href: "mailto:darsh.dave1999@gmail.com", label: "darsh.dave1999@gmail.com" },
  ],
  [
    { href: "https://darshdave.com", label: "darshdave.com" },
    { href: "https://www.linkedin.com/in/darsh-dave", label: "LinkedIn" },
    { href: "https://github.com/darshdevlab", label: "GitHub" },
  ],
];

function H2({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2 id={`${id}-h`} className="display scroll-mt-24 border-b border-ink pb-3 text-[1.62rem]">
      {children}
    </h2>
  );
}

function Metric({ children }: { children: React.ReactNode }) {
  return <strong className="num font-semibold text-ink">{children}</strong>;
}

function Lead({ children }: { children: React.ReactNode }) {
  return <span className="font-semibold text-ink">{children}</span>;
}

function Company({ name, dates }: { name: string; dates?: string }) {
  return (
    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
      <h3 className="text-[1.08rem] font-semibold text-ink">{name}</h3>
      {dates ? <p className="num text-[12.5px] text-ink-3">{dates}</p> : null}
    </div>
  );
}

function Role({ title, dates, children }: { title: string; dates: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h4 className="font-semibold text-ink">{title}</h4>
        <p className="num text-[12.5px] text-ink-3">{dates}</p>
      </div>
      <ul className="mt-3 list-disc space-y-2.5 pl-[1.15em] text-[15px] leading-relaxed text-ink-2 marker:text-ink">
        {children}
      </ul>
    </div>
  );
}

export default function AboutMe() {
  return (
    <PageFrame
      href="/"
      toc={toc}
      showMobileToc={false}
      header={
        <header className="pb-10">
          <div className="grid items-start gap-6 sm:grid-cols-[120px_minmax(0,1fr)] sm:gap-8">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/about/darsh-dave.png"
              alt="Darsh Dave"
              width={254}
              height={256}
              className="h-[120px] w-[120px] justify-self-start rounded-[4px] bg-khadi object-cover object-top ring-1 ring-rule"
            />
            <div className="min-w-0">
              <p className="eyebrow">Section 01 · About me</p>
              <h1 className="display mt-3 text-[1.9rem] leading-[1.12] text-ink sm:text-[clamp(2.1rem,1.5rem+2.6vw,3.6rem)]">AI Product Manager</h1>
              <p className="mt-3 text-[1.13rem] font-medium text-ink">Darsh Dave</p>
              <p className="mt-1 text-[15px] text-ink-2">Bengaluru, India</p>
              <div className="mt-6">
                <p className="eyebrow">Contact</p>
                <ul className="mt-1">
                  {contactLinks.map((row, i) => (
                    <li key={i} className="flex flex-wrap items-center">
                      {row.map((l, j) => (
                        <span key={l.href} className="flex items-center">
                          {j > 0 && <span className="mx-2 text-ink-3" aria-hidden>·</span>}
                          <a
                            href={l.href}
                            className="inline-flex min-h-11 items-center text-[15px] text-accent underline decoration-[color-mix(in_srgb,var(--accent)_45%,transparent)] underline-offset-4 hover:decoration-accent"
                          >
                            {l.label}
                          </a>
                        </span>
                      ))}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </header>
      }
    >
      <section id="who" aria-labelledby="who-h" className="scroll-mt-24">
        <H2 id="who">Who I am</H2>
        <p className="mt-5 max-w-[68ch] text-[1.05rem] leading-relaxed text-ink">
          I am a product manager building scalable AI products that solve real user problems. At Refyne I own the roadmap for internal AI products, taking them from discovery to launch with engineering, risk, finance and growth teams. I am pursuing a PhD in AI at IIIT Allahabad (for working professionals), and I have 4 published research papers, bringing the research depth to judge what AI can really deliver before building.
        </p>
        <h3 className="mt-8 text-[1.08rem] font-semibold text-ink">Skills</h3>
        <dl className="mt-3 grid w-full gap-x-5 gap-y-3 text-[14.5px] leading-relaxed md:grid-cols-[7.75rem_minmax(0,1fr)]">
          <dt className="font-medium text-ink">AI/ML</dt>
          <dd className="text-ink-2">Deep Learning, NLP, Computer Vision, Multimodal AI, LLMs, VLMs, SLMs, Agentic AI, Multi-agent Systems, RAG, Text-to-SQL, Prompt Engineering, LLM Evaluation, MLOps</dd>
          <dt className="font-medium text-ink">Data and infra</dt>
          <dd className="text-ink-2">AWS SageMaker, Python, SQL, Apache Airflow, Kafka, Debezium, AWS (S3, Redshift), MongoDB, ETL/ELT Pipelines, Data Engineering</dd>
          <dt className="font-medium text-ink">Product</dt>
          <dd className="text-ink-2">AI Product Management, Product Roadmap, Product Discovery, PRDs, User Research, A/B Testing, Product Metrics & KPIs, Prioritisation, Stakeholder Management, Go-to-Market, Cross-functional Leadership, Product Case Studies</dd>
        </dl>
      </section>

      <section id="work" aria-labelledby="work-h" className="mt-16 scroll-mt-24 max-w-[68ch]">
        <H2 id="work">What I have done</H2>

        <div className="mt-6">
          <Company name="Refyne, Bengaluru, India" dates="Sep 2023 – Present" />
          <div className="mt-6 flex flex-col gap-6">
            <Role title="SDE-2 (Acting Product Manager)" dates="Jan 2026 – Present">
              <li>
                <Lead>AgenticETL.</Lead> Cut schema-change onboarding time from <Metric>~2 hours</Metric> to <Metric>10 minutes</Metric>, with <Metric>0 mapping errors</Metric>, by leading a multi-agent system that scans the repo, uses RAG over existing column mappings, generates and tests transformations, and raises an automatic PR for developers to approve.
              </li>
              <li>
                <Lead>Maya.</Lead> Cut data-request turnaround by <Metric>85%</Metric>, from <Metric>~100</Metric> to <Metric>~15 minutes</Metric>, and reached <Metric>70%</Metric> weekly active usage across <Metric>110 users</Metric>, by leading an agentic LLM text-to-SQL assistant that let teams self-serve instead of routing requests through analysts.
              </li>
              <li>
                <Lead>Roadmap.</Lead> Owned the roadmap for Maya and AgenticETL and shipped both from discovery to launch, A/B testing new Maya versions, leading a <Metric>2-member</Metric> team, writing PRDs and aligning stakeholders across Engineering, Product, Risk, Finance, FinOps, Growth and the Founder&apos;s Office.
              </li>
            </Role>

            <Role title="SDE-1" dates="Jan 2025 – Dec 2025">
              <li>
                <Lead>Chitragupt.</Lead> Cut regulatory and credit bureau reporting time for the Finance team from <Metric>1 week</Metric> to <Metric>half a day</Metric>, with <Metric>100%</Metric> report accuracy, by leading a central financial data platform with rule-based filtering and built-in verification.
              </li>
              <li>
                <Lead>Underwriting training.</Lead> Cut underwriting model training time by <Metric>92%</Metric>, from <Metric>6 hours</Metric> to <Metric>30 minutes</Metric>, and enabled parallel training of multiple models with team-wide visibility, by moving credit-risk training from local machines to AWS SageMaker with tracked runs and monitoring.
              </li>
              <li>
                <Lead>DataOps.</Lead> Secured sensitive company and legal data across <Metric>4 sources</Metric> (S3, Kafka, MongoDB, Redshift), with <Metric>100%</Metric> of data access logged and monitored, by leading a single self-serve platform with predefined role-based access rules.
              </li>
            </Role>

            <Role title="ASDE" dates="Mar 2024 – Dec 2024">
              <li>
                <Lead>Notebook-to-Airflow.</Lead> Cut average query time by <Metric>60%</Metric> across <Metric>~1,000</Metric> queries by building a notebook-to-Airflow DAG automation in a sandbox, so Analytics and Risk teams could create their own pipelines and snapshot tables without engineering help.
              </li>
            </Role>

            <Role title="Data Engineer Intern" dates="Sep 2023 – Mar 2024">
              <li>
                <Lead>Marketing data pipeline.</Lead> Raised the app download rate from campaign comms from <Metric>30%</Metric> to <Metric>40%</Metric> by building a marketing data pipeline that unified Meta Ads, WebEngage and Mixpanel data for campaign planning.
              </li>
            </Role>
          </div>
        </div>

        <div className="mt-10">
          <Company name="Parul University, Vadodara, India" />
          <div className="mt-6 flex flex-col gap-6">
            <Role title="Lecturer" dates="Dec 2021 – Nov 2022">
              <li>
                <Lead>Teaching.</Lead> Guided <Metric>100+</Metric> students to deliver <Metric>50+</Metric> projects by their second year by teaching Python and Computer Networks with hands-on, project-based mentoring.
              </li>
            </Role>
          </div>
        </div>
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
