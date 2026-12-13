import {
  ArrowUpRight,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { GitHubIcon } from "@/components/icons/GitHubIcon";
import { PROFILE } from "@/data/portfolio";
import { CopyEmailButton } from "@/components/CopyEmailButton";
import { SectionHeading } from "@/components/SectionHeading";

export function Contact() {
  return (
    <section id="contact" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="05 // contact"
          title="Get in Touch"
          description="Open to full-stack engineering and machine learning opportunities. Reach out directly via email, phone, or GitHub."
          icon={Send}
        />

        <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6 sm:p-8">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-950/70 px-3 py-1 font-mono text-xs text-zinc-300">
                <MapPin
                  className="h-3.5 w-3.5 text-emerald-400"
                  aria-hidden="true"
                />
                <span>{PROFILE.location}</span>
              </div>

              <h3 className="mt-4 text-2xl font-semibold tracking-tight text-zinc-50">
                Let&apos;s build something impactful together.
              </h3>
              <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-base">
                Whether you are hiring for a Python Full Stack Developer or
                Machine Learning Engineer role, or collaborating on a technical
                project, I&apos;d love to connect.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <CopyEmailButton showAddress />

                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-4 py-2 text-sm font-semibold text-zinc-950 transition-colors duration-200 hover:bg-emerald-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Send Email</span>
                </a>
              </div>
            </div>

            <div className="space-y-3 lg:col-span-5">
              <div className="flex items-center justify-between rounded-xl border border-zinc-800 bg-zinc-950/70 p-4 transition-colors hover:border-zinc-700">
                <div className="min-w-0">
                  <p className="font-mono text-xs text-zinc-500">Email</p>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="mt-0.5 block truncate font-mono text-sm text-zinc-200 transition-colors hover:text-emerald-400"
                  >
                    {PROFILE.email}
                  </a>
                </div>
                <Mail
                  className="ml-3 h-4 w-4 shrink-0 text-emerald-400"
                  aria-hidden="true"
                />
              </div>

              <a
                href={PROFILE.phoneHref}
                className="flex items-center justify-between rounded-xl border border-zinc-800 bg-zinc-950/70 p-4 transition-colors hover:border-indigo-500/40 hover:bg-zinc-950"
              >
                <div>
                  <p className="font-mono text-xs text-zinc-500">Phone</p>
                  <p className="mt-0.5 font-mono text-sm text-zinc-200">
                    {PROFILE.phone}
                  </p>
                </div>
                <Phone
                  className="h-4 w-4 shrink-0 text-indigo-400"
                  aria-hidden="true"
                />
              </a>

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-xl border border-zinc-800 bg-zinc-950/70 p-4 transition-colors hover:border-emerald-500/40 hover:bg-zinc-950"
              >
                <div>
                  <p className="font-mono text-xs text-zinc-500">GitHub</p>
                  <p className="mt-0.5 font-mono text-sm text-zinc-200 group-hover:text-emerald-300">
                    github.com/{PROFILE.githubHandle}
                  </p>
                </div>
                <div className="flex items-center gap-1 text-zinc-400 group-hover:text-emerald-400">
                  <GitHubIcon className="h-4 w-4" aria-hidden="true" />
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
