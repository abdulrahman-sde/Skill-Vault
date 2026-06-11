"use client";

import { use, useMemo } from "react";
import type { Skill } from "@/types/skill";
import { searchSkills } from "@/lib/skills-data";
import SkillCard from "./SkillCard";

export default function SkillsGrid({
  skills,
  searchParamsPromise,
}: {
  skills: Skill[];
  searchParamsPromise: Promise<{
    [key: string]: string | string[] | undefined;
  }>;
}) {
  const searchParams = use(searchParamsPromise);
  const query = typeof searchParams.q === "string" ? searchParams.q : "";
  const category =
    typeof searchParams.category === "string" ? searchParams.category : "all";
  const sort =
    typeof searchParams.sort === "string" ? searchParams.sort : "newest";

  const filtered = useMemo(() => {
    let result = query ? searchSkills(query) : skills;

    if (category && category !== "all") {
      result = result.filter((s) => s.category.toLowerCase() === category);
    }

    switch (sort) {
      case "most-installed":
        result = [...result].sort((a, b) => b.installCount - a.installCount);
        break;
      case "name":
        result = [...result].sort((a, b) => a.name.localeCompare(b.name));
        break;
      default:
        result = [...result].sort(
          (a, b) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
        );
    }

    return result;
  }, [skills, query, category, sort]);

  if (filtered.length === 0) {
    return (
      <div className="nexto-wrap pb-20">
        <div className="text-center py-16">
          <p className="text-[14px] text-[#888]">
            No skills match your search. Try a different query or category.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="nexto-wrap pb-20">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {filtered.map((skill) => (
          <SkillCard key={skill.id} skill={skill} />
        ))}
      </div>
    </div>
  );
}
