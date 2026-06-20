import { personal } from "../data/resumeData";

export default function Footer() {
  return (
    <footer className="border-t border-line dark:border-line-dark px-5 py-8">
      <div className="mx-auto flex max-w-content flex-col items-center justify-between gap-2 text-xs text-ink/50 dark:text-ink-dark/50 sm:flex-row">
        <p>
          © {new Date().getFullYear()} {personal.name}
        </p>
        <p className="font-mono">built with React + Tailwind</p>
      </div>
    </footer>
  );
}
