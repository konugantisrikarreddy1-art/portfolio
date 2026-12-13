import Image from "next/image";
import {
  ArrowDownRight,
  Braces,
  Code2,
  Mail,
  MapPin,
  Phone,
  Sparkles,
} from "lucide-react";
import { GitHubIcon } from "@/components/icons/GitHubIcon";
import { PROFILE } from "@/data/portfolio";
import { CopyEmailButton } from "@/components/CopyEmailButton";

export function Hero() {
  return (
    <section
      id="hero"
      className="relative overflow-hidden border-b border-zinc-800/70 py-16 sm:py-20 lg:min-h-[calc(100vh-4rem)] lg:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_78%_28%,rgba(16,185,129,0.14),transparent_24%),radial-gradient(circle_at_18%_82%,rgba(99,102,241,0.10),transparent_28%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-40 bg-[linear-gradient(to_right,rgba(63,63,70,0.22)_1px,transparent_1px),linear-gradient(to_bottom,rgba(63,63,70,0.22)_1px,transparent_1px)] bg-[size:72px_72px] [mask-image:linear-gradient(to_bottom,black,transparent_92%)]"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.45fr)_minmax(280px,0.55fr)] lg:gap-16">
          <div>
            <div className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-emerald-500/20 bg-emerald-500/[0.07] px-3.5 py-2 text-xs font-medium text-zinc-300 backdrop-blur-sm">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              <span className="text-emerald-300">Available for opportunities</span>
              <span className="h-3 w-px bg-zinc-700" aria-hidden="true" />
              <span className="inline-flex items-center gap-1.5 text-zinc-400">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                {PROFILE.location}
              </span>
            </div>

            <p className="mb-3 font-mono text-sm text-zinc-500">&lt;developer /&gt;</p>
            <h1 className="max-w-3xl text-5xl font-bold leading-[0.98] tracking-tight text-zinc-50 sm:text-6xl lg:text-[4.8rem]">
              Konuganti
              <span className="block bg-gradient-to-r from-emerald-400 via-teal-300 to-indigo-400 bg-clip-text text-transparent">
                Srikar Reddy
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-lg font-medium leading-relaxed text-zinc-200 sm:text-xl">
              {PROFILE.role}
            </p>
            <p className="mt-4 max-w-2xl text-base leading-7 text-zinc-400 sm:text-lg">
              {PROFILE.summary}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-xl bg-emerald-400 px-5 py-3 text-sm font-semibold text-zinc-950 shadow-lg shadow-emerald-500/15 transition-all duration-200 hover:-translate-y-0.5 hover:bg-emerald-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950"
              >
                <span>Explore my work</span>
                <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" aria-hidden="true" />
              </a>

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-zinc-700/80 bg-zinc-900/70 px-5 py-3 text-sm font-medium text-zinc-200 backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-400/50 hover:text-indigo-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400/60"
              >
                <GitHubIcon className="h-4 w-4" aria-hidden="true" />
                <span>GitHub</span>
              </a>

              <CopyEmailButton label="Copy Email" />
            </div>

            <div className="mt-9 grid max-w-2xl grid-cols-2 gap-px overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-800/80 sm:grid-cols-3">
              <div className="bg-zinc-950/85 px-4 py-4 sm:px-5">
                <p className="text-xl font-semibold text-zinc-100">91.32%</p>
                <p className="mt-1 text-xs text-zinc-500">ML test accuracy</p>
              </div>
              <div className="bg-zinc-950/85 px-4 py-4 sm:px-5">
                <p className="text-xl font-semibold text-zinc-100">20+</p>
                <p className="mt-1 text-xs text-zinc-500">REST API endpoints</p>
              </div>
              <div className="col-span-2 bg-zinc-950/85 px-4 py-4 sm:col-span-1 sm:px-5">
                <p className="text-xl font-semibold text-zinc-100">Full stack</p>
                <p className="mt-1 text-xs text-zinc-500">Web + applied ML</p>
              </div>
            </div>
          </div>

          <aside className="relative mx-auto w-full max-w-sm lg:mx-0 lg:justify-self-end">
            <div
              aria-hidden="true"
              className="absolute -inset-8 rounded-full bg-emerald-500/[0.07] blur-3xl"
            />

            <div className="relative">
              <div className="relative mx-auto w-[260px] sm:w-[300px]">
                <div className="absolute -right-3 -top-3 h-20 w-20 rounded-tr-3xl border-r border-t border-emerald-400/40" aria-hidden="true" />
                <div className="absolute -bottom-3 -left-3 h-20 w-20 rounded-bl-3xl border-b border-l border-indigo-400/40" aria-hidden="true" />

                <div className="relative overflow-hidden rounded-[2rem] border border-zinc-700/80 bg-black p-2 shadow-2xl shadow-black/50">
                  <div className="absolute left-5 top-5 z-10 flex items-center gap-1.5 rounded-full border border-white/10 bg-zinc-950/70 px-2.5 py-1.5 text-[10px] font-medium text-emerald-300 backdrop-blur-md">
                    <Sparkles className="h-3 w-3" aria-hidden="true" />
                    Open to work
                  </div>
                  <Image
                    src="/images/profile.jpg"
                    alt="Konuganti Srikar Reddy"
                    width={360}
                    height={430}
                    priority
                    className="h-[330px] w-full rounded-[1.5rem] object-cover object-top sm:h-[380px]"
                  />
                  <div className="pointer-events-none absolute inset-x-2 bottom-2 h-24 rounded-b-[1.5rem] bg-gradient-to-t from-zinc-950/75 to-transparent" />
                </div>
              </div>

              <div className="relative mx-auto -mt-8 w-[calc(100%-1.5rem)] rounded-2xl border border-zinc-700/80 bg-zinc-900/95 p-4 shadow-2xl shadow-black/50 backdrop-blur-xl">
                <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
                  <div className="flex items-center gap-2">
                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-400">
                      <Braces className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-xs text-zinc-300">profile.config</span>
                  </div>
                  <div className="flex gap-1.5" aria-hidden="true">
                    <span className="h-2 w-2 rounded-full bg-zinc-700" />
                    <span className="h-2 w-2 rounded-full bg-zinc-700" />
                    <span className="h-2 w-2 rounded-full bg-emerald-400/70" />
                  </div>
                </div>

                <div className="mt-3 grid grid-cols-2 gap-2 font-mono text-[11px]">
                  <div className="rounded-lg border border-zinc-800 bg-zinc-950/60 p-3">
                    <Code2 className="h-3.5 w-3.5 text-indigo-400" />
                    <p className="mt-2 text-zinc-500">Languages</p>
                    <p className="mt-1 text-zinc-200">Python · JS</p>
                  </div>
                  <div className="rounded-lg border border-zinc-800 bg-zinc-950/60 p-3">
                    <Sparkles className="h-3.5 w-3.5 text-emerald-400" />
                    <p className="mt-2 text-zinc-500">Specialty</p>
                    <p className="mt-1 text-zinc-200">Web + ML</p>
                  </div>
                </div>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-zinc-800 pt-3 text-[11px]">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex min-w-0 items-center gap-1.5 text-zinc-400 transition-colors hover:text-emerald-400"
                  >
                    <Mail className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span className="truncate">Email me</span>
                  </a>
                  <a
                    href={PROFILE.phoneHref}
                    className="inline-flex items-center gap-1.5 text-zinc-400 transition-colors hover:text-indigo-400"
                  >
                    <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{PROFILE.phone}</span>
                  </a>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
