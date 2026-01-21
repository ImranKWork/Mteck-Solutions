import { Icons } from "../../utils/icons";

const Header = ({ isScrolled, scrollToSection }) => {
  return (
    <header
      className={`fixed w-full top-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-md" : "bg-transparent"
      }`}
    >
      <div
        className={`container mx-auto px-6 flex justify-between items-center ${
          isScrolled ? "py-6" : "py-8"
        }`}
      >
        <div className="flex items-center">
          <Icons.Cpu className="text-white" size={28} />
          <span className="ml-2 text-xl font-bold text-white">
            TechSolutions
          </span>
        </div>
        <nav className={`hidden md:flex space-x-10`}>
          <button
            onClick={() => scrollToSection("hero")}
            className="text-white hover:text-blue-600 transition-colors font-semibold"
          >
            Home
          </button>
          <button
            onClick={() => scrollToSection("about")}
            className="text-white hover:text-blue-600 transition-colors font-semibold"
          >
            About
          </button>
          <button
            onClick={() => scrollToSection("projects")}
            className="text-white hover:text-blue-600 transition-colors font-semibold"
          >
            Projects
          </button>
          <button
            onClick={() => scrollToSection("contact")}
            className="text-white hover:text-blue-600 transition-colors font-semibold"
          >
            Contact Us
          </button>
        </nav>
        <div className="md:hidden">
          <button className="text-gray-800">
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16M4 18h16"
              ></path>
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
