import React from "react";
import ServiceLayout from "../../components/ServiceLayout";
import tankerImg from "../../assests/tanker image 2.jpg"; 

export default function Tankers() {
  return (
    <ServiceLayout
      subtitle="BROKING SERVICES"
      title="Tankers"
      image={tankerImg}
    >
      {/* Short Intro */}
      <p className="text-xl font-medium text-primary mb-8 italic">
        Spot & period charters for crude & refined products.
      </p>

      {/* Main Content */}
      <p className="text-lg text-gray-700 mb-6 leading-relaxed">
        Dextera’s <span className="font-semibold text-secondary">Tanker Division</span> works closely with oil companies,
        traders, shipowners, and operators worldwide. Our team of experienced brokers, strategically positioned to cover
        key markets, combines agility and independence to provide the scale and flexibility clients need to succeed.
      </p>

      <p className="text-lg text-gray-700 mb-6 leading-relaxed">
        We handle global requirements for the spot carriage of{" "}
        <span className="font-medium">crude oil and refined petroleum products</span> across all vessel sizes, as well as{" "}
        <span className="font-medium">contracts of affreightment (COAs)</span> and{" "}
        <span className="font-medium">time charter</span> enquiries.
      </p>

      <p className="text-lg text-gray-700 mb-6 leading-relaxed">
        By combining market knowledge with real-time data and analysis, we provide proactive advice on{" "}
        <span className="font-medium">market trends, emerging opportunities,</span> and{" "}
        <span className="font-medium">changing client requirements.</span> Our brokers work closely with clients to{" "}
        <span className="font-medium">optimize fleet employment, improve operational efficiency,</span> and{" "}
        <span className="font-medium">maximize returns.</span>
      </p>

      <p className="text-lg text-gray-700 leading-relaxed">
        Dextera also offers tailored consultancy support, including{" "}
        <span className="font-medium">commodity trade insights, earnings forecasting,</span> and{" "}
        <span className="font-medium">market opportunity analysis.</span> Our focus on responsive, professional service
        ensures clients receive reliable, practical solutions around the clock.
      </p>
    </ServiceLayout>
  );
}
