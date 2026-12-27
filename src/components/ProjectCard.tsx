import { useState } from "react";
import type { Project } from "../constants";

const linkStyles = {
  github: "mask-[url(/github.svg)] group-hover:bg-fg-brand",
  youtube: "mask-[url(/youtube.svg)] group-hover:bg-[#ff0033]",
  apple: "mask-[url(/apple.svg)] group-hover:bg-black",
  googlePlay: "mask-[url(/google-play.svg)] group-hover:bg-[#01875f]",
  team: "mask-[url(/team.svg)] group-hover:bg-fg-brand",
  globe: "mask-[url(/globe.svg)] group-hover:bg-fg-brand",
};

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div
      className="bg-bg-layer-default border border-stroke-neutral-muted rounded-r2 overflow-hidden cursor-pointer transition-colors duration-300 hover:border-(--seed-color-palette-blue-400)"
      onClick={() => setExpanded(!expanded)}
    >
      <div className="p-6 md:px-7">
        {/* Header */}
        <div className="flex justify-between items-start gap-3">
          <div>
            <h3 className="font-sora text-t9 font-bold text-(--seed-color-palette-blue-1000) tracking-tight">
              {project.title}
            </h3>
            <p className="font-sora text-t4 text-fg-neutral-subtle mt-1.5">
              {project.subtitle}
            </p>
          </div>
          <button
            type="button"
            aria-label={`${project.title} 상세 내용`}
            aria-expanded={expanded}
            className="grid size-8 shrink-0 cursor-pointer place-items-center bg-transparent"
          >
            <span
              aria-hidden="true"
              className={`size-6 bg-(--seed-color-palette-blue-600) mask-[url(/chevron-down.svg)] mask-center mask-no-repeat transition-transform duration-300 motion-reduce:transition-none ${
                expanded ? "rotate-180" : ""
              }`}
            />
          </button>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mt-4">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="font-sora text-t2 font-medium text-(--seed-color-palette-blue-700) bg-(--seed-color-palette-blue-100) border border-(--seed-color-palette-blue-200) px-3 py-1 rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>

        <p className="font-sora text-t4 text-fg-neutral-muted leading-relaxed whitespace-pre-line mt-4">
          {project.description}
        </p>

        {(project.period || project.role) && (
          <dl className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-4 text-t3">
            {project.period && (
              <div>
                <dt className="font-sora font-semibold text-fg-neutral">
                  기간
                </dt>
                <dd className="font-sora text-fg-neutral-muted mt-1">
                  {project.period}
                </dd>
              </div>
            )}
            {project.role && (
              <div>
                <dt className="font-sora font-semibold text-fg-neutral">
                  담당
                </dt>
                <dd className="font-sora text-fg-neutral-muted whitespace-pre-line mt-1">
                  {project.role}
                </dd>
              </div>
            )}
          </dl>
        )}

        {(project.demo || project.links?.length) && (
          <div className="flex flex-wrap gap-3 mt-4">
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="font-sora text-t2 font-semibold text-palette-static-white bg-(--seed-color-palette-blue-600) hover:bg-(--seed-color-palette-blue-700) px-4 py-2 rounded-r1_5 transition-colors"
              >
                Demo
              </a>
            )}
            {project.links?.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                aria-label={`${project.title} ${link.label}`}
                title={`${project.title} ${link.label}`}
                className="group inline-flex min-h-10 min-w-10 items-center justify-center gap-2 rounded-full px-1 font-sora text-t3 font-semibold text-fg-neutral transition-colors hover:text-fg-brand"
              >
                <span
                  aria-hidden="true"
                  className={`size-7 bg-current mask-contain mask-center mask-no-repeat transition-colors ${linkStyles[link.icon]}`}
                />
                {link.icon === "github"
                  ? link.label.replace(/ ?GitHub$/, "")
                  : <span className="whitespace-nowrap">{link.label}</span>}
              </a>
            ))}
          </div>
        )}

        {/* Expanded case study */}
        <div
          className={`grid transition-all duration-500 ease-[cubic-bezier(.22,1,.36,1)] ${
            expanded
              ? "grid-rows-[1fr] opacity-100 mt-6"
              : "grid-rows-[0fr] opacity-0 mt-0"
          }`}
        >
          <div className="overflow-hidden">
            <div className="pt-6 border-t border-stroke-neutral-muted">
              {project.caseStudies ? (
                <div className="flex flex-col gap-10">
                  {project.caseStudies.map((study) => (
                    <article key={study.title}>
                      <p className="font-sora text-t4 font-semibold text-(--seed-color-palette-blue-1000) mb-3">
                        {study.title}
                      </p>
                      {study.overview && (
                        <p className="font-sora text-t3 text-fg-neutral-muted leading-relaxed whitespace-pre-line mb-4">
                          {study.overview}
                        </p>
                      )}
                      <div className="mb-4">
                        <span className="font-sora text-t1 font-semibold text-(--seed-color-palette-blue-700) uppercase tracking-wide">
                          01 / 문제
                        </span>
                        <p className="font-sora text-t3 text-fg-neutral-muted leading-relaxed mt-1">
                          {study.problem}
                        </p>
                      </div>
                      {[
                        { label: "02 / 해결 과정", items: study.execution },
                        { label: "03 / 결과", items: study.results },
                        {
                          label: "04 / 그 밖에 맡은 기능",
                          items: study.contributions,
                        },
                      ].map(
                        ({ label, items }) =>
                          items && (
                            <div key={label} className="mb-4 last:mb-0">
                              <span className="font-sora text-t1 font-semibold text-(--seed-color-palette-blue-700) uppercase tracking-wide">
                                {label}
                              </span>
                              <ul className="mt-1 space-y-2 list-disc pl-5 font-sora text-t3 text-fg-neutral-muted leading-relaxed">
                                {items.map((item) => (
                                  <li key={item}>{item}</li>
                                ))}
                              </ul>
                            </div>
                          ),
                      )}
                    </article>
                  ))}
                </div>
              ) : (
                <>
                  <p className="font-sora text-t3 font-semibold text-fg-brand uppercase tracking-[0.06em] mb-4">
                    Technical Challenges
                  </p>
                  <div className="flex flex-col gap-4">
                    {project.problems.map((p, i) => (
                      <div
                        key={i}
                        className="bg-bg-layer-fill rounded-r2 p-5 border-l-2 border-stroke-brand-solid"
                      >
                        <p className="font-sora text-t4 font-semibold text-fg-neutral mb-3">
                          {p.title}
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          <div>
                            <span className="font-sora text-t1 font-semibold text-fg-critical uppercase tracking-wide">
                              Problem
                            </span>
                            <p className="font-sora text-t3 text-fg-neutral-muted leading-relaxed mt-1">
                              {p.problem}
                            </p>
                          </div>
                          <div>
                            <span className="font-sora text-t1 font-semibold text-fg-brand uppercase tracking-wide">
                              Solution
                            </span>
                            <p className="font-sora text-t3 text-fg-neutral-muted leading-relaxed mt-1">
                              {p.solution}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
