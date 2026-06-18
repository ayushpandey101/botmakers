const AboutLeagueSection = () => {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#1a1a1a] py-24"
    >
      <div className="mx-auto max-w-7xl px-6">
        {/* Heading */}
        <div className="mb-16">
          <h2 className="font-orbitron text-3xl font-bold uppercase tracking-wider text-white md:text-4xl">
            WHAT IS BOTLEAGUE?
          </h2>
        </div>

        {/* Main Grid */}
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Left - Features Grid */}
          <div className="grid gap-12 sm:grid-cols-2">
            <div>
              <div className="mb-2 font-orbitron text-2xl font-bold text-[#f05353]">1.</div>
              <h3 className="mb-3 font-orbitron text-xl font-bold uppercase tracking-wide text-white">
                STRUCTURED EVENTS
              </h3>
              <p className="text-[15px] leading-relaxed text-neutral-400">
                "From one-off events to a year-round competitive season."
              </p>
            </div>

            <div>
              <div className="mb-2 font-orbitron text-2xl font-bold text-[#f05353]">2.</div>
              <h3 className="mb-3 font-orbitron text-xl font-bold uppercase tracking-wide text-white">
                DIGITAL IDENTITY
              </h3>
              <p className="text-[15px] leading-relaxed text-neutral-400">
                "Your professional robotics legacy, tracked and verified."
              </p>
            </div>

            <div>
              <div className="mb-2 font-orbitron text-2xl font-bold text-[#f05353]">3.</div>
              <h3 className="mb-3 font-orbitron text-xl font-bold uppercase tracking-wide text-white">
                NATIONAL RANKING
              </h3>
              <p className="text-[15px] leading-relaxed text-neutral-400">
                "Benchmark your skills against the best engineers in India."
              </p>
            </div>

            <div>
              <div className="mb-2 font-orbitron text-2xl font-bold text-[#f05353]">4.</div>
              <h3 className="mb-3 font-orbitron text-xl font-bold uppercase tracking-wide text-white">
                CAREER PATHWAY
              </h3>
              <p className="text-[15px] leading-relaxed text-neutral-400">
                "Turning arena victories into real-world industry opportunities."
              </p>
            </div>
          </div>

          {/* Right - Image */}
          <div className="relative flex items-center justify-center">
            <img
              src="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80"
              alt="BotLeague Network"
              className="relative z-10 w-full max-w-[400px] object-contain opacity-80"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutLeagueSection;