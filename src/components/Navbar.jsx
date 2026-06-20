import { useState } from "react";
import { Download, Menu, X } from "lucide-react";
import { navStages, personal } from "../data/resumeData";
import ThemeToggle from "./ThemeToggle";

/**
 * @param {{ activeId: string, isDark: boolean, onToggleTheme: () => void }} props
 */
export default function Navbar({ activeId, isDark, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const activeIndex = navStages.findIndex((s) => s.id === activeId);

  function goTo(id) {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <header className="sticky top-0 z-40 border-b border-line dark:border-line-dark bg-paper/90 dark:bg-paper-dark/90 backdrop-blur">
      <a href="#main" className="skip-link rounded bg-brand-500 px-3 py-2 text-sm text-white">
        Skip to content
      </a>
      <nav
        aria-label="Page sections"
        className="mx-auto flex max-w-content items-center justify-between gap-4 px-5 py-3"
      >
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            goTo("home");
          }}
          className="font-mono text-xs uppercase tracking-widest text-brand-500 dark:text-brand-300"
        >
          AK · pipeline
        </a>

        {/* Desktop: pipeline stage list */}
        <ol className="hidden items-center gap-1 md:flex" role="list">
          {navStages.map((stage, i) => {
            const status =
              i < activeIndex ? "passed" : i === activeIndex ? "active" : "pending";
            return (
              <li key={stage.id} className="flex items-center">
                <button
                  type="button"
                  onClick={() => goTo(stage.id)}
                  aria-current={status === "active" ? "true" : undefined}
                  className="group flex items-center gap-2 rounded-full px-3 py-1.5 text-sm font-medium transition-colors hover:bg-brand-50 dark:hover:bg-brand-700/40"
                >
                  <span
                    className={[
                      "h-2 w-2 rounded-full transition-colors",
                      status === "passed" && "bg-pass",
                      status === "active" && "bg-amber animate-pulse",
                      status === "pending" && "bg-line dark:bg-line-dark",
                    ]
                      .filter(Boolean)
                      .join(" ")}
                    aria-hidden="true"
                  />
                  <span
                    className={
                      status === "pending"
                        ? "text-ink/50 dark:text-ink-dark/50"
                        : "text-ink dark:text-ink-dark"
                    }
                  >
                    {stage.label}
                  </span>
                </button>
                {i < navStages.length - 1 && (
                  <span className="mx-0.5 h-px w-4 bg-line dark:bg-line-dark" aria-hidden="true" />
                )}
              </li>
            );
          })}
        </ol>

        <div className="flex items-center gap-2">
          <a
            href={personal.resumeFile}
            download
            className="hidden items-center gap-2 rounded-full bg-brand-500 px-3.5 py-1.5 text-sm font-medium text-white hover:bg-brand-600 sm:inline-flex"
          >
            <Download size={14} aria-hidden="true" />
            Resume
          </a>
          <ThemeToggle isDark={isDark} onToggle={onToggleTheme} />
          <button
            type="button"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line dark:border-line-dark md:hidden"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <ul className="border-t border-line dark:border-line-dark px-5 py-3 md:hidden" role="list">
          {navStages.map((stage) => (
            <li key={stage.id}>
              <button
                type="button"
                onClick={() => goTo(stage.id)}
                className="block w-full py-2 text-left text-sm font-medium text-ink dark:text-ink-dark"
              >
                {stage.label}
              </button>
            </li>
          ))}
          <li>
            <a
              href={personal.resumeFile}
              download
              className="mt-2 inline-flex items-center gap-2 rounded-full bg-brand-500 px-3.5 py-1.5 text-sm font-medium text-white"
            >
              <Download size={14} aria-hidden="true" />
              Download Resume
            </a>
          </li>
        </ul>
      )}
    </header>
  );
}
