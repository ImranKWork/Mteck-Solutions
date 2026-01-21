import { Icons } from "../../utils/icons";
import { useState, useCallback, memo, useEffect } from "react";

const ContactForm = memo(({ onSubmit, isLoading }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    message: "",
  });
  const [errors, setErrors] = useState({});

  const validateForm = useCallback(() => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Invalid email format";
    }
    if (!formData.mobile.trim()) {
      newErrors.mobile = "Mobile number is required";
    } else if (!/^[0-9]{10}$/.test(formData.mobile.replace(/\D/g, ""))) {
      newErrors.mobile = "Please enter a valid 10-digit mobile number";
    }
    if (!formData.message.trim()) newErrors.message = "Message is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [formData]);

  const handleInputChange = useCallback(
    (e) => {
      const { id, value } = e.target;
      let processedValue = value;

      // Format mobile number as user types
      if (id === "mobile") {
        // Remove all non-digit characters
        processedValue = value.replace(/\D/g, "");
        // Limit to 10 digits
        processedValue = processedValue.slice(0, 10);
      }

      setFormData((prev) => ({
        ...prev,
        [id]: processedValue,
      }));
      // Clear error when user starts typing
      if (errors[id]) {
        setErrors((prev) => ({ ...prev, [id]: "" }));
      }
    },
    [errors]
  );

  const handleSubmit = useCallback(
    async (e) => {
      e.preventDefault();
      if (!validateForm()) return;

      const formDataToSend = new URLSearchParams();
      formDataToSend.append("name", formData.name);
      formDataToSend.append("email", formData.email);
      formDataToSend.append("mobile", formData.mobile);
      formDataToSend.append("message", formData.message);

      await onSubmit(formDataToSend);
      setFormData({ name: "", email: "", mobile: "", message: "" });
    },
    [formData, onSubmit, validateForm]
  );

  return (
    <div className="bg-white p-6 rounded-lg shadow">
      <div className="mb-4">
        <label className="block text-gray-700 mb-2 font-bold" htmlFor="name">
          Name
        </label>
        <input
          type="text"
          id="name"
          className={`w-full px-4 py-2 border ${
            errors.name ? "border-red-500" : "border-gray-300"
          } rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900`}
          placeholder="Your Name"
          value={formData.name}
          onChange={handleInputChange}
        />
        {errors.name && (
          <p className="text-red-500 text-sm mt-1">{errors.name}</p>
        )}
      </div>
      <div className="mb-4">
        <label className="block text-gray-700 mb-2 font-bold" htmlFor="email">
          Email
        </label>
        <input
          type="email"
          id="email"
          className={`w-full px-4 py-2 border ${
            errors.email ? "border-red-500" : "border-gray-300"
          } rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900`}
          placeholder="your@email.com"
          value={formData.email}
          onChange={handleInputChange}
        />
        {errors.email && (
          <p className="text-red-500 text-sm mt-1">{errors.email}</p>
        )}
      </div>
      <div className="mb-4">
        <label className="block text-gray-700 mb-2 font-bold" htmlFor="mobile">
          Mobile Number
        </label>
        <input
          type="tel"
          id="mobile"
          className={`w-full px-4 py-2 border ${
            errors.mobile ? "border-red-500" : "border-gray-300"
          } rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900`}
          placeholder="Enter 10-digit mobile number"
          value={formData.mobile}
          onChange={handleInputChange}
          maxLength="10"
        />
        {errors.mobile && (
          <p className="text-red-500 text-sm mt-1">{errors.mobile}</p>
        )}
      </div>
      <div className="mb-4">
        <label className="block text-gray-700 mb-2 font-bold" htmlFor="message">
          Message
        </label>
        <textarea
          id="message"
          rows="4"
          className={`w-full px-4 py-2 border ${
            errors.message ? "border-red-500" : "border-gray-300"
          } rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900`}
          placeholder="How can we help you?"
          value={formData.message}
          onChange={handleInputChange}
        ></textarea>
        {errors.message && (
          <p className="text-red-500 text-sm mt-1">{errors.message}</p>
        )}
      </div>
      <button
        onClick={handleSubmit}
        disabled={isLoading}
        className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 transition-colors disabled:bg-blue-400 disabled:cursor-not-allowed"
      >
        {isLoading ? "Sending..." : "Send Message"}
      </button>
    </div>
  );
});

ContactForm.displayName = "ContactForm";

const ContactInfo = memo(() => (
  <div>
    <h3 className="text-2xl font-semibold mb-6">Contact Information</h3>
    <div className="space-y-6">
      <div className="flex items-center">
        <Icons.Mail className="mr-4" size={24} />
        <span>info@techsolutions.com</span>
      </div>
      <div className="flex items-center">
        <Icons.Phone className="mr-4" size={24} />
        <span>+91 79991-95791</span>
      </div>
      <div className="flex items-center">
        <Icons.MessageSquare className="mr-4" size={24} />
        <span>123 Tech Street, Silicon Valley, CA</span>
      </div>
    </div>
  </div>
));

ContactInfo.displayName = "ContactInfo";

const ContactUs = ({ visibleSections }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [submitStatus, setSubmitStatus] = useState({ type: "", message: "" });

  useEffect(() => {
    let timeoutId;
    if (submitStatus.message) {
      timeoutId = setTimeout(() => {
        setSubmitStatus({ type: "", message: "" });
      }, 3000);
    }
    return () => {
      if (timeoutId) {
        clearTimeout(timeoutId);
      }
    };
  }, [submitStatus.message]);

  const handleSubmit = useCallback(async (formDataToSend) => {
    setIsLoading(true);
    setSubmitStatus({ type: "", message: "" });

    try {
      const response = await fetch(
        "https://script.google.com/macros/s/AKfycbyyDhxB1kx9AA_BAjDJQHiaeyXAdwzmV8SpPYbLPJfzgiVsA2QsW75ToBMnVskngkDwtg/exec",
        {
          method: "POST",
          body: formDataToSend,
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
          },
        }
      );

      if (!response.ok) throw new Error("Network response was not ok");

      setSubmitStatus({
        type: "success",
        message: "Thanks for your message! We will get back to you soon.",
      });
    } catch {
      setSubmitStatus({
        type: "error",
        message: "Failed to send message. Please try again later.",
      });
    } finally {
      setIsLoading(false);
    }
  }, []);

  return (
    <section id="contact" className="py-16 md:py-24 bg-blue-600 text-white">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          Get In Touch
        </h2>
        {submitStatus.message && (
          <div
            className={`mb-6 p-4 rounded-lg text-center ${
              submitStatus.type === "success" ? "bg-green-500" : "bg-red-500"
            }`}
          >
            {submitStatus.message}
          </div>
        )}
        <div className="flex flex-col md:flex-row">
          <div
            className={`md:w-1/2 transition-all duration-1000 transform ${
              visibleSections.contact
                ? "translate-x-0 opacity-100"
                : "-translate-x-10 opacity-0"
            }`}
          >
            <ContactInfo />
          </div>
          <div
            className={`md:w-1/2 mt-10 md:mt-0 transition-all duration-1000 transform ${
              visibleSections.contact
                ? "translate-x-0 opacity-100"
                : "translate-x-10 opacity-0"
            }`}
          >
            <ContactForm onSubmit={handleSubmit} isLoading={isLoading} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default memo(ContactUs);
