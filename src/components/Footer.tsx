import { ArrowUp, Mail, Phone } from "lucide-react";
import { GitHubIcon } from "@/components/icons/GitHubIcon";
import { PROFILE } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-zinc-800/80 bg-zinc-950 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8">
        <div className="text-center sm:text-left">
          <p className="font-mono text-xs text-zinc-400">
            &copy; 2026 {PROFILE.name}. Built with Next.js,
            TypeScript &amp; Tailwind CSS.
          </p>
          <p className="mt-1 font-mono text-[11px] text-zinc-500">
            {PROFILE.location}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={`mailto:${PROFILE.email}`}
            aria-label="Send email"
            className="rounded-lg border border-zinc-800 bg-zinc-900/60 p-2 text-zinc-400 transition-colors hover:border-emerald-500/40 hover:text-emerald-400"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
          </a>

          <a
            href={PROFILE.phoneHref}
            aria-label="Call phone number"
            className="rounded-lg border border-zinc-800 bg-zinc-900/60 p-2 text-zinc-400 transition-colors hover:border-indigo-500/40 hover:text-indigo-400"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
          </a>

          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="rounded-lg border border-zinc-800 bg-zinc-900/60 p-2 text-zinc-400 transition-colors hover:border-zinc-700 hover:text-zinc-100"
          >
            <GitHubIcon className="h-4 w-4" aria-hidden="true" />
          </a>

          <a
            href="#hero"
            aria-label="Back to top"
            className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-800 bg-zinc-900/60 px-3 py-2 font-mono text-xs text-zinc-400 transition-colors hover:border-zinc-700 hover:text-zinc-100"
          >
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Top</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
