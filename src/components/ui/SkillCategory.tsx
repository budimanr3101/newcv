"use client";

import type { SkillCategoryData } from "@/types/portfolio";
import SkillTag from "./SkillTag";
import { getCategoryIcon } from "@/components/icons/SkillIcons";

interface SkillCategoryProps {
  category: SkillCategoryData;
  index: number;
}

/**
 * Renders a skill category heading with SVG icon and cascading SkillTag children.
 * Tags stagger in with 50–100ms delay between each.
 */
export default function SkillCategory({ category }: SkillCategoryProps) {
  const CategoryIcon = getCategoryIcon(category.icon);

  return (
    <div className="rounded-lg border border-border bg-card p-card">
      <h3 className="mb-4 flex items-center gap-2.5 text-lg font-semibold text-slate-100">
        <span className="flex h-8 w-8 items-center justify-center rounded-md bg-aws-orange/10 text-aws-orange">
          <CategoryIcon className="h-4.5 w-4.5" aria-hidden="true" />
        </span>
        {category.name}
      </h3>
      <div className="flex flex-wrap gap-2">
        {category.skills.map((skill, i) => (
          <SkillTag key={skill} name={skill} delay={i * 0.06} />
        ))}
      </div>
    </div>
  );
}
