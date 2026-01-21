import { projectsData } from "../../utils/projectsConstant.jsx";
import TechnologyBox from "../common/TechnologyBox";

const Projects = ({ visibleSections }) => {
  console.log("projectsData", projectsData);

  return (
    <section id="projects" className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-6">
        <div
          className={`text-center mb-12 transition-all duration-1000 transform ${
            visibleSections.projects
              ? "translate-y-0 opacity-100"
              : "translate-y-10 opacity-0"
          }`}
        >
          <h2 className="text-3xl font-bold text-gray-800 mb-4">
            Our Projects
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Explore our portfolio of innovative solutions that showcase our
            expertise in cutting-edge technologies.
          </p>
        </div>

        <div
          className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 transition-all duration-1000 transform ${
            visibleSections.projects
              ? "translate-y-0 opacity-100"
              : "translate-y-10 opacity-0"
          }`}
        >
          {projectsData.map((project, index) => (
            <TechnologyBox
              key={index}
              title={project.title}
              description={project.description}
              technologies={project.technologies}
              icon={project.icon}
              src={project.src}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
