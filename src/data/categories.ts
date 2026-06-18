import {
  Puzzle,
  Rocket,
  Cpu,
  Trophy,
} from "lucide-react";

export const categories = [
  {
    id: 1,
    title: "Mini Makers",
    description:
      "Designed for beginners entering the world of robotics and STEM innovation.",
    icon: Puzzle,
    gradient: "from-pink-500 to-orange-500",
  },
  {
    id: 2,
    title: "Robo Explorers",
    description:
      "Challenge yourself with advanced robotics competitions and projects.",
    icon: Rocket,
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    id: 3,
    title: "Bot Masters",
    description:
      "Compete at national level events and build industry-grade solutions.",
    icon: Cpu,
    gradient: "from-purple-500 to-indigo-500",
  },
  {
    id: 4,
    title: "Pro League",
    description:
      "Elite competitions for professional teams and robotics champions.",
    icon: Trophy,
    gradient: "from-yellow-500 to-red-500",
  },
];