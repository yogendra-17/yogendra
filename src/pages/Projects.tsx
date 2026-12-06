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
  <article id="werkly" aria-labelledby="werkly-title" className="scroll-mt-8 rounded-xl border border-border bg-card p-5 sm:p-7">
    <div className="flex flex-wrap items-start justify-between gap-3">
      <div>
        <p className="text-sm font-semibold text-primary">Featured project · AI agents & full-stack</p>
        <h2 id="werkly-title" className="mt-1 text-3xl font-semibold tracking-tight">Werkly</h2>
      </div>
      <p className="text-sm font-medium text-muted-foreground">{project.period}</p>
    </div>
    <p className="mt-3 max-w-2xl text-lg leading-relaxed">{project.description}</p>
    <div className="mt-6 grid gap-5 border-t border-border pt-5 sm:grid-cols-2">
      <section>
        <h3 className="text-lg font-semibold">What I built</h3>
        <p className="mt-1.5 text-muted-foreground">
          I worked on the backend for channel-based collaboration and shared memory. The goal was for an agent to pick up a follow-up from a previous conversation without asking someone to repeat the context.
        </p>
      </section>
      <section>
        <h3 className="text-lg font-semibold">How retrieval worked</h3>
        <p className="mt-1.5 text-muted-foreground">
          I combined keyword matches for exact terms, pgvector similarity for related passages, and entity relationships to connect related context. PostgreSQL kept that retrieval work close to the application data.
        </p>
      </section>
    </div>
    <p className="mt-5 text-muted-foreground">
      <strong className="font-semibold text-foreground">Deployment:</strong> I provisioned and maintained the backend on Oracle Cloud VMs.
    </p>
    <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
      {project.link && <ExternalLink href={project.link}>Werkly product site</ExternalLink>}
      <Tags items={project.tech} />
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
      {werkly && <Werkly project={werkly} />}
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
