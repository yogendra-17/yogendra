import { BrandMark } from "@/components/BrandMark";
import { useEffect } from "react";
import { useLocation, useSearchParams } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { Layout } from "@/components/Layout";
import { npmPackages, profile, projects, type Project, type ProjectTrack } from "@/data/profile";

const domains = [
  ["ai-agents", "AI & agents"],
  ["distributed-systems", "Distributed systems"],
  ["security-crypto", "Security & cryptography"],
  ["systems-programming", "Systems programming"],
  ["fullstack", "Full-stack"],
] as const satisfies readonly (readonly [ProjectTrack, string])[];

const domainLabels: Record<ProjectTrack, string> = Object.fromEntries(domains) as Record<ProjectTrack, string>;

const ExternalLink = ({ href, children }: { href: string; children: string }) => (
  <a href={href} target="_blank" rel="noopener noreferrer"
    className="inline-flex items-center gap-1.5 font-medium text-primary underline decoration-primary/40 underline-offset-4 hover:decoration-primary">
    {children}<ArrowUpRight className="size-4 shrink-0" aria-hidden="true" />
  </a>
);

const Tags = ({ items }: { items: string[] }) => (
  <ul aria-label="Technologies" className="flex flex-wrap gap-2">
    {items.map((item) => (
      <li key={item} className="rounded-md bg-muted px-2.5 py-1 text-sm text-foreground">{item}</li>
    ))}
  </ul>
);

const Werkly = ({ project }: { project: Project }) => (
  <article id="werkly" aria-labelledby="werkly-title" className="scroll-mt-6 overflow-hidden rounded-2xl border border-border bg-card">
    <header className="border-b border-border bg-card p-6 text-foreground sm:p-9">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex items-center gap-4">
          <BrandMark name={project.name} large />
          <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">Featured project · Creator & end-to-end engineer</p>
          <h2 id="werkly-title" className="mt-2 text-4xl font-semibold tracking-tight sm:text-5xl">Werkly</h2>
          </div>
        </div>
        <p className="text-sm font-medium text-muted-foreground">{project.period}</p>
      </div>
      <p className="mt-4 max-w-3xl text-lg leading-relaxed text-muted-foreground">
        I created Werkly end to end: a workspace where people delegate real work to AI employees, review the exact result before it goes out, and build shared memory as they work.
      </p>
      <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
        {project.link && (
          <a href={project.link} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 font-semibold text-primary-foreground hover:brightness-90">
            Visit Werkly <ArrowUpRight className="size-4" aria-hidden="true" />
          </a>
        )}
        <a href="https://werkly.space/#product" target="_blank" rel="noopener noreferrer"
          className="font-medium text-primary underline decoration-primary/40 underline-offset-4">Try the interactive preview <span aria-hidden="true">↗</span></a>
      </div>
    </header>

    <div className="space-y-8 p-6 sm:p-9">
      <section className="max-w-3xl">
        <h3 className="text-xl font-semibold tracking-tight">The problem: picking up a conversation later</h3>
        <p className="mt-2 leading-relaxed text-muted-foreground">
          A teammate shouldn’t have to re-explain a project every time they ask an agent for help. For example, “pick up where we left off on the onboarding plan” only works if the agent can connect that short follow-up to an older conversation, even when the wording has changed.
        </p>
      </section>

      <section className="rounded-xl border border-border bg-background p-5">
        <h3 className="text-xl font-semibold tracking-tight">From a request in chat to an approved action</h3>
        <p className="mt-2 leading-relaxed text-muted-foreground">
          Werkly’s product flow starts with an @mention or DM. The agent proposes a brief, and a person starts the task. If the result needs to go outside the workspace, the person can review and approve the exact content first. The work board and audit log show what happened; confirmed information can become shared memory.
        </p>
        <div className="mt-3"><ExternalLink href="https://werkly.space/#workflows">See the product workflows</ExternalLink></div>
      </section>

      <section aria-labelledby="werkly-flow">
        <h3 id="werkly-flow" className="text-xl font-semibold tracking-tight">How a follow-up gets its context</h3>
        <ol className="mt-4 grid gap-3 md:grid-cols-3">
          {[
            ["Start in a channel", "People and agents work in shared channels. Earlier discussions provide context the system can retrieve for another request."],
            ["Find relevant history", "Keyword search finds exact names and terms; pgvector finds passages with similar meaning; entity relationships help connect context that’s spread across conversations."],
            ["Pass context to the agent", "The most relevant material becomes context for the next response. The agent can continue the work without relying solely on the latest message."],
          ].map(([title, body], i) => (
            <li key={title} className="rounded-xl border border-border bg-background p-4">
              <p aria-hidden="true" className="font-semibold text-primary">0{i + 1}</p>
              <h4 className="mt-1 font-semibold">{title}</h4>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="werkly-architecture" className="border-t border-border pt-6">
        <h3 id="werkly-architecture" className="text-2xl font-semibold tracking-tight">What I built, from UI to infrastructure</h3>
        <div className="mt-4 grid gap-x-8 gap-y-6 md:grid-cols-2">
          <section>
            <h4 className="text-lg font-semibold">Workspace and agent lifecycle</h4>
            <p className="mt-2 text-muted-foreground">
              Built the Next.js and React workspace: channels, DMs, employee hiring, the task board, approvals, and the memory map. A chat request becomes a task brief; the employee’s configured skills and permissions are separate from any one execution.
            </p>
          </section>
          <section>
            <h4 className="text-lg font-semibold">Durable agent execution</h4>
            <p className="mt-2 text-muted-foreground">
              Built a FastAPI and Python platform with LangGraph agent runs and PostgreSQL checkpoints. An outbox and dispatcher hand runs to Celery workers over Redis. A run can pause for a clarification or approval and resume from saved state rather than restarting the task.
            </p>
          </section>
          <section>
            <h4 className="text-lg font-semibold">Approval and tenant boundaries</h4>
            <p className="mt-2 text-muted-foreground">
              Put permission checks at the action boundary, not in the prompt. Reviewers see the exact action to approve, and execution records a receipt and audit event. PostgreSQL row-level security keeps workspace data separate.
            </p>
          </section>
          <section>
            <h4 className="text-lg font-semibold">Shared memory and retrieval</h4>
            <p className="mt-2 text-muted-foreground">
              Built reviewed memory with entities and relationships in PostgreSQL. Retrieval combines text, optional pgvector similarity, entity matches, and recency, then reranks and follows related facts within the requester’s access. The React Flow map lets people inspect those connections.
            </p>
          </section>
          <section>
            <h4 className="text-lg font-semibold">Apps, automations, and voice</h4>
            <p className="mt-2 text-muted-foreground">
              Built app and skill infrastructure, plus schedules, message triggers, and webhooks. Implemented hosted app records and a React app kit, and added a LiveKit voice path. Actions from automations and apps go through the same policy and approval boundaries.
            </p>
          </section>
          <section>
            <h4 className="text-lg font-semibold">Model SDKs, evaluation, and deployment</h4>
            <p className="mt-2 text-muted-foreground">
              Built a model gateway around the OpenAI and Anthropic SDKs, with an OpenRouter adapter. Used scripted model responses and pytest to test workflow behavior and policy invariants; Langfuse records evaluation runs. Used Docker Compose for integration tests and managed backend VMs on Oracle Cloud.
            </p>
          </section>
        </div>
      </section>

      <section className="rounded-xl border border-border bg-background p-5">
        <h3 className="text-xl font-semibold tracking-tight">One design tradeoff: search beyond the latest messages</h3>
        <p className="mt-2 leading-relaxed text-muted-foreground">
          A flat list sorted by recency missed older facts. I kept the entity graph in PostgreSQL instead of adding a second database. In a synthetic 400-item evaluation without vector search, adding graph neighbours to rank fusion improved two-hop recall@10 from 0.719 to 0.875. That measures whether relevant material appeared in the first ten results, not answer accuracy.
        </p>
        <div className="mt-3 text-sm"><ExternalLink href="https://github.com/pgvector/pgvector#hybrid-search">pgvector hybrid-search docs</ExternalLink></div>
      </section>
    </div>
  </article>
);

const ProjectEntry = ({ project }: { project: Project }) => (
  <article className="flex min-w-0 flex-col rounded-xl border border-border p-5">
    <div className="flex items-start gap-3">
      <BrandMark name={project.name} />
      <div className="min-w-0">
        <p className="text-sm font-medium text-primary">{project.track.map((track) => domainLabels[track]).join(" / ")}</p>
        <h3 className="mt-1 text-xl font-semibold tracking-tight">{project.name}</h3>
      </div>
    </div>
    <p className="mt-1 text-sm text-muted-foreground">{project.period}</p>
    <p className="mt-3 text-foreground">{project.description}</p>
    <ul className="mb-5 mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-muted-foreground">
      {project.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
    </ul>
    <div className="mt-auto">
      <Tags items={project.tech} />
      {(project.link || project.npmPackage) && (
        <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-sm">
          {project.link && <ExternalLink href={project.link}>{project.name + " project"}</ExternalLink>}
          {project.npmPackage && <ExternalLink href={project.npmPackage}>npm package</ExternalLink>}
        </div>
      )}
    </div>
  </article>
);

const Projects = () => {
  const [params, setParams] = useSearchParams();
  const { hash } = useLocation();
  const domain = domains.find(([id]) => id === params.get("domain"))?.[0];
  const visible = domain ? projects.filter((project) => project.track.includes(domain)) : projects;
  const werkly = visible.find((project) => project.name === "Werkly");
  const other = visible.filter((project) => project.name !== "Werkly");

  useEffect(() => {
    if (hash === "#werkly" && werkly) document.getElementById("werkly")?.scrollIntoView();
  }, [hash, werkly]);

  return (
    <Layout>
      <header className="pb-7 pt-10 md:pt-14">
        <h1 className="text-4xl font-semibold tracking-tight text-foreground">Projects</h1>
        <p className="mt-3 max-w-2xl text-muted-foreground">
          Products, open-source projects, and experiments I’ve built. Browse by domain to see what I worked on and follow the links to the project or code.
        </p>
      </header>
      {werkly && <Werkly project={werkly} />}
      <div id="project-directory" className={werkly ? "mt-10 scroll-mt-6" : "scroll-mt-6"}>
        <h2 className="mb-3 text-2xl font-semibold tracking-tight">Browse projects by domain</h2>
      </div>
      <div role="group" aria-label="Filter projects by domain" className="mb-4 flex flex-wrap gap-2">
        {([["all", "All projects"], ...domains] as const).map(([id, label]) => {
          const active = id === (domain ?? "all");
          return (
            <button key={id} type="button" aria-pressed={active}
              onClick={() => setParams(id === "all" ? {} : { domain: id }, { replace: true })}
              className={`rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors ${active
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-background text-foreground hover:bg-accent"}`}>
              {label}
            </button>
          );
        })}
      </div>
      <p className="mb-5 text-sm text-muted-foreground" aria-live="polite">{visible.length} {visible.length === 1 ? "project" : "projects"}</p>
      {other.length > 0 && (
        <section aria-labelledby="projects-list" className={werkly ? "mt-9" : ""}>
          <h2 id="projects-list" className="mb-4 text-2xl font-semibold tracking-tight">{domain ? domainLabels[domain] : "More projects"}</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {other.map((project) => <ProjectEntry key={project.name} project={project} />)}
          </div>
        </section>
      )}
      {!domain && (
        <section aria-labelledby="packages-heading" className="mt-10 border-t border-border pt-7">
          <h2 id="packages-heading" className="mb-3 text-2xl font-semibold tracking-tight">Published packages</h2>
          <ul className="space-y-3">
            {npmPackages.map((pkg) => (
              <li key={pkg.name}>
                <ExternalLink href={pkg.link}>{pkg.name}</ExternalLink>
                <p className="text-sm text-muted-foreground">{pkg.description}</p>
              </li>
            ))}
          </ul>
        </section>
      )}
      <div className="py-10 text-sm"><ExternalLink href={profile.github}>More on GitHub</ExternalLink></div>
    </Layout>
  );
};

export default Projects;
