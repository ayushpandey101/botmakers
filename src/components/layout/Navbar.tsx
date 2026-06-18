import React from "react";

const Navbar: React.FC = () => {
  return (
    <header className="fixed top-0 z-50 w-full bg-[#141414] shadow-[0_2px_10px_rgba(0,0,0,0.5)]">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

        <div className="flex items-center gap-2 font-orbitron text-2xl font-bold italic tracking-wider">
          <div className="flex items-center text-yellow-500">
            <span className="text-xl">◀</span>
          </div>
          <span className="text-[#3b82f6]">BOT</span>
          <span className="text-white">LEAGUE</span>
          <div className="flex items-center text-yellow-500">
            <span className="text-xl">▶</span>
          </div>
        </div>

        <nav className="hidden items-center gap-8 lg:flex">
          <a href="#" className="font-orbitron text-sm hover:text-red-500 text-white">
            Events
          </a>

          <a href="#" className="font-orbitron text-sm hover:text-red-500 text-white">
            Programs
          </a>

          <a href="#" className="font-orbitron text-sm hover:text-red-500 text-white">
            Community
          </a>

          <a href="#" className="font-orbitron text-sm hover:text-red-500 text-white">
            Ranks
          </a>
        </nav>

        <div className="flex items-center gap-4">
          <button className="rounded-md border border-neutral-600 px-6 py-2 text-sm font-semibold text-white transition hover:bg-neutral-800">
            LOGIN
          </button>

          <button className="rounded-md bg-[#f05353] px-6 py-2 text-sm font-semibold text-white transition hover:bg-red-600">
            REGISTER NOW
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;