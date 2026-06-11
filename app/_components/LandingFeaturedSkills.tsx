import Link from "next/link";
import { getFeaturedSkills } from "@/lib/skills-data";
import SkillCard from "@/app/skills/_components/SkillCard";

export default function LandingFeaturedSkills() {
  const featured = getFeaturedSkills().slice(0, 4);

  return (
    <section className="nexto-section pt-0">
      <div className="nexto-wrap">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {featured.map((skill) => (
            <SkillCard key={skill.id} skill={skill} />
          ))}
        </div>
        <div className="flex justify-center mt-5">
          <Link
            href="/skills"
            className="text-[13px] font-medium text-[#888] hover:text-[#111] transition-colors"
          >
            View all skills →
          </Link>
        </div>
      </div>
    </section>
  );
}
