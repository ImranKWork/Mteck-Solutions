import { Icons } from "../../utils/icons";
import { Images } from "../../utils/images";

const Aboutus = ({ visibleSections }) => {
  return (
    <section id="about" className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-800">
          About Us
        </h2>
        <div className="flex justify-center">
          <div
            className={`w-full max-w-2xl transition-all duration-1000 transform ${
              visibleSections.about
                ? "translate-x-0 opacity-100"
                : "-translate-x-10 opacity-0"
            }`}
          >
            <h3 className="text-2xl font-semibold mb-4 text-blue-600 text-center">
              Who We Are
            </h3>
            <p className="text-gray-700 mb-6 text-center">
              Founded in July 2025, Mteck Solutions is a forward-thinking IT
              company committed to driving innovation and empowering businesses
              through cutting-edge technology
            </p>
            <p className="text-gray-700 mb-6 text-center">
              Our team of dedicated developers, creative designers, and
              strategic thinkers collaborates closely to deliver solutions that
              are not only technically robust but also perfectly aligned with
              your business vision and goals. Founded in 2015, TechSolutions has
              been at the forefront of digital transformation, helping
              businesses of all sizes harness the power of technology to achieve
              their goals.
            </p>
            <div className="flex items-center justify-center space-x-4">
              <div className="bg-blue-100 p-3 rounded-full">
                <Icons.Users className="text-blue-600" size={24} />
              </div>
              <div className="text-center">
                <h4 className="font-semibold text-gray-800">
                  Experienced Team
                </h4>
                <p className="text-gray-600">Over 20+ IT professionals</p>
              </div>
            </div>
          </div>
          {/* Right section commented out
          <div
            className={`md:w-1/2 mt-10 md:mt-0 md:pl-12 flex justify-center transition-all duration-1000 transform ${
              visibleSections.about
                ? "translate-x-0 opacity-100"
                : "translate-x-10 opacity-0"
            }`}
          >
            <div className="w-full max-w-md h-64 bg-gray-100 rounded-lg shadow flex items-center justify-center">
              <img
                src={Images.teamWork}
                alt="Team at work"
                className="rounded-lg"
              />
            </div>
          </div>
          */}
        </div>
      </div>
    </section>
  );
};
export default Aboutus;
