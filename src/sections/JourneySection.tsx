import { journeySteps } from "../data/journey.ts";

const JourneySection = () => {
  return (
    <section
      id="journey"
      className="relative overflow-hidden bg-black py-28"
    >
      <div className="mx-auto max-w-7xl px-6">
        {/* Heading */}
        <div className="mb-20 text-center">
          <p className="mb-2 font-orbitron text-lg font-bold text-[#f05353] uppercase tracking-widest">
            USER JOURNEY
          </p>
          <h2 className="mb-3 font-orbitron text-4xl font-bold uppercase tracking-wider text-white md:text-5xl">
            YOUR PATH TO THE LEAGUE
          </h2>
          <p className="text-neutral-500">
            Build Your Own League
          </p>
        </div>

        {/* Timeline */}
        <div className="relative mx-auto max-w-5xl">
          {/* Connecting Line */}
          <div className="absolute top-16 left-0 right-0 h-[2px] bg-blue-700" />

          <div className="grid grid-cols-4 gap-4">
            {journeySteps.map((step, idx) => {
              const Icon = step.icon;

              // Override titles for exact match
              const titles = [
                "BUILD YOUR\nTEAM",
                "COMPETE ACROSS\nINDIA",
                "EARN NATIONAL\nRANKING & VALUE",
                "JOIN THE\nLEAGUE"
              ];

              return (
                <div
                  key={step.id}
                  className="relative flex flex-col items-center text-center"
                >
                  {/* Circle */}
                  <div className="relative z-10 flex h-32 w-32 items-center justify-center rounded-full bg-[#1a1a1a] border-[12px] border-[#222]">
                    <div className="absolute inset-0 rounded-full border-2 border-blue-700"></div>
                    <Icon
                      size={32}
                      className="text-white"
                    />
                  </div>
                  
                  {/* Vertical Line below circle */}
                  <div className="my-4 h-6 w-[2px] bg-neutral-600"></div>

                  {/* Number */}
                  <span className="font-orbitron text-lg font-bold text-[#f05353] uppercase mb-2">
                    STEP {step.id}
                  </span>

                  {/* Title */}
                  <h3 className="whitespace-pre-line font-bold uppercase tracking-wider text-white max-w-[160px] mx-auto text-[15px] leading-snug">
                    {titles[idx]}
                  </h3>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default JourneySection;