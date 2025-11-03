// src/components/ServiceInfo.jsx
import React from "react";

const ServiceInfo = ({ title, description, image, btnText = "Learn More" }) => {
  return (
    <section className="flex flex-col md:flex-row w-full min-h-screen border-b border-gray-200">
      {/* Left: Image */}
      <div className="w-full md:w-1/2 h-64 md:h-auto">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Right: Content */}
      <div className="flex-1 flex flex-col justify-center p-10 bg-white">
        <h2 className="text-4xl font-heading text-primary mb-4">{title}</h2>
        <p className="text-lg text-gray-700 mb-6">{description}</p>
        <button className="bg-secondary hover:bg-primary text-white px-6 py-3 rounded-lg font-semibold transition">
          {btnText} →
        </button>
      </div>
    </section>
  );
};

export default ServiceInfo;
