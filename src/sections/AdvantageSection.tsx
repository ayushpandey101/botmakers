import { Medal, Gavel, Briefcase, Zap, User, Shield } from "lucide-react";

const AdvantageSection = () => {
  const advantagesList = [
    {
      title: "NATIONAL RECOGNITION",
      description: "\"Benchmark your skills on India's official robotics leaderboard.\"",
      icon: Medal
    },
    {
      title: "FAIR JUDGING",
      description: "\"Compete with confidence under standardized, expert-led evaluation.\"",
      icon: Gavel
    },
    {
      title: "CAREER OPS",
      description: "\"Bridge the gap between arena victories and top-tier tech placements.\"",
      icon: Briefcase
    },
    {
      title: "HIGH - ENERGY ECO",
      description: "\"Join a nationwide community of elite innovators and robotics athletes.\"",
      icon: Zap
    }
  ];

  const leaderboardList = [
    { rank: "02", name: "Aarav Sharma", points: "22000", color: "blue" },
    { rank: "03", name: "Vikram Singh", points: "20030", color: "blue" },
    { rank: "04", name: "Rahul Deshmukh", points: "19500", color: "pink" },
    { rank: "05", name: "Kavya Patel", points: "15060", color: "pink" },
    { rank: "06", name: "Sneha Reddy", points: "13865", color: "pink" },
    { rank: "07", name: "Arjun Verma", points: "10954", color: "pink" },
    { rank: "08", name: "Neha Gupta", points: "9057", color: "pink" },
  ];

  return (
    <section
      id="advantages"
      className="relative overflow-hidden bg-[#1a1a1a] py-24"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-16 lg:grid-cols-2">
          {/* LEFT */}
          <div className="pt-8">
            <p className="mb-2 font-orbitron font-bold text-[#f05353] tracking-widest uppercase">
              WHY REGISTER ?
            </p>
            <h2 className="mb-12 font-orbitron text-3xl font-bold uppercase tracking-wider text-white md:text-4xl">
              THE LEAGUE ADVANTAGE
            </h2>

            <div className="space-y-10">
              {advantagesList.map((item) => {
                const IconComponent = item.icon;
                return (
                  <div
                    key={item.title}
                    className="flex gap-6 items-start"
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center text-[#f05353]">
                      <IconComponent size={40} strokeWidth={2} />
                    </div>

                    <div>
                      <h3 className="mb-2 font-orbitron text-xl font-bold text-white tracking-wide">
                        {item.title}
                      </h3>
                      <p className="text-[15px] text-neutral-400 max-w-md">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* RIGHT */}
          <div className="flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[380px] overflow-hidden rounded-xl border border-neutral-800 bg-[#0d0d0d] shadow-2xl">
              
              {/* Circuit Board Background Pattern */}
              <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/circuit-board.png')] opacity-20 mix-blend-screen"></div>

              {/* Glowing vertical lines to simulate the screenshot's bg */}
              <div className="absolute inset-0 pointer-events-none">
                <div className="absolute left-1/4 top-0 h-full w-[1px] bg-blue-500/20 shadow-[0_0_10px_rgba(59,130,246,0.8)]"></div>
                <div className="absolute right-1/4 top-0 h-full w-[1px] bg-blue-500/20 shadow-[0_0_10px_rgba(59,130,246,0.8)]"></div>
              </div>

              <div className="relative z-10 p-6 flex flex-col h-full">
                <h3 className="mb-6 text-center font-orbitron text-2xl font-bold tracking-widest text-white">
                  LEADERBOARD
                </h3>

                {/* Top Rank (#1) */}
                <div className="mb-8 flex flex-col items-center">
                  <div className="relative mb-3 flex h-20 w-20 items-center justify-center bg-[#fbbf24] rounded-md shadow-[0_0_20px_rgba(251,191,36,0.4)]">
                    <User size={48} className="text-[#0d0d0d]" />
                    <div className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-[#1a1a1a] border border-[#fbbf24]">
                      <span className="text-[10px] text-[#fbbf24]">★</span>
                    </div>
                  </div>
                  <p className="text-sm text-white">#01 - Ayush Pandey</p>
                  <p className="font-orbitron text-3xl font-bold text-white">
                    508754
                  </p>
                </div>

                {/* Other Ranks */}
                <div className="space-y-3">
                  {leaderboardList.map((team) => (
                    <div
                      key={team.rank}
                      className="flex items-center justify-between rounded-lg border border-neutral-700 bg-[#1a1a1a]/80 px-4 py-2 backdrop-blur-sm"
                    >
                      <div className="flex items-center gap-3">
                        <span className="font-orbitron text-sm font-bold text-white w-5">{team.rank}</span>
                        <div className={`flex h-6 w-6 items-center justify-center rounded bg-${team.color}-500`}>
                          <User size={14} className="text-white" />
                        </div>
                        <span className="text-sm text-white">{team.name}</span>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        <span className="font-orbitron text-sm font-bold text-white">{team.points}</span>
                        <Shield size={14} className={`text-${team.color}-400 fill-${team.color}-400/20`} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AdvantageSection;
