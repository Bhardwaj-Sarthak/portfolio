import { socials } from "@/data/portfolio";

const resumeViewUrl =
  "https://github.com/Bhardwaj-Sarthak/Personal-Projects/blob/main/cv_bhardwaj_12_26.pdf";
const resumeFileUrl =
  "https://raw.githubusercontent.com/Bhardwaj-Sarthak/Personal-Projects/main/cv_bhardwaj_12_26.pdf";

export function FormalIntroSection() {
  return (
    <section id="formal-intro" className="space-y-4">
      <p className="text-lg text-slate-800">
        And I am a data scientist by training, here is a more formal introduction.
      </p>

      <div className="flex flex-wrap gap-3">
        <a
          href={resumeViewUrl}
          target="_blank"
          rel="noreferrer noopener"
          className="rounded-full bg-slate-900 px-5 py-3 text-sm font-medium text-white hover:bg-slate-700"
        >
          View Resume
        </a>
        <a
          href={resumeFileUrl}
          download="Sarthak-Bhardwaj-CV.pdf"
          target="_blank"
          rel="noreferrer noopener"
          className="rounded-full border border-slate-300 bg-white px-5 py-3 text-sm font-medium text-slate-900 hover:bg-slate-100"
        >
          Download Resume
        </a>
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-300 bg-white/80 shadow-sm">
        <object
          data={resumeFileUrl}
          type="application/pdf"
          aria-label="Sarthak Bhardwaj résumé"
          className="h-[70vh] min-h-[520px] w-full"
        >
          <div className="p-5 text-sm text-slate-700">
            Your browser could not display the PDF preview.{" "}
            <a
              href={resumeViewUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="font-medium underline"
            >
              Open the résumé
            </a>
            .
          </div>
        </object>
      </div>

      <div className="rounded-2xl border border-slate-300 bg-white/80 p-5 shadow-sm backdrop-blur">
        <h3 className="text-lg font-semibold text-slate-900">Socials & Contact</h3>
        <div className="mt-3 flex flex-wrap gap-2">
          {socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noreferrer noopener"
              className="rounded-full border border-slate-300 bg-slate-50 px-4 py-2 text-sm text-slate-800 hover:bg-slate-100"
            >
              {social.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
