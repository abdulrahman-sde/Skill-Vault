import Link from "next/link";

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

const avatars = [
  {
    initials: "WR",
    style: { background: "linear-gradient(135deg,#F7B2FB,#786EF1)" },
  },
  {
    initials: "MK",
    style: { background: "linear-gradient(135deg,#FFE9D6,#FF9A5E)" },
  },
  {
    initials: "DV",
    style: { background: "linear-gradient(135deg,#DDF3FF,#5588FB)" },
  },
  {
    initials: "+12",
    style: { background: "#0f0f0f", color: "#fff", fontSize: 11 },
  },
];

export default function LandingHero() {
  return (
    <section className="flex flex-col items-center justify-center text-center relative min-h-[calc(100vh-84px)] px-5 pt-10 pb-[60px]">
      <div className="max-w-[700px] w-full flex flex-col items-center">
        <p className="text-[15px] text-[#888] font-normal mb-[14px]">
          Curated Claude skills · updated weekly
        </p>

        <div className="relative inline-block mb-[18px]">
          <span className="nexto-gradient-text nexto-icon text-[30px] -left-8 -top-2  absolute">
            favorite
          </span>
          <span className="nexto-gradient-text nexto-icon nexto-float-star absolute">
            auto_awesome
          </span>
          <h1 className="text-[clamp(34px,5vw,52px)] font-medium tracking-[-1.5px] leading-[1.08] text-[#0f0f0f]">
            Discover the right
            <br />
            <span className="nexto-gradient-text">skill</span> for the job.
          </h1>
        </div>

        <p className="text-[14px] text-[#888] leading-[1.7] max-w-[470px] mx-auto mb-7">
          A curated directory of hand-picked, tested Claude skills. Skip the
          noise — find exactly what you need,{" "}
          <span className="inline-flex items-center bg-[#E0E2E7] text-[12.5px] font-semibold px-3 py-[2px] rounded-[6px] text-[#3a3a3a]">
            installed
          </span>{" "}
          in seconds, not{" "}
          <span className="inline-flex items-center bg-[#E0E2E7] text-[12.5px] font-semibold px-3 py-[2px] rounded-[6px] text-[#3a3a3a]">
            hours
          </span>{" "}
          of evaluation.
        </p>

        <div className="flex items-center gap-[18px] flex-wrap justify-center mb-9">
          <Link href="/skills" className="nexto-pill-dark lg">
            <span className="nexto-arrow-circ lg">
              <ChevronArrow />
            </span>
            Browse all skills
          </Link>
        </div>

        <div className="inline-flex items-center gap-[14px] rounded-[40px] px-[18px] py-[6px] pl-[6px] bg-white/55 border border-black/5 backdrop-blur-[8px]">
          <div className="flex">
            {avatars.map((a, i) => (
              <span
                key={i}
                className={`w-7 h-7 rounded-full inline-flex items-center justify-center text-white text-[11px] font-bold border-2 border-[#F5F5F5] ${i > 0 ? "-ml-2" : ""}`}
                style={a.style}
              >
                {a.initials}
              </span>
            ))}
          </div>
          <div className="flex flex-col leading-[1.3]">
            <strong className="text-[12.5px] font-semibold text-[#0f0f0f]">
              12 curated skills published
            </strong>
            <span className="text-[11.5px] text-[#888]">
              Used by writers, developers, and operators.
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
