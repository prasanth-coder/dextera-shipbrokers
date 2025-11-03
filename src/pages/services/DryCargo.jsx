import React from "react";
import ServiceLayout from "../../components/ServiceLayout";
import dryCargoImg from "../../assests/tanker image 2.jpg"; 

export default function DryCargo() {
  return (
    <ServiceLayout
      subtitle="BROKING SERVICES"
      title="Dry Cargo ⚓"
      image={dryCargoImg}
    >
      {/* Short intro */}
      <p className="text-lg text-gray-700 mb-6">
        Chartering bulk commodities like coal, iron ore, and grains.
      </p>

      {/* Main content */}
      <p className="text-lg text-gray-700 mb-6 leading-relaxed">
        At <span className="font-semibold text-secondary">Dextera Shipbrokers</span>, we bring a fresh, dynamic approach to Dry Cargo
        chartering. Our team of experienced brokers is committed to being fully responsive
        and readily available, ensuring clients receive timely, actionable market intelligence
        to make informed decisions.
      </p>

      <p className="text-lg text-gray-700 mb-6 leading-relaxed">
        Equipped with advanced data systems and rapid communications, we gather and analyze
        market information efficiently, enabling us to deliver solutions tailored to each client’s
        unique requirements. Our expertise spans all key vessel sizes –{" "}
        <span className="font-medium">Capesize, Panamax, Supramax, and Handysize</span> – allowing us to support clients
        across a wide range of cargoes, from major bulks like coal, iron ore, and grain to minor bulks
        including fertilizers, steel products, cement, sugar, and biomass.
      </p>

      <p className="text-lg text-gray-700 mb-6 leading-relaxed">
        Dextera prides itself on providing a comprehensive chartering service, covering{" "}
        <span className="font-medium">spot charters, time charters, voyage charters,</span> and{" "}
        <span className="font-medium">contracts of affreightment (COAs)</span>. We are adept at structuring both short-
        and long-term freight agreements, helping clients optimize their supply chains and maximize
        vessel employment.
      </p>

      <p className="text-lg text-gray-700 leading-relaxed">
        Our team combines market knowledge with analytical insight, leveraging real-time data and
        research to deliver strategies that are practical, informed, and results-oriented. While new
        to the market, Dextera Shipbrokers is committed to building lasting partnerships based on
        transparency, efficiency, and a dedication to client success.
      </p>
    </ServiceLayout>
  );
}
