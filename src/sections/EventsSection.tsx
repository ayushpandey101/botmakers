import React from "react";

const EventsSection = () => {
  return (
    <section
      id="events"
      className="relative overflow-hidden bg-black py-24"
    >
      {/* Background Glow */}
      <div className="absolute left-0 top-0 h-[600px] w-full bg-[radial-gradient(ellipse_at_top,rgba(240,83,83,0.15),transparent_50%)]" />

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        {/* Heading */}
        <h2 className="mb-12 font-orbitron text-3xl font-bold uppercase md:text-4xl">
          COMPETITIONS & EVENTS
        </h2>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* LIVE NOW */}
          <div className="flex flex-col">
            <h3 className="mb-4 font-orbitron text-xl uppercase text-[#f05353]">
              LIVE NOW
            </h3>
            <div className="flex-1 rounded-xl border border-neutral-800 bg-[#1a1a1a] p-6 shadow-lg">
              <div className="mb-6 flex items-start justify-between border-b border-neutral-700 pb-4">
                <div>
                  <h4 className="text-xl font-bold text-white">Bengaluru Regionals</h4>
                  <p className="text-sm text-neutral-400">Lorem Ipsum</p>
                </div>
                <span className="rounded bg-[#f05353] px-3 py-1 text-xs font-semibold text-white">
                  Ongoing
                </span>
              </div>

              {/* Tournament Bracket */}
              <div className="mt-8 flex items-center justify-center py-4">
                <div className="flex w-full items-center justify-between">
                  {/* Round 1 */}
                  <div className="flex flex-col justify-between h-[280px]">
                    <div className="h-10 w-24 rounded-md bg-[#333]"></div>
                    <div className="h-10 w-24 rounded-md bg-[#333]"></div>
                    <div className="h-10 w-24 rounded-md bg-[#333]"></div>
                    <div className="h-10 w-24 rounded-md bg-[#333]"></div>
                  </div>
                  
                  {/* Connecting lines 1 */}
                  <div className="flex flex-col justify-around h-[280px] w-8">
                    <div className="h-[90px] border-r-2 border-y-2 border-[#f05353]/60 w-full rounded-r-lg"></div>
                    <div className="h-[90px] border-r-2 border-y-2 border-[#f05353]/60 w-full rounded-r-lg"></div>
                  </div>

                  {/* Round 2 */}
                  <div className="flex flex-col justify-around h-[280px]">
                    <div className="h-10 w-24 rounded-md bg-[#333]"></div>
                    <div className="h-10 w-24 rounded-md bg-[#333]"></div>
                  </div>

                  {/* Connecting lines 2 */}
                  <div className="flex flex-col justify-center h-[280px] w-8">
                    <div className="h-[140px] border-r-2 border-y-2 border-[#f05353]/60 w-full rounded-r-lg"></div>
                  </div>

                  {/* Final */}
                  <div className="flex flex-col justify-center h-[280px]">
                    <div className="h-10 w-24 rounded-md bg-[#333]"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* UPCOMING */}
          <div className="flex flex-col">
            <h3 className="mb-4 font-orbitron text-xl uppercase text-white">
              UPCOMING
            </h3>
            <div className="flex-1 flex flex-col justify-between gap-6">
              {[
                { title: "National RoboWars Championship", date: "24/11/25", location: "Mumbai Arena", category: "Combat" },
                { title: "Drone Racing League Qualifier", date: "05/12/25", location: "Delhi Sports Complex", category: "Aeromodelling" },
              ].map((event, idx) => (
                <div key={idx} className="flex-1 rounded-xl border border-neutral-800 bg-[#1a1a1a] p-6 shadow-lg flex flex-col justify-center">
                  <h4 className="mb-4 text-xl font-bold text-white">{event.title}</h4>
                  <div className="mb-6 flex items-center justify-between text-sm text-neutral-400">
                    <div>
                      <p className="font-semibold text-neutral-300">Date</p>
                      <p>{event.date}</p>
                    </div>
                    <div>
                      <p className="font-semibold text-neutral-300">Location</p>
                      <p>{event.location}</p>
                    </div>
                    <div>
                      <p className="font-semibold text-neutral-300">Category</p>
                      <p>{event.category}</p>
                    </div>
                  </div>
                  <button className="w-full rounded-md bg-[#f05353] py-3 text-sm font-bold tracking-wider text-white transition hover:bg-red-600">
                    REGISTER
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* PAST RESULTS */}
          <div className="flex flex-col">
            <h3 className="mb-4 font-orbitron text-xl uppercase text-white">
              PAST RESULTS
            </h3>
            <div className="flex-1 rounded-xl border border-neutral-800 bg-[#1a1a1a] p-6 shadow-lg">
              <div className="flex flex-col">
                {[1, 2, 3].map((item, idx) => (
                  <div key={idx} className={`py-5 ${idx !== 2 ? 'border-b border-neutral-700' : ''}`}>
                    <h4 className="mb-1 text-xl font-bold text-white">Bengaluru Regionals</h4>
                    <p className="text-sm text-neutral-400">Lorem Ipsum</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EventsSection;