import { Icons } from "../../utils/icons";
import Lottie from "lottie-react";
import animationData from "../../assets/animation.json";

const HeroSection = ({ scrollToSection, visibleSections }) => {
  return (
    <section
      id="hero"
      className="pt-20 pb-16 md:pt-32 md:pb-24 bg-gradient-to-r from-blue-500 to-purple-600 text-white"
    >
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center">
          <div
            className={`md:w-1/2 transition-all duration-1000 transform ${
              visibleSections.hero
                ? "translate-x-0 opacity-100"
                : "-translate-x-10 opacity-0"
            }`}
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Innovative IT Solutions for Your Business
            </h1>
            <p className="text-xl mb-8">
              We transform ideas into powerful software solutions that drive
              business growth and efficiency.
            </p>
            <button
              onClick={() => scrollToSection("contact")}
              className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors"
            >
              Get in Touch
            </button>
          </div>
          <div
            className={`md:w-1/2 mt-10 md:mt-0 flex justify-center transition-all duration-1000 transform ${
              visibleSections.hero
                ? "translate-x-0 opacity-100"
                : "translate-x-10 opacity-0"
            }`}
          >
            <div className="w-full max-w-md bg-white bg-opacity-20 rounded-lg shadow-lg flex items-center justify-center p-4">
              <Lottie animationData={animationData} loop={true} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
