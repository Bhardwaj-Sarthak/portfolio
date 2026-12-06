import { publications } from "@/data/portfolio";

export function PublicationsSection() {
  return (
    <section id="publications" className="space-y-4">
      <h2 className="text-2xl font-semibold text-slate-900">Publications</h2>
      <div className="grid gap-4 md:grid-cols-2">
        {publications.map((publication) => (
          <article
            key={publication.href}
            className="flex flex-col rounded-2xl border border-slate-300 bg-white/80 p-5 shadow-sm backdrop-blur"
          >
            <span className="w-fit rounded-full bg-amber-100 px-3 py-1 text-xs font-medium text-amber-900">
              Research Publication
            </span>
            <h3 className="mt-3 text-xl font-semibold text-slate-900">
              {publication.title}
            </h3>
            <p className="mt-2 text-sm text-slate-700">{publication.venue}</p>
            <a
              href={publication.href}
              target="_blank"
              rel="noreferrer noopener"
              className="mt-5 w-fit rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 hover:bg-slate-100"
            >
              {publication.linkLabel}
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
