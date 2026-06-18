import { User, Lightbulb, Cog, Brain } from "lucide-react";

const CategoriesSection = () => {
  return (
    <section
      id="categories"
      className="relative overflow-hidden bg-[#141414] py-24"
    >
      <div className="mx-auto max-w-7xl px-6">
        {/* Heading */}
        <div className="mb-16">
          <h2 className="font-orbitron text-3xl font-bold uppercase tracking-wider text-white md:text-4xl">
            CATEGORIES
          </h2>
        </div>

        {/* Cards */}
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {/* Card 1 */}
          <div className="rounded-xl border border-yellow-500 bg-[#1c1c1c] p-8 transition-all duration-300 shadow-[0_0_15px_rgba(234,179,8,0.1)]">
            <div className="mb-8 flex h-16 w-16 items-center justify-center rounded-full border-4 border-yellow-500 text-yellow-500">
              <span className="font-bold text-2xl tracking-tighter text-yellow-500 flex justify-center w-full">M</span>
            </div>
            <h3 className="mb-4 font-orbitron text-xl font-bold uppercase text-white">
              MINI<br />MAKERS
            </h3>
            <p className="mb-8 leading-relaxed text-neutral-400">
              Where Creativity Meets<br />Logic.
            </p>
            <button className="text-sm font-semibold uppercase tracking-wider text-[#f05353] transition hover:text-red-400">
              LEARN MORE →
            </button>
          </div>

          {/* Card 2 */}
          <div className="rounded-xl border border-neutral-700 bg-[#1c1c1c] p-8 transition-all duration-300 hover:border-yellow-500">
            <div className="mb-8 flex h-16 items-center text-yellow-500">
              <Lightbulb size={50} strokeWidth={1.5} />
            </div>
            <h3 className="mb-4 font-orbitron text-xl font-bold uppercase text-white">
              JUNIOR<br />INNOVATORS
            </h3>
            <p className="mb-8 leading-relaxed text-neutral-400">
              Engineering & Strategy<br />Fundamentals.
            </p>
            <button className="text-sm font-semibold uppercase tracking-wider text-[#f05353] transition hover:text-red-400">
              LEARN MORE →
            </button>
          </div>

          {/* Card 3 */}
          <div className="rounded-xl border border-neutral-700 bg-[#1c1c1c] p-8 transition-all duration-300 hover:border-yellow-500">
            <div className="mb-8 flex h-16 items-center text-yellow-500">
              <Cog size={50} strokeWidth={1.5} />
            </div>
            <h3 className="mb-4 font-orbitron text-xl font-bold uppercase text-white">
              YOUNG<br />ENGINEERS
            </h3>
            <p className="mb-8 leading-relaxed text-neutral-400">
              Advanced Wireless &<br />Autonomous Control.
            </p>
            <button className="text-sm font-semibold uppercase tracking-wider text-[#f05353] transition hover:text-red-400">
              LEARN MORE →
            </button>
          </div>

          {/* Card 4 */}
          <div className="rounded-xl border border-neutral-700 bg-[#1c1c1c] p-8 transition-all duration-300 hover:border-yellow-500">
            <div className="mb-8 flex h-16 items-center text-yellow-500">
              <Brain size={50} strokeWidth={1.5} />
            </div>
            <h3 className="mb-4 font-orbitron text-xl font-bold uppercase text-white">
              ROBO<br />MINDS
            </h3>
            <p className="mb-8 leading-relaxed text-neutral-400">
              Elite Professional<br />Sports & Robotics.
            </p>
            <button className="text-sm font-semibold uppercase tracking-wider text-[#f05353] transition hover:text-red-400">
              LEARN MORE →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CategoriesSection;