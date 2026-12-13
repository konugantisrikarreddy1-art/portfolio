import { Award, GraduationCap, Users } from "lucide-react";
import {
  EDUCATION_AND_LEADERSHIP,
  type EducationItem,
} from "@/data/portfolio";
import { SectionHeading } from "@/components/SectionHeading";

function getCategoryMeta(category: EducationItem["category"]) {
  switch (category) {
    case "Education":
      return {
        icon: GraduationCap,
        badgeClass: "border-emerald-500/30 bg-emerald-500/10 text-emerald-300",
        iconColor: "text-emerald-400",
      };
    case "Certification":
      return {
        icon: Award,
        badgeClass: "border-indigo-500/30 bg-indigo-500/10 text-indigo-300",
        iconColor: "text-indigo-400",
      };
    case "Leadership":
      return {
        icon: Users,
        badgeClass: "border-emerald-500/30 bg-emerald-500/10 text-emerald-300",
        iconColor: "text-emerald-400",
      };
  }
}

export function Education() {
  return (
    <section
      id="education"
      className="border-b border-zinc-800/70 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="04 // education & leadership"
          title="Education & Leadership"
          description="Academic foundation, specialized full-stack training, and campus leadership experience."
          icon={GraduationCap}
        />

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {EDUCATION_AND_LEADERSHIP.map((item) => {
            const meta = getCategoryMeta(item.category);
            const Icon = meta.icon;

            return (
              <article
                key={item.title}
                className="flex flex-col justify-between rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6 transition-all duration-200 hover:border-zinc-700 hover:bg-zinc-900/80"
              >
                <div>
                  <div className="mb-4 flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 font-mono text-xs ${meta.badgeClass}`}
                    >
                      <Icon className={`h-3.5 w-3.5 ${meta.iconColor}`} aria-hidden="true" />
                      {item.category}
                    </span>
                    {item.period && (
                      <span className="font-mono text-xs text-zinc-400">
                        {item.period}
                      </span>
                    )}
                  </div>

                  <h3 className="text-lg font-semibold leading-snug text-zinc-50">
                    {item.title}
                  </h3>

                  <p className="mt-2 font-mono text-xs text-zinc-400">
                    {item.organization}
                  </p>

                  {item.description && (
                    <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                      {item.description}
                    </p>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
