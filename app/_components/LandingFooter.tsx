const socials = [
  { label: "GitHub", icon: "code" },
  { label: "Twitter", icon: "alternate_email" },
  { label: "Discord", icon: "forum" },
];

export default function LandingFooter() {
  return (
    <footer className="pt-[60px] pb-10 bg-transparent relative">
      <div className="nexto-wrap">
        <div className="nexto-dashed" />

        <div className="flex items-center justify-between pt-6 text-[12.5px] text-[#888] gap-4 flex-wrap">
          <span>© 2026 SkillVault — All rights reserved.</span>
          <div className="flex gap-2">
            {socials.map((s) => (
              <a
                key={s.label}
                href="#"
                aria-label={s.label}
                className="nexto-icon w-[34px] h-[34px] rounded-full bg-white border border-black/6 inline-flex items-center justify-center text-[18px] text-[#111] transition-all hover:-translate-y-[2px] hover:shadow-[0_6px_18px_rgba(0,0,0,0.08)]"
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
