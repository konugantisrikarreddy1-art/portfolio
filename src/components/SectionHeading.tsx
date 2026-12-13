import type { LucideIcon } from "lucide-react";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  icon: LucideIcon;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  icon: Icon,
}: SectionHeadingProps) {
  return (
    <div className="mb-10 max-w-2xl">
      <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900/70 px-3 py-1 font-mono text-xs text-emerald-400">
        <Icon className="h-3.5 w-3.5" aria-hidden="true" />
        <span>{eyebrow}</span>
      </div>
      <h2 className="text-2xl font-semibold tracking-tight text-zinc-50 sm:text-3xl">
        {title}
      </h2>
      {description && (
        <p className="mt-2.5 text-sm leading-relaxed text-zinc-400 sm:text-base">
          {description}
        </p>
      )}
    </div>
  );
}
