"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useCallback } from "react";
import type { Category } from "@/types/skill";

export default function SkillsHeader({
  categories,
}: {
  categories: Category[];
}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const currentCategory = searchParams.get("category") || "all";
  const currentSort = searchParams.get("sort") || "newest";
  const currentQuery = searchParams.get("q") || "";

  const setParam = useCallback(
    (key: string, value: string) => {
      const params = new URLSearchParams(searchParams.toString());
      if (value) {
        params.set(key, value);
      } else {
        params.delete(key);
      }
      router.push(`/skills?${params.toString()}`);
    },
    [router, searchParams],
  );

  return (
    <div className="nexto-wrap pt-8 pb-5 ">
      <div className="flex flex-col gap-5">
        <div className="flex items-center gap-3">
          <div className="relative flex-1 max-w-[280px]">
            <span className="nexto-icon absolute left-3 top-1/2 -translate-y-1/2 text-[16px] text-[#bbb] pointer-events-none">
              search
            </span>
            <input
              type="text"
              placeholder="Search..."
              defaultValue={currentQuery}
              onChange={(e) => setParam("q", e.target.value)}
              className="w-full bg-white border border-black/8 rounded-[40px] py-[7px] pl-[34px] pr-[14px] text-[12.5px] text-[#1a1a1a] placeholder:text-[#bbb] outline-none focus:border-black/25 transition-colors"
            />
          </div>

          <select
            value={currentSort}
            onChange={(e) => setParam("sort", e.target.value)}
            className="bg-white border border-black/8 rounded-[40px] py-[7px] px-[12px] text-[12px] text-[#1a1a1a] outline-none focus:border-black/25 transition-colors appearance-none cursor-pointer"
          >
            <option value="newest">Newest</option>
            <option value="most-installed">Most Installed</option>
            <option value="name">A–Z</option>
          </select>
        </div>

        <div className="flex flex-wrap gap-[4px] mb-5">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() =>
                setParam("category", cat.slug === "all" ? "" : cat.slug)
              }
              className={`text-[12px] font-medium px-[10px] py-[3px] rounded-[40px] transition-all ${
                currentCategory === cat.slug
                  ? "bg-[#111] text-white"
                  : "bg-white border border-black/8 text-[#555] hover:border-black/25"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
