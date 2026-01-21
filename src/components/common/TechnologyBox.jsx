const TechnologyBox = ({ title, description, technologies, src }) => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow flex flex-col items-center justify-between">
      {src && (
        <div className="mb-4 transform hover:scale-105 transition-transform duration-300">
          <img
            src={src}
            alt={title}
            className="w-20 h-20 rounded-full object-cover shadow-md"
          />
        </div>
      )}
      {/* {icon && <div className="mb-4">{icon}</div>}
      {logo && <div className="mb-4 w-16 h-16">{logo}</div>} */}
      <h3 className="text-xl font-bold text-gray-800 text-center mb-2 hover:text-blue-600 transition-colors">
        {title}
      </h3>
      {description && (
        <p className="mt-2 text-center text-gray-600">{description}</p>
      )}
      <div className="mt-3 flex flex-wrap justify-center gap-2">
        {technologies.map((tech, idx) => (
          <span
            key={idx}
            className="px-3 py-1 text-sm bg-blue-100 text-blue-600 rounded-full hover:bg-blue-200 transition-colors"
          >
            {tech}
          </span>
        ))}
      </div>
    </div>
  );
};

export default TechnologyBox;
