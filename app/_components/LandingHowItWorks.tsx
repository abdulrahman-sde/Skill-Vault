import Link from "next/link";

const steps = [
  {
    icon: "travel_explore",
    title: "Browse",
    body: "Explore skills by category or search for what you want to accomplish — writing, coding, marketing, and more.",
    meta: "60 seconds",
  },
  {
    icon: "description",
    title: "Review",
    body: "Read plain-English descriptions, see what each skill can do, and check how many others have installed it.",
    meta: "2 minutes",
  },
  {
    icon: "download",
    title: "Install",
    body: "Copy the install snippet and add it to your CLAUDE.md file. Each skill includes clear, step-by-step instructions.",
    meta: "30 seconds",
  },
  {
    icon: "auto_awesome",
    title: "Use",
    body: "Start using your new skill right away. If something doesn't work, let us know — we'll fix it fast.",
    meta: "Ongoing",
  },
];

function ChevronArrow() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
      <path
        d="M5 12h14M13 6l6 6-6 6"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function LandingHowItWorks() {
  return (
    <section className="nexto-section pt-[60px]" id="how-it-works">
      <div className="nexto-wrap">
        <div className="nexto-section-head">
          <div>
            <span className="nexto-eyebrow">How it works</span>
            <h2 className="mt-[18px]">From browse to skill in 3 minutes</h2>
          </div>
          <Link href="/skills" className="nexto-pill-light">
            Browse all skills <ChevronArrow />
          </Link>
        </div>

        <div className="nexto-process-timeline">
          {steps.map((s, i) => (
            <div key={i} className="nexto-process-step">
              <div className="nexto-process-node-row">
                <div className="nexto-process-node">
                  <span className="text-[12px] font-bold text-[#111] tabular-nums">
                    0{i + 1}
                  </span>
                </div>
                {i < steps.length - 1 && (
                  <div className="nexto-process-connector" aria-hidden>
                    <div className="nexto-process-connector-line" />
                    <div className="nexto-process-connector-arrow" />
                  </div>
                )}
              </div>

              <div className="nexto-card nexto-process-card">
                <span className="nexto-icon nexto-gradient-text text-[34px] leading-none">
                  {s.icon}
                </span>
                <h4 className="text-[17px] font-semibold tracking-[-0.3px] text-[#0f0f0f] mt-3">
                  {s.title}
                </h4>
                <p className="text-[13px] text-[#888] leading-[1.55] mt-2">
                  {s.body}
                </p>
                <span className="nexto-process-meta">{s.meta}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
