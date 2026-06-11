import { Suspense } from "react";
import { skills, categories } from "@/lib/skills-data";
import SkillsHeader from "./_components/SkillsHeader";
import SkillsGrid from "./_components/SkillsGrid";

export default function SkillsPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  return (
    <div className="my-10">
      <Suspense fallback={null}>
        <SkillsHeader categories={categories} />
        <SkillsGrid skills={skills} searchParamsPromise={searchParams} />
      </Suspense>
    </div>
  );
}
