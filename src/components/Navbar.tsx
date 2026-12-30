import type { Content, Lang } from "../content";
import { ThemeToggle } from "./ThemeToggle";

interface NavbarProps {
  lang: Lang;
  setLang: (lang: Lang) => void;
  nav: Content["nav"];
  themeLabels: Content["theme"];
}

export function Navbar({ lang, setLang, nav, themeLabels }: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/90 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-3">
        <a href="#top" className="font-mono text-sm font-medium text-ink">
          bruno<span className="text-accent">.</span>xavier
        </a>
        <div className="flex items-center gap-4 md:gap-6">
          <nav className="hidden gap-6 text-sm text-muted md:flex">
            <a href="#investtrack" className="hover:text-ink">{nav.investtrack}</a>
            <a href="#experiencia" className="hover:text-ink">{nav.experience}</a>
            <a href="#projetos" className="hover:text-ink">{nav.projects}</a>
            <a href="#contato" className="hover:text-ink">{nav.contact}</a>
          </nav>
          <div className="flex font-mono text-xs" role="group" aria-label="Idioma / Language">
            {(["pt", "en"] as const).map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setLang(option)}
                aria-pressed={lang === option}
                className={`px-2 py-1 uppercase ${lang === option ? "text-ink underline decoration-accent decoration-2 underline-offset-4" : "text-muted hover:text-ink"}`}
              >
                {option}
              </button>
            ))}
          </div>
          <ThemeToggle labels={themeLabels} />
        </div>
      </div>
    </header>
  );
}
