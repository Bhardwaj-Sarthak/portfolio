import { coreProjects, huggingFaceSpaces } from "@/data/portfolio";

function ProjectCard({
  title,
  description,
  tags,
  links,
  liveLabel,
}: {
  title: string;
  description: string;
  tags: string[];
  links: { label: string; href: string }[];
  liveLabel?: string;
}) {
  return (
    <article className="rounded-2xl border border-slate-300 bg-white/80 p-5 shadow-sm backdrop-blur">
      {liveLabel ? (
        <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-medium text-emerald-800">
          {liveLabel}
        </span>
      ) : null}
      <h3 className="mt-3 text-xl font-semibold text-slate-900">{title}</h3>
      <p className="mt-2 text-sm text-slate-700">{description}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full border border-slate-300 bg-slate-50 px-2 py-1 text-xs text-slate-700"
          >
            {tag}
          </span>
        ))}
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {links.map((link) => (
          <a
            key={link.label}
            href={link.href}
            target="_blank"
            rel="noreferrer noopener"
            className="rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 hover:bg-slate-100"
          >
            {link.label}
          </a>
        ))}
      </div>
    </article>
  );
}

export function ProjectsSection() {
  return (
    <>
      <section id="projects" className="space-y-4">
        <h2 className="text-2xl font-semibold text-slate-900">Projects</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {coreProjects.map((project) => (
            <ProjectCard key={project.title} {...project} />
          ))}
        </div>
      </section>

      <section id="hugging-face-spaces" className="space-y-4">
        <h2 className="text-2xl font-semibold text-slate-900">Hugging Face Spaces</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {huggingFaceSpaces.map((space) => (
            <ProjectCard key={space.title} {...space} />
          ))}
        </div>
      </section>
    </>
  );
}
