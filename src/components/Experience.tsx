import { Briefcase, Calendar, CheckCircle2 } from "lucide-react";
import { EXPERIENCES } from "@/data/portfolio";
import { SectionHeading } from "@/components/SectionHeading";

export function Experience() {
  return (
    <section
      id="experience"
      className="border-b border-zinc-800/70 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="01 // experience"
          title="Work Experience"
          description="Building full-stack web architectures, low-latency Python APIs, and applied deep learning integrations."
          icon={Briefcase}
        />

        <div className="space-y-6">
          {EXPERIENCES.map((exp) => (
            <article
              key={`${exp.company}-${exp.role}`}
              className="group relative rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6 transition-all duration-200 hover:border-emerald-500/35 hover:bg-zinc-900/80 sm:p-8"
            >
              <div className="flex flex-col justify-between gap-4 border-b border-zinc-800/80 pb-5 sm:flex-row sm:items-start">
                <div>
                  <h3 className="text-xl font-semibold text-zinc-50">
                    {exp.role}
                  </h3>
                  <p className="mt-1 font-mono text-sm font-medium text-emerald-400">
                    {exp.company}
                  </p>
                </div>

                <div className="inline-flex w-fit items-center gap-2 rounded-full border border-zinc-800 bg-zinc-950/70 px-3.5 py-1.5 font-mono text-xs text-zinc-300">
                  <Calendar
                    className="h-3.5 w-3.5 text-indigo-400"
                    aria-hidden="true"
                  />
                  <span>{exp.duration}</span>
                </div>
              </div>

              <ul className="mt-6 space-y-3.5">
                {exp.achievements.map((achievement) => (
                  <li
                    key={achievement}
                    className="flex items-start gap-3 text-sm leading-relaxed text-zinc-300 sm:text-base"
                  >
                    <CheckCircle2
                      className="mt-1 h-4 w-4 shrink-0 text-emerald-400"
                      aria-hidden="true"
                    />
                    <span>{achievement}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
