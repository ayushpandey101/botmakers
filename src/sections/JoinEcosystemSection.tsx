import { Gavel, Users, HandHelping, ArrowRight } from "lucide-react";
import nitDelhiLogo from "../assets/NITDelhi.png";
import indianBitLogo from "../assets/IndianBitLogo.png";
import nitSilcharLogo from "../assets/NitSilcharLogo.png";
import delhiveryLogo from "../assets/DelhiveryLogo.png";
import iitbLogo from "../assets/IITB.png";
import generalRoboticsLogo from "../assets/GeneralRobotics.png";

const cards = [
  {
    title: "Become a Judge",
    description:
      "Help evaluate competitions and support the robotics ecosystem.",
    icon: Gavel,
  },
  {
    title: "Become a Volunteer",
    description: "Assist in organizing events and gain valuable experience.",
    icon: HandHelping,
  },
  {
    title: "Join Community",
    description:
      "Connect with thousands of builders, innovators and robotics enthusiasts.",
    icon: Users,
  },
];

const JoinEcosystemSection = () => {
  return (
    <section
      id="community"
      className="relative overflow-hidden bg-black py-20"
    >
      <div className="mx-auto max-w-7xl px-6">
        {/* Heading */}
        <div className="mb-12">
          <h2 className="font-orbitron text-3xl font-bold uppercase md:text-4xl">
            JOIN THE ECOSYSTEM
          </h2>
        </div>

        {/* Cards */}
        <div className="grid gap-6 md:grid-cols-3">
          {/* Card 1 */}
          <div className="rounded-xl border border-neutral-800 bg-[#0d0d0d] p-6 shadow-lg">
            <h3 className="mb-6 font-orbitron text-xl font-bold uppercase">
              BECOME IN JUDGE
            </h3>
            <form className="flex flex-col gap-4">
              <input type="text" placeholder="Name" className="rounded-md border border-neutral-700 bg-[#1a1a1a] px-4 py-2 text-sm text-white placeholder-neutral-500 focus:border-red-500 focus:outline-none" />
              <input type="text" placeholder="Location" className="rounded-md border border-neutral-700 bg-[#1a1a1a] px-4 py-2 text-sm text-white placeholder-neutral-500 focus:border-red-500 focus:outline-none" />
              <input type="text" placeholder="Enroll" className="rounded-md border border-neutral-700 bg-[#1a1a1a] px-4 py-2 text-sm text-white placeholder-neutral-500 focus:border-red-500 focus:outline-none" />
              <button type="button" className="mt-2 w-full rounded-md bg-[#f05353] py-3 text-sm font-bold tracking-wider text-white transition hover:bg-red-600">
                SIGN UP
              </button>
            </form>
          </div>

          {/* Card 2 */}
          <div className="rounded-xl border border-neutral-800 bg-[#0d0d0d] p-6 shadow-lg">
            <h3 className="mb-6 font-orbitron text-xl font-bold uppercase">
              VOLUNTEER
            </h3>
            <form className="flex flex-col gap-4">
              <input type="text" placeholder="Name" className="rounded-md border border-neutral-700 bg-[#1a1a1a] px-4 py-2 text-sm text-white placeholder-neutral-500 focus:border-red-500 focus:outline-none" />
              <input type="text" placeholder="Location" className="rounded-md border border-neutral-700 bg-[#1a1a1a] px-4 py-2 text-sm text-white placeholder-neutral-500 focus:border-red-500 focus:outline-none" />
              <input type="text" placeholder="Enroll" className="rounded-md border border-neutral-700 bg-[#1a1a1a] px-4 py-2 text-sm text-white placeholder-neutral-500 focus:border-red-500 focus:outline-none" />
              <button type="button" className="mt-2 w-full rounded-md bg-[#f05353] py-3 text-sm font-bold tracking-wider text-white transition hover:bg-red-600">
                SIGN UP
              </button>
            </form>
          </div>

          {/* Card 3 */}
          <div className="rounded-xl border border-neutral-800 bg-[#0d0d0d] p-6 shadow-lg">
            <h3 className="mb-6 font-orbitron text-xl font-bold uppercase">
              COMMUNITY MEMBER
            </h3>
            <form className="flex flex-col gap-4">
              <input type="text" placeholder="Name" className="rounded-md border border-neutral-700 bg-[#1a1a1a] px-4 py-2 text-sm text-white placeholder-neutral-500 focus:border-red-500 focus:outline-none" />
              <input type="text" placeholder="Location" className="rounded-md border border-neutral-700 bg-[#1a1a1a] px-4 py-2 text-sm text-white placeholder-neutral-500 focus:border-red-500 focus:outline-none" />
              <input type="text" placeholder="Enroll" className="rounded-md border border-neutral-700 bg-[#1a1a1a] px-4 py-2 text-sm text-white placeholder-neutral-500 focus:border-red-500 focus:outline-none" />
              <button type="button" className="mt-2 w-full rounded-md bg-[#f05353] py-3 text-sm font-bold tracking-wider text-white transition hover:bg-red-600">
                SIGN UP
              </button>
            </form>
          </div>
        </div>

        {/* Sponsors Section */}
        <div className="mt-24">
          <h2 className="mb-12 font-orbitron text-2xl font-bold uppercase">
            SPONSORS
          </h2>
          
          <div className="grid grid-cols-2 gap-8 md:grid-cols-3 lg:gap-12">
            <div className="flex items-center gap-4">
              <img src={nitDelhiLogo} alt="NIT Delhi Logo" className="h-16 w-16 object-contain" />
              <span className="font-semibold text-neutral-300">NIT DELHI</span>
            </div>
            <div className="flex items-center gap-4">
              <img src={indianBitLogo} alt="Indian Bit Logo" className="h-16 w-16 object-contain" />
              <span className="font-semibold text-neutral-300">INDIAN BIT</span>
            </div>
            <div className="flex items-center gap-4">
              <img src={nitSilcharLogo} alt="NIT Silchar Logo" className="h-16 w-16 object-contain" />
              <span className="font-semibold text-neutral-300">NIT SILCHAR</span>
            </div>
            <div className="flex items-center gap-4">
              <img src={delhiveryLogo} alt="Robo Company Logo" className="h-8 w-24 object-contain" />
              <span className="font-semibold text-neutral-300">ROBO<br/>COMPANY</span>
            </div>
            <div className="flex items-center gap-4">
              <img src={iitbLogo} alt="IIT Bombay Logo" className="h-16 w-16 object-contain" />
              <span className="font-semibold text-neutral-300">IIT BOMBAY</span>
            </div>
            <div className="flex items-center gap-4">
              <img src={generalRoboticsLogo} alt="General Robotics Logo" className="h-8 w-24 object-contain" />
              <span className="font-semibold text-neutral-300">ROBO<br/>COMPANY</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default JoinEcosystemSection;
