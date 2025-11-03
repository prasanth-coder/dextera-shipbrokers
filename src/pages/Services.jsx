import { useState } from "react";
import { Link } from "react-router-dom";

import tankerImg from "../assests/tanker image 2.jpg";
import salesImg from "../assests/SalePurchase image 1.webp";
import chemTan1Img from "../assests/chemical tanker image 1.webp";
import chemTan2Img from "../assests/Chemical tanker image 2.webp";

export default function ServicesPage() {
  const [activeService, setActiveService] = useState("dry-cargo");

  const services = [
    { id: "dry-cargo", title: "Dry Cargo", image: tankerImg },
    { id: "tankers", title: "Tankers", image: salesImg },
    { id: "derivatives", title: "Derivatives", image: chemTan1Img },
    { id: "lng", title: "LNG", image: chemTan2Img },
    { id: "lpg", title: "LPG", image: chemTan2Img },
    { id: "snp", title: "Sale & Purchase (S&P)", image: chemTan2Img },
    
  ];

  return (
    <section className="flex flex-col md:flex-row w-full min-h-screen bg-white">
      {/* LEFT SIDE: Fixed-size image */}
      <div className="hidden md:flex w-[45%] sticky top-0 h-screen items-center justify-center bg-white">
        <div className="relative w-[450px] h-[550px] flex items-center justify-center overflow-hidden rounded-xl">
          <img
            src={services.find((s) => s.id === activeService)?.image}
            alt={activeService}
            className="w-full h-full object-cover rounded-xl"
          />
        </div>
      </div>

      {/* RIGHT SIDE: Service List */}
      <div className="w-full md:w-[55%] px-8 md:px-16 py-16">
        <h1 className="text-4xl md:text-5xl font-bold text-primary mb-16">
          Our Services
        </h1>

        <div className="flex flex-col divide-y divide-gray-300">
          {services.map((service) => {
            const isActive = activeService === service.id;
            return (
              <Link
                key={service.id}
                to={`/services/${service.id}`}
                onMouseEnter={() => setActiveService(service.id)}
                className={`flex items-center justify-between py-6 transition-all duration-300 ${
                  isActive ? "text-blue-900 font-semibold" : "text-gray-400"
                }`}
              >
                <div className="text-2xl md:text-3xl tracking-wide">
                  {service.title}
                </div>
                {isActive && (
                  <span className="text-blue-900 text-3xl transition-transform duration-300">
                    →
                  </span>
                )}
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
