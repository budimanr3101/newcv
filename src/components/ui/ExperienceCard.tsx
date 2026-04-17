"use client";

import type { ExperiencePosition } from "@/types/portfolio";

interface ExperienceCardProps {
  position: ExperiencePosition;
  index: number;
  side: "left" | "right";
}

/**
 * Card displaying a single work experience position.
 * Renders company, title, date range, achievements, and optional sub-projects.
 * Features a left border accent in AWS orange and a hover lift effect.
 */
export default function ExperienceCard({
  position,
}: ExperienceCardProps) {
  const dateRange = `${position.startDate} — ${position.endDate ?? "Present"}`;

  return (
    <div
      className="group rounded-lg border-l-4 border-aws-orange bg-card p-card shadow-card transition-all duration-200 hover:-translate-y-1 hover:shadow-card-hover"
      role="article"
      aria-label={`${position.title} at ${position.company}`}
    >
      {/* Header */}
      <h3 className="text-lg font-bold text-slate-100 sm:text-xl">
        {position.company}
      </h3>
      <p className="mt-1 font-medium text-aws-orange">{position.title}</p>
      <p className="mt-1 text-sm text-muted">{dateRange}</p>

      {/* Achievements */}
      {position.achievements.length > 0 && (
        <ul className="mt-4 space-y-2" aria-label={`Achievements at ${position.company}`}>
          {position.achievements.map((achievement, i) => (
            <li
              key={i}
              className="flex items-start gap-2 text-sm leading-relaxed text-slate-300"
            >
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-aws-orange/60" aria-hidden="true" />
              {achievement}
            </li>
          ))}
        </ul>
      )}

      {/* Sub-projects */}
      {position.subProjects && position.subProjects.length > 0 && (
        <div className="mt-5 space-y-4">
          {position.subProjects.map((project) => (
            <div
              key={project.name}
              className="rounded-md border border-border bg-slate-800/40 p-4"
            >
              <h4 className="font-semibold text-slate-100">{project.name}</h4>
              {project.description && (
                <p className="mt-0.5 text-xs text-muted">
                  {project.description}
                </p>
              )}
              {project.achievements.length > 0 && (
                <ul className="mt-3 space-y-1.5" aria-label={`Achievements for ${project.name}`}>
                  {project.achievements.map((achievement, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2 text-sm leading-relaxed text-slate-300"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-aws-orange/40" aria-hidden="true" />
                      {achievement}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
