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
    <header className="bg-[#102c24] p-6 text-white sm:p-9">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-emerald-200">Featured project · AI systems</p>
          <h2 id="werkly-title" className="mt-2 text-4xl font-semibold tracking-tight sm:text-5xl">Werkly</h2>
        </div>
        <p className="text-sm font-medium text-emerald-100">{project.period}</p>
      </div>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-emerald-50">{project.description}</p>
      <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
        {project.link && (
          <a href={project.link} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 font-semibold text-[#103c30] hover:bg-emerald-100">
            Visit Werkly <ArrowUpRight className="size-4" aria-hidden="true" />
          </a>
        )}
        <a href="https://werkly.space/#product" target="_blank" rel="noopener noreferrer"
          className="font-medium text-white underline decoration-emerald-300 underline-offset-4">Try the interactive preview <span aria-hidden="true">↗</span></a>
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

      <div className="grid gap-7 border-t border-border pt-6 md:grid-cols-2">
        <section>
          <h3 className="text-xl font-semibold tracking-tight">What I built</h3>
          <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed">
            <li>Built backend support for channel-based collaboration between teammates and AI agents.</li>
            <li>Implemented the retrieval layer for shared memory, combining exact text, vector similarity, and entity-linked context.</li>
            <li>Provisioned and maintained the backend deployment on Oracle Cloud VMs.</li>
          </ul>
        </section>
        <section>
          <h3 className="text-xl font-semibold tracking-tight">Stack and design choices</h3>
          <dl className="mt-3 divide-y divide-border">
            <div className="pb-2"><dt className="font-semibold">PostgreSQL</dt><dd className="text-muted-foreground">Kept application data and retrieval close together instead of making search a separate database dependency.</dd></div>
            <div className="py-2"><dt className="font-semibold">pgvector + full-text search</dt><dd className="text-muted-foreground">Looked for both similar meaning and exact strings, so neither search method had to handle every query on its own.</dd></div>
            <div className="pt-2"><dt className="font-semibold">Oracle Cloud</dt><dd className="text-muted-foreground">Hosted the backend on VMs I provisioned and maintained.</dd></div>
          </dl>
          <div className="mt-4 text-sm">
            <ExternalLink href="https://github.com/pgvector/pgvector#hybrid-search">pgvector hybrid-search docs</ExternalLink>
          </div>
        </section>
      </div>
    </div>
  </article>
);

const ProjectEntry = ({ project }: { project: Project }) => (
  <article className="flex min-w-0 flex-col rounded-xl border border-border p-5">
    <p className="text-sm font-medium text-primary">{project.track.map((track) => domainLabels[track]).join(" / ")}</p>
    <h3 className="mt-1 text-xl font-semibold tracking-tight">{project.name}</h3>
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
