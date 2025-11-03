import React from "react";
import ServiceLayout from "../../components/ServiceLayout";
import lpgImg from "../../assests/tanker image 2.jpg"; 
export default function Lpg() {
  return (
    <ServiceLayout
      subtitle="BROKING SERVICES"
      title="LPG 🔹"
      image={lpgImg}
    >
      {/* Short Intro */}
      <p className="text-xl font-medium text-primary mb-8 italic">
        Transporting liquefied petroleum gases safely.
      </p>

      {/* Main Content */}
      <p className="text-lg text-gray-700 mb-6 leading-relaxed">
        Dextera’s <span className="font-semibold text-secondary">LPG Division</span> provides dedicated support to gas
        producers, traders, shipowners, and operators around the world. Our experienced brokers combine market knowledge,
        responsiveness, and independence to deliver flexible, customized solutions that meet client needs.
      </p>

      <p className="text-lg text-gray-700 mb-6 leading-relaxed">
        We manage global requirements for the <span className="font-medium">spot and period carriage of LPG,</span>{" "}
        covering <span className="font-medium">pressurized and semi-refrigerated vessels,</span> as well as{" "}
        <span className="font-medium">time charters</span> and{" "}
        <span className="font-medium">contracts of affreightment (COAs).</span>
      </p>

      <p className="text-lg text-gray-700 mb-6 leading-relaxed">
        Leveraging real-time market data and deep industry insights, we provide proactive guidance on{" "}
        <span className="font-medium">emerging opportunities, changing trends,</span> and{" "}
        <span className="font-medium">fleet optimization.</span> Dextera works closely with clients to{" "}
        <span className="font-medium">maximize vessel utilization</span> and{" "}
        <span className="font-medium">enhance operational efficiency.</span>
      </p>

      <p className="text-lg text-gray-700 leading-relaxed">
        Our consultancy services include{" "}
        <span className="font-medium">trade and demand analysis, earnings forecasting,</span> and{" "}
        <span className="font-medium">market opportunity identification,</span> providing clients with actionable
        intelligence to make informed decisions and maintain a competitive edge.
      </p>
    </ServiceLayout>
  );
}
