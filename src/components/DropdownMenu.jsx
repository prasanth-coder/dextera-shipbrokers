import React, { useState } from "react";
import { Link } from "react-router-dom";

import tankerImg from "../assests/tanker image 2.jpg";
import salesImg from "../assests/SalePurchase image 1.webp";
import chemTan1Img from "../assests/chemical tanker image 1.webp";
import chemTan2Img from "../assests/Chemical tanker image 2.webp";

const DropdownMenu = ({ isOpen }) => {
  const [hovered, setHovered] = useState("dry");

  const images = {
    dry: salesImg,
    tanker: tankerImg,
    lng: chemTan1Img,
    lpg: chemTan2Img,
  };

  return (
    <div
      className={`
        absolute 
        left-0 
        top-[100%] 
        hidden 
        group-hover:grid 
        grid-cols-[1.6fr_1fr]  /* ✅ Better width balance */
        bg-white 
        text-primary 
        shadow-xl 
        w-screen 
        border-t border-gray-200 
        transition-all 
        duration-300 
        ease-in-out 
        opacity-0 
        group-hover:opacity-100 
        translate-y-2 
        group-hover:translate-y-0 
        z-50
        ${isOpen ? "opacity-100 visible" : ""}
      `}
      style={{ height: "10vh" }}
    >
      {/* --- LEFT SECTION (Links) --- */}
      <div className="flex flex-col justify-start py-10 px-16 bg-white relative">
        <h4 className="text-gray-600 uppercase text-sm tracking-widest mb-8">
          Broking Services
        </h4>

        <div className="grid grid-cols-2 gap-x-24 gap-y-5">
          {/* Column 1 */}
          <div className="flex flex-col space-y-3 text-[1rem] font-medium">
            <Link
              to="/services/dry-cargo"
              onMouseEnter={() => setHovered("dry")}
              className="hover:text-secondary transition-colors duration-200"
            >
              Dry Cargo →
            </Link>
            <p className="text-sm text-gray-500 mb-2">
              Bulk cargo chartering & contracts of affreightment
            </p>

            <Link
              to="/services/tankers"
              onMouseEnter={() => setHovered("tanker")}
              className="hover:text-secondary transition-colors duration-200"
            >
              Tankers →
            </Link>
            <p className="text-sm text-gray-500 mb-2">
              Crude & product tanker chartering
            </p>

            <Link
              to="/services/chemicals"
              onMouseEnter={() => setHovered("lng")}
              className="hover:text-secondary transition-colors duration-200"
            >
              Chemicals →
            </Link>
            <p className="text-sm text-gray-500">
              Freight futures & risk management
            </p>
          </div>

          {/* Column 2 */}
          <div className="flex flex-col space-y-3 text-[1rem] font-medium">
            <Link
              to="/services/lpg"
              onMouseEnter={() => setHovered("lpg")}
              className="hover:text-secondary transition-colors duration-200"
            >
              LPG →
            </Link>
            <p className="text-sm text-gray-500 mb-2">
              Liquefied petroleum gas shipping solutions
            </p>

            <Link
              to="/services/lng"
              onMouseEnter={() => setHovered("tanker")}
              className="hover:text-secondary transition-colors duration-200"
            >
              LNG →
            </Link>
            <p className="text-sm text-gray-500 mb-2">
              Offshore rigs & support vessel broking
            </p>

            <Link
              to="/services/snp"
              onMouseEnter={() => setHovered("lng")}
              className="hover:text-secondary transition-colors duration-200"
            >
              Sales & Purchase →
            </Link>
            <p className="text-sm text-gray-500">
              Specialized towage & salvage projects
            </p>
          </div>
        </div>

        {/* optional subtle divider line */}
        <div className="absolute right-0 top-0 h-full w-[1px] bg-gray-100"></div>
      </div>

      {/* --- RIGHT SECTION (Image) --- */}
      <div className="h-full flex items-center justify-center overflow-hidden">
        <img
          src={images[hovered]}
          alt={hovered}
          className="h-full w-full object-cover transition-all duration-500 ease-in-out"
        />
      </div>
    </div>
  );
};

export default DropdownMenu;
