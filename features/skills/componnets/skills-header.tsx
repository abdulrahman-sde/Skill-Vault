import type { Category } from "@/types/skill";

export default function SkillsHeader({
  categories,
}: {
  categories: Category[];
}) {
  return (
    <div className=" pt-8 pb-5 ">
      <div className="flex flex-col gap-5 pb-3">
        <div className="flex items-center gap-3 max-w-xs">
          <input
            type="text"
            placeholder="Search..."
            className="w-full bg-white border border-black/8 rounded-pill py-[7px] pl-6 pr-3.5 text-[12.5px] text-main placeholder:text-[#bbb] outline-none focus:border-black/25 transition-colors"
          />
        </div>
      </div>

      <div className="flex flex-wrap gap-1 mb-5">
        {categories.map((cat) => (
          <button
            key={cat.id}
            className={`text-[12px] font-medium px-2.5 py-[2.5px] rounded-pill border border-black/8 transition-all`}
          >
            {cat.name}
          </button>
        ))}
      </div>
    </div>
  );
}
