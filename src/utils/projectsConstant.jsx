import { ShoppingCart, LineChart, Cloud, Wrench, Home, Users } from "lucide-react";
import Images from "./images";

export const projectsData = [
  {
    title: "Mealth Space",
    description:
      "A trusted mental health platform offering personalized care with experienced professionals at reasonable prices.",
    technologies: ["React", "Firebase"],
    image: "/path-to-image.jpg",
    live: "https://project-demo.com",
    icon: <ShoppingCart className="text-blue-500" size={40} />,
    src: Images.mealthSpace,
  },
  {
    title: "AC Doctor",
    description:
      "India's first dedicated AC servicing platform with specialized technicians for comprehensive air conditioner maintenance and repair.",
    technologies: ["Flutter", "NodeJs", "MongoDB"],
    image: "/path-to-image.jpg",
    live: "https://project-demo.com",
    icon: <Wrench className="text-orange-500" size={40} />,
    src: Images.acDoctor,
  },
  {
    title: "KaunsaHostel",
    description:
      "A comprehensive student accommodation platform helping students find the perfect hostel/PG with advanced filters and verified reviews.",
    technologies: ["Flutter", "Firebase"],
    image: "/path-to-image.jpg",
    live: "https://project-demo.com",
    icon: <Home className="text-indigo-500" size={40} />,
    src: Images.kaunsahostel,
  },
  {
    title: "ConnexGrow",
    description:
      "A platform for entrepreneurs, blending community and services for growth.",
    technologies: ["Flutter", "NodeJs", "MongoDB", "ReactJs"],
    image: "/path-to-image.jpg",
    live: "https://project-demo.com",
    icon: <Users className="text-green-500" size={40} />,
    src: Images.connecxGrow,
  },
];
