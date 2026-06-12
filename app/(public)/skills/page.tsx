import SkillsHeader from "@/features/skills/componnets/skills-header";
import SkillCard from "@/features/skills/skill-card";
import { categories, skills } from "@/lib/skills-data";

export default function SkillsPage() {
  const skill = skills[0]; // TODO: fetch skills from API

  return (
    <div className="my-10">
      <SkillsHeader categories={categories} />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        <SkillCard key={skill.id} skill={skill} />
      </div>
    </div>
  );
}
