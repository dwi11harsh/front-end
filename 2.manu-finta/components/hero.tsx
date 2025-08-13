export const Hero = () => {
  return (
    <div className="flex flex-col items-center w-full px-4 py-2 my-20">
      <BadgeButton />
      <HeroText />
    </div>
  );
};

const HeroText = () => {
  return (
    <div>
      <h1 className="text-center font-semibold text-6xl mt-10 tracking-tight text-neutral-900">
        Magically simplify <br /> accounting and taxes
      </h1>
      <p className="max-w-2xl mx-auto text-lg text-neutral-600 text-center mt-5">
        Automated bookkeeping, effortless tax filing, real‑time insights.
        <br />
        Set up in 10 mins. Back to building by 10 minutes
      </p>

      <div className="flex items-center gap-3 justify-center mt-6">
        <button className="bg-[#2679f3] transition duration-200 hover:bg-[#2262C7] px-3 tracking-wide py-[6px] rounded-lg text-white font-[600] shadow-md text-shadow-md cursor-pointer">
          Get Started
        </button>

        <button className="px-3 tracking-wide py-[6px] text-black font-[600] flex items-center gap-1 cursor-pointer rounded-lg hover:bg-accent-foreground/10 transition duration-200">
          <p>Pricing</p>
          <span>
            <svg width="16" height="16" fill="none">
              <path
                stroke="#1E1F25"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeOpacity=".5"
                strokeWidth="1.25"
                d="M8 4.75 11.25 8m0 0L8 11.25M11.25 8h-6.5"
              ></path>
            </svg>
          </span>
        </button>
      </div>
    </div>
  );
};

const BadgeButton = () => {
  return (
    <button className="flex items-center gap-1 border border-neutral-300/50 bg-neutral-300/35 transition duration-200 hover:bg-neutral-300/50 cursor-pointer font-medium text-sm tracking-tight rounded-full px-3 py-[2px]">
      <span>The complete checklist for incorporating</span>
      <span>
        <svg width="16" height="16" fill="none">
          <path
            stroke="#1E1F25"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeOpacity=".5"
            strokeWidth="1.25"
            d="M8 4.75 11.25 8m0 0L8 11.25M11.25 8h-6.5"
          ></path>
        </svg>
      </span>
    </button>
  );
};
