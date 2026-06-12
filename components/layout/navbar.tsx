import Link from "next/link";

const links = [
  { href: "/", label: "Home" },
  { href: "/skills", label: "Skills" },
  { href: "/dashboard", label: "Dashboard" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-page/80 backdrop-blur-md">
      <div className="nexto-wrap flex items-center justify-between h-[60px]">
        <Link href="/" className="text-[17px] font-semibold tracking-[-0.3px]">
          <span className="nexto-gradient-text">SkillVault</span>
        </Link>

        <nav className="flex items-center gap-6">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-[13px] font-medium text-secondary hover:text-main transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
