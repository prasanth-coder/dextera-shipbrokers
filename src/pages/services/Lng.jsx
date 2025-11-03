import React from "react";
import ServiceLayout from "../../components/ServiceLayout";
import lngImg from "../../assests/chemical tanker image 1.webp"; // ✅ replace with your actual LNG image path

export default function Lng() {
  return (
    <ServiceLayout
      subtitle="BROKING SERVICES"
      title="LNG"
      image={lngImg}
    >
      {/* Short Intro */}
      <p className="text-xl font-medium text-primary mb-8 italic">
        Spot & term chartering for liquefied natural gas.
      </p>

      {/* Main Content */}
      <p className="text-lg text-gray-700 mb-6 leading-relaxed">
        Dextera’s <span className="font-semibold text-secondary">LNG Division</span> supports charterers and shipowners in
        the global LNG market. Our team of expert brokers combines knowledge, responsiveness, and independence to provide
        clients with timely, practical solutions.
      </p>

      <p className="text-lg text-gray-700 mb-6 leading-relaxed">
        We manage requirements for <span className="font-medium">spot, short-term, and long-term LNG employment,</span>{" "}
        helping clients navigate freight opportunities and vessel availability. Our brokers deliver precise, data-driven
        advice to ensure that clients make informed commercial and operational decisions.
      </p>

      <p className="text-lg text-gray-700 mb-6 leading-relaxed">
        With proactive market analysis and real-time data, we advise clients on{" "}
        <span className="font-medium">market trends, fleet deployment,</span> and{" "}
        <span className="font-medium">strategic opportunities.</span> Dextera ensures that operations remain{" "}
        <span className="font-medium">efficient, profitable,</span> and{" "}
        <span className="font-medium">aligned with market developments.</span>
      </p>

      <p className="text-lg text-gray-700 leading-relaxed">
        Our consultancy services include{" "}
        <span className="font-medium">trade and demand forecasting, earnings projections,</span> and{" "}
        <span className="font-medium">investment analysis,</span> delivering actionable insights and value-added support
        for LNG stakeholders across the value chain.
      </p>
    </ServiceLayout>
  );
}
