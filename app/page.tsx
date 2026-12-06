import { FormalIntroSection } from "@/components/sections/FormalIntroSection";
import { HeroIntro } from "@/components/sections/HeroIntro";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { PublicationsSection } from "@/components/sections/PublicationsSection";
import { NotebookLines } from "@/components/ui/background/NotebookLines";

export default function Home() {
  return (
    <div className="relative isolate min-h-screen bg-[#f8f7f2] pb-20 text-slate-900">
      <NotebookLines />
      <main className="relative z-10 mx-auto flex w-full max-w-5xl flex-col gap-12 px-6 py-14 sm:px-10">
        <HeroIntro />
        <ProjectsSection />
        <PublicationsSection />
        <FormalIntroSection />

        <footer className="border-t border-slate-300 pt-6 text-sm text-slate-700">
          © {new Date().getFullYear()} Sarthak Bhardwaj. Built with Next.js.
        </footer>
      </main>
    </div>
  );
}
