const socials = [
  { label: "GitHub", icon: "code" },
  { label: "Twitter", icon: "alternate_email" },
  { label: "Discord", icon: "forum" },
];

export default function Footer() {
  return (
    <footer className="pt-[60px] pb-10 bg-transparent relative">
      <div className="nexto-wrap">
        <div className="nexto-dashed" />

        <div className="flex items-center justify-between pt-6 text-[12.5px] text-[#888] gap-4 flex-wrap">
          <span>© 2026 SkillVault — All rights reserved.</span>
        </div>
      </div>
    </footer>
  );
}
