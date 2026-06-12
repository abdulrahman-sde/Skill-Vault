import type { Skill } from "@/types/skill";

export default function SkillCard({ skill }: { skill: Skill }) {
  return (
    <div className="nexto-card px-5 py-4 flex flex-col group transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_6px_20px_rgba(0,0,0,0.06)]">
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-[15px] font-semibold tracking-[-0.2px] text-[#0f0f0f]">
          {skill.name}
        </h3>
        <span className="text-[11px] text-[#bbb] tabular-nums shrink-0">
          {skill.installCount.toLocaleString()}
        </span>
      </div>

      <p className="text-[13px] text-secondary leading-normal mt-1">
        {skill.description}
      </p>

      <span className="text-[11px] text-[#ccc] mt-2.5 block">
        {skill.category}
      </span>
    </div>
  );
}
