const SportsSection = () => {
  const sports = [
    { id: 1, title: "Robo Race", image: "https://images.unsplash.com/photo-1613404198873-14a30017543a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fFJDJTIwcmFjZXxlbnwwfHwwfHx8MA%3D%3D" },
    { id: 2, title: "Line Follower", image: "https://images.unsplash.com/photo-1546776310-eef45dd6d63c?auto=format&fit=crop&w=400&q=80" },
    { id: 3, title: "RC Racing", image: "https://images.unsplash.com/photo-1759646850688-7b2d18f0a248?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NjJ8fFJDJTIwcmFjZXxlbnwwfHwwfHx8MA%3D%3D" },
    { id: 4, title: "FPV Drone Racing &\nAeromodelling", image: "https://images.unsplash.com/photo-1527977966376-1c8408f9f108?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fGRyb25lfGVufDB8fDB8fHww" },
    { id: 5, title: "Robo Hockey", image: "https://images.unsplash.com/photo-1674544362969-a4269ef0ea69?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8cm9ibyUyMGhva2V5fGVufDB8fDB8fHww" },
    { id: 6, title: "Robo War", image: "https://images.unsplash.com/photo-1711537347422-3c94a1c95762?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fHJvYm8lMjB3YXJ8ZW58MHx8MHx8fDA%3D" },
  ];

  return (
    <section
      id="sports"
      className="relative overflow-hidden bg-black py-24"
    >
      <div className="mx-auto max-w-7xl px-6">
        {/* Heading */}
        <div className="mb-12">
          <p className="mb-2 font-orbitron font-bold text-[#f05353] tracking-widest uppercase">
            SPORTS
          </p>
          <h2 className="font-orbitron text-3xl font-bold uppercase tracking-wider text-white md:text-4xl">
            COMPETITION DISCIPLINES
          </h2>
        </div>

        {/* Grid */}
        <div className="relative">
          {/* Subtle Circuit Board Background for empty space */}
          <div className="absolute right-0 bottom-0 h-full w-1/2 bg-[url('https://www.transparenttextures.com/patterns/circuit-board.png')] opacity-10 mix-blend-screen"></div>

          <div className="relative z-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {sports.map((sport) => (
              <div
                key={sport.id}
                className="group relative h-[260px] overflow-hidden rounded-xl border border-neutral-800 bg-[#141414] transition-all hover:border-neutral-600 shadow-lg"
              >
                {/* Image */}
                <div className="h-[75%] w-full overflow-hidden">
                  <img
                    src={sport.image}
                    alt={sport.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>

                {/* Content Banner at bottom */}
                <div className="absolute bottom-0 left-0 right-0 h-[25%] bg-[#1a1a1a] p-4 flex items-center shadow-[0_-10px_20px_rgba(0,0,0,0.5)] border-t border-neutral-800">
                  <h3 className="font-orbitron text-lg font-bold text-white whitespace-pre-line leading-tight">
                    {sport.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SportsSection;