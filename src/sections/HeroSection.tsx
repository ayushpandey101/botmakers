import React from "react";

const HeroSection: React.FC = () => {
  return (
    <section className="relative min-h-screen overflow-hidden bg-black pt-20">

      {/* Background */}

      <img
        src="../src/assets/botmakers.png"
        alt="arena"
        className="absolute inset-0 h-full w-full object-cover opacity-60"
      />

      <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/50 to-transparent" />

      {/* Main Content */}

      <div className="relative z-10 mx-auto flex min-h-[calc(100vh-80px)] max-w-7xl items-center px-6">

        <div className="max-w-3xl">

          <h1 className="font-orbitron text-5xl font-bold uppercase leading-[1.1] md:text-7xl">
            INDIA'S ULTIMATE
            <br />
            ROBOTICS ARENA
          </h1>

          <p className="mt-4 text-lg text-neutral-200 sm:text-xl">
            Build.Compete.Rank.The National
            <br />
            Ecosystem for Robotics Arena
          </p>

          <div className="mt-8 flex flex-wrap gap-4">

            <button className="rounded-md bg-[#f05353] px-6 py-3 font-semibold tracking-wide text-white transition hover:bg-red-600">
              CREATE ACCOUNT
            </button>

            <button className="rounded-md border border-white bg-transparent px-6 py-3 font-semibold tracking-wide text-white transition hover:bg-white/10">
              EXPLORE EVENTS
            </button>

          </div>

        </div>

      </div>

      {/* Live Badge */}

      <div className="absolute right-8 top-28 z-20 flex items-center gap-2 rounded-full border border-neutral-800 bg-[#141414]/90 px-5 py-2 text-sm backdrop-blur-sm transition hover:bg-[#1f1f1f]/90 cursor-pointer">
        <span className="h-2 w-2 rounded-full bg-red-500 animate-pulse"></span>
        <span className="font-semibold text-red-500">LIVE</span>
        <span className="text-neutral-400 mx-1">:</span>
        <span className="text-white">Episode 14</span>
        <span className="text-neutral-400 mx-1">•</span>
        <span className="text-white">Bengaluru Regionals</span>
        <span className="font-semibold text-red-500 hover:underline ml-2">WATCH LIVE</span>
      </div>

    </section>
  );
};

export default HeroSection;