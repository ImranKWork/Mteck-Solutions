import { techStack } from "../../utils/technologyConstant";
import TechnologyBox from "../common/TechnologyBox";

const Technology = ({ visibleSections }) => {
  return (
    <section id="technology" className="py-16 md:py-24 bg-gray-50">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-800">
          Technologies We Work With
        </h2>
        <div
          className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 transition-all duration-1000 transform ${
            visibleSections.technology
              ? "translate-y-0 opacity-100"
              : "translate-y-10 opacity-0"
          }`}
        >
          {techStack.map((tech, index) => (
            <TechnologyBox
              key={index}
              title={tech.name}
              description="Building robust solutions with modern technologies"
              technologies={tech.tech}
              icon={tech.icon}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Technology;
