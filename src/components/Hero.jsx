import { ArrowDown, Download, Mail } from "lucide-react";
import { heroStats, personal } from "../data/resumeData";

export default function Hero() {
  return (
    <section
      id="home"
      className="mx-auto max-w-content px-5 pb-16 pt-14 sm:pt-20"
      aria-label="Introduction"
    >
      <p className="font-mono text-xs uppercase tracking-widest text-pass">
        ● build passing — 8+ years in test automation
      </p>

      <h1 className="mt-4 font-display text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
        {personal.name}
      </h1>
      <p className="mt-2 text-lg text-brand-500 dark:text-brand-300 sm:text-xl">
        {personal.title} · {personal.location}
      </p>

      <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink/80 dark:text-ink-dark/80 sm:text-lg">
        Builds regression frameworks in Tosca and UFT that turn weeks of manual testing into
        hours, across banking, payments and ERP platforms.
      </p>

      <div className="mt-8 flex flex-wrap gap-3">
        <a
          href={personal.resumeFile}
          download
          className="inline-flex items-center gap-2 rounded-full bg-brand-500 px-5 py-2.5 text-sm font-medium text-white hover:bg-brand-600"
        >
          <Download size={16} aria-hidden="true" />
          Download Resume
        </a>
        <a
          href={`mailto:${personal.email}`}
          className="inline-flex items-center gap-2 rounded-full border border-line dark:border-line-dark px-5 py-2.5 text-sm font-medium hover:bg-brand-50 dark:hover:bg-brand-700/40"
        >
          <Mail size={16} aria-hidden="true" />
          Get in touch
        </a>
      </div>

      {/* Pipeline stat strip — each stat reads like a passed CI stage */}
      <dl className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-4" aria-label="Career highlights">
        {heroStats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl border border-line dark:border-line-dark bg-white/60 dark:bg-brand-700/20 p-4"
          >
            <div className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wide text-pass">
              <span aria-hidden="true">✓</span>
              <dt>{stat.label}</dt>
            </div>
            <dd className="mt-1 font-display text-2xl font-semibold">{stat.value}</dd>
          </div>
        ))}
      </dl>

      <a
        href="#about"
        onClick={(e) => {
          e.preventDefault();
          document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
        }}
        className="mt-10 inline-flex items-center gap-1.5 text-sm text-ink/60 dark:text-ink-dark/60 hover:text-ink dark:hover:text-ink-dark"
      >
        Scroll to read the full run
        <ArrowDown size={14} aria-hidden="true" />
      </a>
    </section>
  );
}
