"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { PROFILE } from "@/data/profile";
import type { CaseStudy } from "@/data/projects";
import { GuestNixApprovalDemo } from "@/components/GuestNixApprovalDemo";

interface CaseStudyViewProps {
  project: CaseStudy;
  prevProject: CaseStudy;
  nextProject: CaseStudy;
}

export function CaseStudyView({ project, prevProject, nextProject }: CaseStudyViewProps) {
  return (
    <div className="min-h-screen bg-white text-[#0C1B1E] pb-20">
      <header className="bg-[#0E292E] text-[#F4F8F7]">
        <div className="w-[min(90%,78rem)] mx-auto py-5 flex items-center justify-between gap-4 border-b border-white/15 text-[0.875rem]">
          <Link
            href="/#work"
            className="inline-flex items-center gap-2 hover:underline underline-offset-4"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Faizul Hassan</span>
          </Link>
          <a
            href={PROFILE.resumePath}
            target="_blank"
            rel="noopener noreferrer"
            className="text-white/85 hover:text-white hover:underline underline-offset-4"
          >
            Resume ↗
          </a>
        </div>

        <div className="w-[min(90%,78rem)] mx-auto py-12 sm:py-16 space-y-5">
          <div className="text-[0.85rem] text-[#9AB6BB]">
            {project.category} · {project.period}
          </div>
          <h1 className="text-[clamp(2.25rem,5.5vw,4.5rem)] font-bold tracking-[-0.04em] leading-[1.02]">
            {project.title}
          </h1>
          <p className="text-[clamp(1.05rem,1.6vw,1.35rem)] leading-[1.45] text-[#B7CCD0] max-w-[54ch]">
            {project.subtitle}
          </p>
          <div className="flex flex-wrap items-center gap-6 pt-2 text-[0.875rem] text-[#9AB6BB]">
            <span>{project.role}</span>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white underline underline-offset-4"
              >
                {project.liveUrl} ↗
              </a>
            )}
          </div>
        </div>
      </header>

      <main className="w-[min(90%,72rem)] mx-auto pt-12 sm:pt-16 space-y-16">
        <figure className="m-0 space-y-3">
          <div className="bg-[#F3F6F5] p-5 sm:p-8">
            {project.heroImage ? (
              <img
                src={project.heroImage}
                alt={project.heroImageAlt ?? project.title}
                className="w-full h-auto block shadow-[0_18px_44px_-22px_rgba(12,27,30,0.2)]"
              />
            ) : (
              <div className="bg-[#0E292E] text-[#F4F8F7] p-8 sm:p-12">
                <pre className="text-xs sm:text-sm font-mono overflow-x-auto leading-relaxed">
{`{
  "model": "Qwen 2.5 (~3B fine-tuned)",
  "task": "Editable Urdu Canvas Layout JSON",
  "retrieval": "Partial graphic asset index",
  "outcome": "Grade A · GIKI-SkyLabs Capstone 2026"
}`}
                </pre>
              </div>
            )}
          </div>
          <figcaption className="text-[0.84rem] text-[#526468]">
            {project.heroImageAlt ?? "Structured JSON architecture preview."}
          </figcaption>
        </figure>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 py-7 border-y border-[#DCE4E3]">
          {project.metrics.map((m) => (
            <div key={m.label}>
              <div className="text-2xl sm:text-3xl font-semibold tracking-[-0.03em]">
                {m.value}
              </div>
              <div className="text-[0.84rem] text-[#526468] mt-1">{m.label}</div>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-3 gap-10 pb-12 border-b border-[#DCE4E3]">
          <div className="space-y-2.5">
            <h2 className="text-[0.85rem] font-semibold text-[#0E6B62]">Problem</h2>
            <p className="text-[0.95rem] leading-[1.65] text-[#2B3D41]">{project.problem}</p>
          </div>
          <div className="space-y-2.5">
            <h2 className="text-[0.85rem] font-semibold text-[#0E6B62]">Approach</h2>
            <p className="text-[0.95rem] leading-[1.65] text-[#2B3D41]">{project.approach}</p>
          </div>
          <div className="space-y-2.5">
            <h2 className="text-[0.85rem] font-semibold text-[#0E6B62]">Outcome</h2>
            <p className="text-[0.95rem] leading-[1.65] text-[#2B3D41]">{project.outcome}</p>
          </div>
        </div>

        {project.slug === "guestnix" && (
          <div className="space-y-4">
            <h2 className="text-[0.85rem] font-semibold text-[#526468]">
              Interactive approval gate
            </h2>
            <GuestNixApprovalDemo variant="studio-index" />
          </div>
        )}

        <div className="grid md:grid-cols-2 gap-12">
          <div className="space-y-4">
            <h2 className="text-[0.85rem] font-semibold text-[#526468]">Execution</h2>
            <div className="divide-y divide-[#DCE4E3] border-y border-[#DCE4E3]">
              {project.processSteps.map((step, i) => (
                <div key={step.title} className="py-5 grid grid-cols-[28px_minmax(0,1fr)] gap-3">
                  <span className="text-[0.82rem] tabular-nums text-[#0E6B62]">0{i + 1}</span>
                  <div>
                    <div className="font-semibold text-[0.95rem]">{step.title}</div>
                    <p className="text-[0.9rem] mt-1 leading-[1.6] text-[#526468]">{step.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <h2 className="text-[0.85rem] font-semibold text-[#526468]">Key decisions</h2>
            <div className="divide-y divide-[#DCE4E3] border-y border-[#DCE4E3]">
              {project.designDecisions.map((decision) => (
                <p key={decision} className="py-5 text-[0.92rem] leading-[1.6] text-[#2B3D41]">
                  {decision}
                </p>
              ))}
            </div>
          </div>
        </div>

        <nav className="pt-10 border-t border-[#DCE4E3] grid sm:grid-cols-2 gap-6">
          <Link href={`/projects/${prevProject.slug}`} className="group space-y-1">
            <div className="text-[0.82rem] text-[#526468] flex items-center gap-1.5">
              <ArrowLeft className="w-3.5 h-3.5" /> Previous project
            </div>
            <div className="text-xl font-semibold tracking-[-0.02em] group-hover:underline underline-offset-4">
              {prevProject.title}
            </div>
          </Link>

          <Link href={`/projects/${nextProject.slug}`} className="group sm:text-right space-y-1">
            <div className="text-[0.82rem] text-[#526468] flex items-center sm:justify-end gap-1.5">
              Next project <ArrowRight className="w-3.5 h-3.5" />
            </div>
            <div className="text-xl font-semibold tracking-[-0.02em] group-hover:underline underline-offset-4">
              {nextProject.title}
            </div>
          </Link>
        </nav>
      </main>
    </div>
  );
}
