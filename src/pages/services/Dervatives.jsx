import React from "react";
import ServiceLayout from "../../components/ServiceLayout";
import derivativesImg from "../../assests/Chemical tanker image 2.webp";

export default function Derivatives() {
  return (
    <ServiceLayout
      subtitle="BROKING SERVICES"
      title="Derivatives"
      image={derivativesImg}
    >
      <p className="text-lg mb-6">
        <span className="font-semibold text-secondary">SSY Futures</span>, the commodities arm of SSY, is one of the world’s
        leading specialists in executing freight and commodity futures and options with dedicated offices in
        <span className="font-semibold"> London, Singapore, Dubai, and Stamford CT</span>, ensuring a global reach.
      </p>

      <p className="text-lg mb-6">
        Initially specialising in the freight markets, today we have grown laterally into iron ore, coking coal, steels,
        base metals, battery materials, carbon, and agricultural derivatives. Our customer base is diverse and includes
        major industry participants across multiple sectors.
      </p>

      <p className="text-lg mb-8">
        We transact quickly and fairly to ensure customers have access to the best available pricing. Our broking teams
        are highly experienced and undergo continual professional training to maintain the highest compliance and
        service standards.
      </p>

      <h3 className="text-2xl font-semibold text-primary mb-4">
        Our customer base includes:
      </h3>
      <ul className="list-disc ml-6 space-y-2 text-lg">
        <li>Banks & Financial Institutions</li>
        <li>Investment Funds</li>
        <li>Commodity Trading Houses</li>
        <li>Mining Companies</li>
        <li>Energy Providers</li>
        <li>Ship Owners & Operators</li>
        <li>Logistics Specialists</li>
      </ul>
    </ServiceLayout>
  );
}
