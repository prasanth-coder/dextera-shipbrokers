import React from "react";
import ServiceLayout from "../../components/ServiceLayout";
import spImg from "../../assests/SalePurchase image 1.webp"; // ✅ replace with your actual image path

export default function SalePurchase() {
  return (
    <ServiceLayout
      subtitle="BROKING SERVICES"
      title="Sale & Purchase (S&P) ⚓"
      image={spImg}
    >
      {/* Short Intro */}
      <p className="text-xl font-medium text-primary mb-8 italic">
        Vessel acquisition, sales & valuation management.
      </p>

      {/* Main Content */}
      <p className="text-lg text-gray-700 mb-6 leading-relaxed">
        Dextera’s <span className="font-semibold text-secondary">Sale & Purchase (S&P) Division</span> supports shipowners,
        operators, and investors in buying and selling vessels across all market segments. Our experienced brokers provide
        in-depth market insight, practical guidance, and independent advice to help clients make informed decisions.
      </p>

      <p className="text-lg text-gray-700 mb-6 leading-relaxed">
        We assist with <span className="font-medium">vessel identification, evaluation, negotiation,</span> and{" "}
        <span className="font-medium">transaction execution,</span> ensuring every deal is structured efficiently,
        transparently, and in the client’s best interest.
      </p>

      <p className="text-lg text-gray-700 mb-6 leading-relaxed">
        By continuously monitoring <span className="font-medium">market trends</span> and analyzing{" "}
        <span className="font-medium">transaction data,</span> Dextera provides proactive advice on{" "}
        <span className="font-medium">timing, valuations,</span> and{" "}
        <span className="font-medium">emerging opportunities,</span> helping clients maximize commercial value and minimize
        transaction risk.
      </p>

      <p className="text-lg text-gray-700 leading-relaxed">
        Our consultancy services include{" "}
        <span className="font-medium">market forecasting, investment analysis,</span> and{" "}
        <span className="font-medium">fleet strategy advisory,</span> providing clients with actionable insights to
        optimize asset portfolios and achieve long-term success.
      </p>
    </ServiceLayout>
  );
}
