import { Code, Cpu, Phone } from "lucide-react";

// export const techStack = [
//     { name: "React", icon: <Code className="text-blue-500" size={40} /> },
//     { name: "Node.js", icon: <Code className="text-green-500" size={40} /> },
//     {
//       name: "Cloud Services",
//       icon: <Cpu className="text-purple-500" size={40} />,
//     },
//     { name: "Database", icon: <Code className="text-orange-500" size={40} /> },
//     { name: "DevOps", icon: <Cpu className="text-red-500" size={40} /> },
//     {
//       name: "Mobile Development",
//       icon: <Phone className="text-cyan-500" size={40} />,
//     },
//   ];
export const techStack = [
  {
    name: "Web Development",
    icon: <Code className="text-blue-500" size={40} />,
    tech: [
      "React.js",
      "Next.js",
      "Angular",
      "Vue.js",
      "Tailwind CSS",
      "Bootstrap",
    ],
  },
  {
    name: "Mobile Development",
    icon: <Phone className="text-cyan-500" size={40} />,
    tech: [
      "React Native",
      "Flutter",
      "Swift (iOS)",
      "Kotlin (Android)",
    ],
  },
  {
    name: "Backend Development",
    icon: <Cpu className="text-purple-500" size={40} />,
    tech: [
      "Node.js",
      "NestJS",
      "Express.js",
      "MongoDB",
      "MySQL",
    ],
  },
  // {
  //   name: "Cloud Services",
  //   icon: <Cpu className="text-purple-500" size={40} />,
  // },
  // { name: "Database", icon: <Code className="text-orange-500" size={40} /> },
  // { name: "DevOps", icon: <Cpu className="text-red-500" size={40} /> },
];
