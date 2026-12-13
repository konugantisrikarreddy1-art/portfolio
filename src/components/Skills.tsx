"use client";

import { useState } from "react";
import { Code2, Cpu, Database, Wrench } from "lucide-react";
import { SKILL_CATEGORIES } from "@/data/portfolio";
import { SectionHeading } from "@/components/SectionHeading";

const CATEGORY_ICONS: Record<string, typeof Code2> = {
  languages: Code2,
  frameworks: Cpu,
  databases: Database,
  tools: Wrench,
};

export function Skills() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const visibleCategories =
    selectedCategory === "all"
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedCategory);

  return (
    <section
      id="skills"
      className="border-b border-zinc-800/70 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="03 // skills"
            title="Technical Skills"
            description="Core languages, web frameworks, databases, and machine learning tooling used across production projects."
            icon={Code2}
          />

          {/* Interactive category filter */}
          <div
            role="tablist"
            aria-label="Filter technical skills by category"
            className="mb-10 flex flex-wrap gap-2"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === "all"}
              onClick={() => setSelectedCategory("all")}
              className={`cursor-pointer rounded-lg border px-3 py-1.5 font-mono text-xs font-medium transition-all duration-150 ${
                selectedCategory === "all"
                  ? "border-emerald-500/50 bg-emerald-500/15 text-emerald-300"
                  : "border-zinc-800 bg-zinc-900/60 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200"
              }`}
            >
              All
            </button>
            {SKILL_CATEGORIES.map((category) => {
              const isSelected = selectedCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`cursor-pointer rounded-lg border px-3 py-1.5 font-mono text-xs font-medium transition-all duration-150 ${
                    isSelected
                      ? "border-emerald-500/50 bg-emerald-500/15 text-emerald-300"
                      : "border-zinc-800 bg-zinc-900/60 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200"
                  }`}
                >
                  {category.title}
                </button>
              );
            })}
          </div>
        </div>

        <div
          className={`grid gap-5 ${
            visibleCategories.length === 1
              ? "grid-cols-1"
              : "grid-cols-1 md:grid-cols-2"
          }`}
        >
          {visibleCategories.map((category) => {
            const Icon = CATEGORY_ICONS[category.id] ?? Code2;
            return (
              <div
                key={category.id}
                className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6 transition-all duration-200 hover:border-zinc-700 hover:bg-zinc-900/80"
              >
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-950/70 text-indigo-400">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <h3 className="text-base font-semibold text-zinc-100">
                      {category.title}
                    </h3>
                  </div>
                  <span className="font-mono text-xs text-zinc-500">
                    {category.skills.length} items
                  </span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-zinc-800 bg-zinc-950/75 px-3 py-1.5 font-mono text-xs text-zinc-200 transition-colors duration-150 hover:border-emerald-500/40 hover:text-emerald-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
