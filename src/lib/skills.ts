import { experiences } from "@/content/experience";
import { projects } from "@/content/projects";
import type { Skill } from "@/content/skills";

export type SkillEvidence = {
  id: string;
  label: string;
  href: string;
};

type WithStack = { stack: string[]; domains?: string[] };

/** Experiences and projects whose stack or domains mention the skill (or one of its aliases). */
export function getSkillEvidence(skill: Skill): SkillEvidence[] {
  const names = new Set([skill.name, ...(skill.aliases ?? [])].map((n) => n.toLowerCase()));
  const uses = (item: WithStack) =>
    [...item.stack, ...(item.domains ?? [])].some((s) => names.has(s.toLowerCase()));

  return [
    ...experiences.filter(uses).map((e) => ({
      id: e.id,
      label: e.company,
      href: `/experience#${e.id}`,
    })),
    ...projects.filter(uses).map((p) => ({
      id: p.id,
      label: p.shortTitle,
      href: `/projects#${p.id}`,
    })),
  ];
}
