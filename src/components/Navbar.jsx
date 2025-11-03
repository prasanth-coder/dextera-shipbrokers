import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import logo from "../assests/logo.png";
import DropdownMenu from "./DropdownMenu";

export default function Navbar() {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Navbar scroll height change
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleMobileToggle = () => setMobileOpen((prev) => !prev);
  const handleCloseMobile = () => setMobileOpen(false);

  // Hover behavior fix: larger hover area + delay to prevent flicker
  let hoverTimer;
  const handleMouseEnter = () => {
    clearTimeout(hoverTimer);
    setDropdownOpen(true);
  };
  const handleMouseLeave = () => {
    hoverTimer = setTimeout(() => setDropdownOpen(false), 200);
  };

  return (
    <header
  className={`fixed top-0 left-0 w-full z-[9999] transition-all duration-300 ${
    isScrolled ? "py-4 shadow-md bg-white" : "py-7 bg-white"
  }`}
>
      {/* Navbar container */}
      <nav className="max-w-7xl mx-auto flex items-center justify-between px-6 font-sans text-primary transition-all duration-300">
        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-3"
          onClick={handleCloseMobile}
        >
          <div className="w-12 h-10 flex items-center justify-center">
            <img src={logo} alt="Dextera Logo" className="w-56 h-auto border" />
          </div>
          <div className="leading-tight">
            <div className="font-extrabold text-lg text-primary">
              Dextera Shipbrokers
            </div>
            <div className="text-xs text-gray-500">
              Connecting global trade by sea
            </div>
          </div>
        </Link>

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-8 items-center font-medium text-primary">
          <li>
            <Link to="/" className="hover:text-secondary transition-colors">
              Who We Are
            </Link>
          </li>

          {/* SERVICES DROPDOWN */}
          <li
            className="group"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            <span className="cursor-pointer hover:text-secondary inline-flex items-center relative px-3 py-2">
              Services ▾
            </span>

            {/* Invisible hover zone buffer */}
            <div className="absolute top-15 right-30 w-[100px] h-[30px] bg-transparent z-50"></div>
            {/* Dropdown */}
            <DropdownMenu isOpen={dropdownOpen} />
          </li>

          <li>
            <Link
              to="/contact"
              className="hover:text-secondary transition-colors"
            >
              Contact
            </Link>
          </li>
        </ul>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden flex items-center justify-center text-primary"
          onClick={handleMobileToggle}
        >
          {mobileOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </nav>

      {/* ================= MOBILE MENU ================= */}
      {/* ================= MOBILE MENU ================= */}
<div
  className={`md:hidden fixed top-0 left-0 w-full bg-white text-primary flex flex-col items-start p-8 transform transition-transform duration-300 ease-in-out border-b border-gray-200 shadow-lg z-[9998] ${
    mobileOpen
      ? "translate-y-0 opacity-100"
      : "-translate-y-full opacity-0"
  }`}
  style={{ minHeight: "50vh" }}
>
  {/* ✅ Logo inside mobile menu */}
  <div className="flex items-center gap-3 mb-6 w-full justify-between">
    <div className="flex items-center gap-3">
      <img src={logo} alt="Dextera Logo" className="w-10 h-auto" />
      <div className="leading-tight">
        <div className="font-extrabold text-lg text-primary">
          Dextera Shipbrokers
        </div>
        <div className="text-xs text-gray-500">
          Connecting global trade by sea
        </div>
      </div>
    </div>

    {/* Close button */}
    <button
      onClick={handleCloseMobile}
      className="text-primary focus:outline-none"
    >
      <X size={26} />
    </button>
  </div>

  {/* Mobile nav links */}
  <ul className="space-y-6 text-lg font-medium w-full">
    <li>
      <Link
        to="/"
        className="block hover:text-secondary"
        onClick={handleCloseMobile}
      >
        Home
      </Link>
    </li>

    {/* Mobile Services Dropdown */}
    <li className="border-t border-gray-200 pt-4 w-full">
      <button
        onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
        className="w-full flex justify-between items-center hover:text-secondary focus:outline-none"
      >
        <span>Services</span>
        <svg
          className={`w-5 h-5 transition-transform duration-300 ${
            mobileServicesOpen ? "rotate-180" : "rotate-0"
          }`}
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </button>

      <div
        className={`overflow-hidden transition-all duration-300 ease-in-out ${
          mobileServicesOpen ? "max-h-80 mt-3" : "max-h-0"
        }`}
      >
        <ul className="ml-4 space-y-3 text-base text-gray-700">
          <li>
            <Link
              to="/services/dry-cargo"
              onClick={handleCloseMobile}
              className="hover:text-secondary block"
            >
              Dry Cargo
            </Link>
          </li>
          <li>
            <Link
              to="/services/tankers"
              onClick={handleCloseMobile}
              className="hover:text-secondary block"
            >
              Tankers
            </Link>
          </li>
          <li>
            <Link
              to="/services/lpg"
              onClick={handleCloseMobile}
              className="hover:text-secondary block"
            >
              LPG
            </Link>
          </li>
          <li>
            <Link
              to="/services/lpg"
              onClick={handleCloseMobile}
              className="hover:text-secondary block"
            >
              LNG
            </Link>
          </li>
          <li>
            <Link
              to="/services/chemicals"
              onClick={handleCloseMobile}
              className="hover:text-secondary block"
            >
              Chemicals
            </Link>
          </li>
          <li>
            <Link
              to="/services/snp"
              onClick={handleCloseMobile}
              className="hover:text-secondary block"
            >
              Sales & Purchase
            </Link>
          </li>
        </ul>
      </div>
    </li>

    <li>
      <Link
        to="/about"
        className="block hover:text-secondary"
        onClick={handleCloseMobile}
      >
        About
      </Link>
    </li>

    <li>
      <Link
        to="/contact"
        className="block hover:text-secondary"
        onClick={handleCloseMobile}
      >
        Contact
      </Link>
    </li>
  </ul>
</div>

      {/* ================= BACKGROUND OVERLAY (MOBILE ONLY) ================= */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[9997]"
          onClick={handleCloseMobile}
        ></div>
      )}

      
    </header>
  );
}



// import React, { useState } from "react";
// import { Link } from "react-router-dom";
// import { Menu, X } from "lucide-react";
// import logo from "../assests/logo.png";
// import DropdownMenu from "./DropdownMenu";

// export default function Navbar() {
//   const [dropdownOpen, setDropdownOpen] = useState(false); // desktop dropdown
//   const [mobileOpen, setMobileOpen] = useState(false); // mobile menu
//   const [mobileServicesOpen, setMobileServicesOpen] = useState(false); // mobile dropdown

//   const handleMobileToggle = () => setMobileOpen(!mobileOpen);
//   const handleCloseMobile = () => setMobileOpen(false);

//   return (
//     <header className="bg-gradient text-white relative z-50">
//       {/* Navbar */}
//       <nav className="relative w-full mx-auto flex items-center justify-between px-6 py-4 font-sans z-50">
//         {/* Logo */}
//         <Link
//           to="/"
//           className="font-heading text-2xl text-secondary flex items-center gap-3"
//           onClick={handleCloseMobile}
//         >
//           <div className="w-12 h-10 rounded-lg bg-white/10 text-white flex items-center justify-center font-bold">
//             <img src={logo} alt="logo" />
//           </div>
//           <div className="leading-tight">
//             <div className="text-white font-extrabold text-lg">
//               Dextera Shipbrokers
//             </div>
//             <div className="text-xs text-sky-200">
//               Connecting global trade by sea
//             </div>
//           </div>
//         </Link>

//         {/* Desktop Menu */}
//         <ul className="hidden md:flex space-x-8 mr-10 items-center">
//           <li>
//             <Link to="/" className="hover:text-secondary">
//               Who We Are
//             </Link>
//           </li>

//           {/* SERVICES DROPDOWN */}
//           <li
//             className="group"
//             onMouseEnter={() => setDropdownOpen(true)}
//             onMouseLeave={() => setDropdownOpen(false)}
//           >
//             <span className="cursor-pointer hover:text-secondary inline-flex items-center">
//               Services ▾
//             </span>

//             {/* Hover bridge */}
//             <div className="absolute top-full left-0 w-full h-5 bg-transparent group-hover:block"></div>

//             {/* Dropdown */}
//             <DropdownMenu isOpen={dropdownOpen} />
//           </li>

//           <li>
//             <Link to="/contact" className="hover:text-secondary">
//               Contact
//             </Link>
//           </li>
//         </ul>

//         {/* Mobile Hamburger */}
//         <button
//           className="md:hidden flex items-center justify-center text-white"
//           onClick={handleMobileToggle}
//         >
//           {mobileOpen ? <X size={28} /> : <Menu size={28} />}
//         </button>
//       </nav>

//       {/* ================= MOBILE MENU ================= */}
//       <div
//   className={`md:hidden fixed top-0 left-0 w-full bg-white text-primary flex flex-col items-start p-8 transform transition-transform duration-300 ease-in-out border-b border-gray-200 shadow-lg z-50 ${
//     mobileOpen ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0"
//   }`}
//   style={{ minHeight: "50vh" }} // 👈 Adjust height here (70% of screen)
// >
//         {/* Top bar inside drawer */}
//         <div className="flex justify-between items-center w-full mb-6">
//           <Link
//             to="/"
//             className="flex items-center gap-3"
//             onClick={handleCloseMobile}
//           >
//             <img src={logo} alt="logo" className="w-10 h-8" />
//             <span className="font-bold text-xl text-secondary">
//               Dextera Shipbrokers
//             </span>
//           </Link>
//           <button
//             onClick={handleMobileToggle}
//             className="text-primary focus:outline-none"
//           >
//             <X size={28} />
//           </button>
//         </div>

//         {/* Mobile nav links */}
//         <ul className="space-y-6 text-lg font-medium w-full">
//           <li>
//             <Link
//               to="/"
//               className="block hover:text-secondary"
//               onClick={handleCloseMobile}
//             >
//               Home
//             </Link>
//           </li>

//           {/* Mobile Services dropdown */}
//           <li className="border-t border-gray-200 pt-4 w-full">
//             <button
//               onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
//               className="w-full flex justify-between items-center hover:text-secondary focus:outline-none"
//             >
//               <span>Services</span>
//               <svg
//                 className={`w-5 h-5 transition-transform duration-300 ${
//                   mobileServicesOpen ? "rotate-180" : "rotate-0"
//                 }`}
//                 fill="none"
//                 stroke="currentColor"
//                 strokeWidth="2"
//                 viewBox="0 0 24 24"
//               >
//                 <path
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                   d="M19 9l-7 7-7-7"
//                 />
//               </svg>
//             </button>

//             {/* Animated dropdown */}
//             <div
//               className={`overflow-hidden transition-all duration-300 ease-in-out ${
//                 mobileServicesOpen ? "max-h-80 mt-3" : "max-h-0"
//               }`}
//             >
//               <ul className="ml-4 space-y-3 text-base text-gray-700">
//                 <li>
//                   <Link
//                     to="/services/dry-cargo"
//                     onClick={handleCloseMobile}
//                     className="hover:text-secondary block"
//                   >
//                     Dry Cargo
//                   </Link>
//                 </li>
//                 <li>
//                   <Link
//                     to="/services/tankers"
//                     onClick={handleCloseMobile}
//                     className="hover:text-secondary block"
//                   >
//                     Tankers
//                   </Link>
//                 </li>
//                 <li>
//                   <Link
//                     to="/services/lpg"
//                     onClick={handleCloseMobile}
//                     className="hover:text-secondary block"
//                   >
//                     LPG
//                   </Link>
//                 </li>
//                 <li>
//                   <Link
//                     to="/services/offshore"
//                     onClick={handleCloseMobile}
//                     className="hover:text-secondary block"
//                   >
//                     Offshore
//                   </Link>
//                 </li>
//                 <li>
//                   <Link
//                     to="/services/towage"
//                     onClick={handleCloseMobile}
//                     className="hover:text-secondary block"
//                   >
//                     Towage
//                   </Link>
//                 </li>
//               </ul>
//             </div>
//           </li>

//           <li>
//             <Link
//               to="/about"
//               className="block hover:text-secondary"
//               onClick={handleCloseMobile}
//             >
//               About
//             </Link>
//           </li>

//           <li>
//             <Link
//               to="/contact"
//               className="block hover:text-secondary"
//               onClick={handleCloseMobile}
//             >
//               Contact
//             </Link>
//           </li>
//         </ul>
//       </div>

//       {/* ================= BACKGROUND OVERLAYS ================= */}

//       {/* Blur overlay when mobile menu open */}
//       {mobileOpen && (
//         <div
//           className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
//           onClick={handleCloseMobile}
//         ></div>
//       )}

//       {/* Blur overlay when desktop dropdown open */}
//       {dropdownOpen && !mobileOpen && (
//         <div
//           className="fixed inset-0 bg-black/30 backdrop-blur-sm transition-all duration-300 ease-in-out z-40"
//         ></div>
//       )}
//     </header>
//   );
// }




// import React, { useState } from "react";
// import { Link } from "react-router-dom";
// import logo from "../assests/logo.png";
// import DropdownMenu from "./DropdownMenu";

// export default function Navbar() {
//   const [dropdownOpen, setDropdownOpen] = useState(false);

//   return (
//     <header className="bg-gradient text-white relative z-50">
//       <nav
//         className={`relative w-full mx-auto flex items-center justify-between px-6 py-4 font-sans z-50`}
//         onMouseLeave={() => setDropdownOpen(false)} // closes blur when leaving navbar
//       >
//         {/* Logo */}
//         <Link
//           to="/"
//           className="font-heading text-2xl text-secondary flex items-center gap-3"
//         >
//           <div className="w-12 h-10 rounded-lg bg-white/10 text-white flex items-center justify-center font-bold">
//             <img src={logo} alt="logo" />
//           </div>
//           <div className="leading-tight">
//             <div className="text-white font-extrabold text-lg">
//               Dextera Shipbrokers
//             </div>
//             <div className="text-xs text-sky-200">
//               Connecting global trade by sea
//             </div>
//           </div>
//         </Link>

//         {/* Main Menu */}
//         <ul className="flex space-x-8 mr-10 items-center">
//           <li>
//             <Link to="/" className="hover:text-secondary">
//               Home
//             </Link>
//           </li>

//           {/* SERVICES DROPDOWN */}
//           <li
//             className="group"
//             onMouseEnter={() => setDropdownOpen(true)}
//             onMouseLeave={() => setDropdownOpen(false)}
//           >
//             {/* Trigger */}
//             <span className="cursor-pointer hover:text-secondary inline-flex items-center">
//               Services ▾
//             </span>

//             {/* Hover bridge */}
//             <div className="absolute top-full left-0 w-full h-5 bg-transparent group-hover:block"></div>

//             {/* Dropdown */}
//             <DropdownMenu isOpen={dropdownOpen} />
//           </li>

//           <li>
//             <Link to="/about" className="hover:text-secondary">
//               About
//             </Link>
//           </li>

//           <li>
//             <Link to="/contact" className="hover:text-secondary">
//               Contact
//             </Link>
//           </li>
//         </ul>
//       </nav>

//       {/* BLUR BACKGROUND OVERLAY */}
//       {dropdownOpen && (
//         <div
//           className="
//             fixed inset-0 
//             bg-black/30 
//             backdrop-blur-sm 
//             transition-all 
//             duration-300 
//             ease-in-out 
//             z-40
//           "
//         ></div>
//       )}
//     </header>
//   );
// }



// import React from "react";
// import { Link } from "react-router-dom";
// import logo from "../assests/logo.png";
// import DropdownMenu from "./DropdownMenu";

// export default function Navbar() {
//   return (
//     <header className="bg-gradient text-white relative z-50">
//       <nav className="relative w-full mx-auto flex items-center justify-between px-6 py-4 font-sans z-50">
//         {/* Logo */}
//         <Link
//           to="/"
//           className="font-heading text-2xl text-secondary flex items-center gap-3"
//         >
//           <div className="w-12 h-10 rounded-lg bg-white/10 text-white flex items-center justify-center font-bold">
//             <img src={logo} alt="logo" />
//           </div>
//           <div className="leading-tight">
//             <div className="text-white font-extrabold text-lg">
//               Dextera Shipbrokers
//             </div>
//             <div className="text-xs text-sky-200">
//               Connecting global trade by sea
//             </div>
//           </div>
//         </Link>

//         {/* Main Menu */}
//         <ul className="flex space-x-8 mr-10 items-center">
//           <li>
//             <Link to="/" className="hover:text-secondary">
//               Home
//             </Link>
//           </li>

//           {/* SERVICES DROPDOWN */}
//           <li className="group">
//             {/* Trigger */}
//             <span className="cursor-pointer hover:text-secondary inline-flex items-center">
//               Services ▾
//             </span>

//             {/* Hover bridge */}
//             <div className="absolute top-full left-0 w-full h-5 bg-transparent group-hover:block"></div>

//             {/* Dropdown */}
//             <DropdownMenu />
//           </li>

//           <li>
//             <Link to="/about" className="hover:text-secondary">
//               About
//             </Link>
//           </li>

//           <li>
//             <Link to="/contact" className="hover:text-secondary">
//               Contact
//             </Link>
//           </li>
//         </ul>
//       </nav>
//     </header>
//   );
// }


// import { Link } from "react-router-dom";
// import logo from "../assests/logo.png"
// import DropdownMenu from "./DropdownMenu";


// export default function Navbar() {
    

    

//     return (
//         <header className="bg-gradient text-white relative z-50">
//             {/* Make navbar relative */}
//             <nav className="relative w-full mx-auto flex items-center justify-between px-6 py-4 font-sans z-50">
//                 {/* Logo */}
//                 <Link to="/" className="font-heading text-2xl text-secondary flex items-center gap-3">

//                     <div className="w-12 h-10 rounded-lg bg-white/10 text-white flex items-center justify-center font-bold">
//                         <img src={logo} alt="logo" />
//                     </div>
//                     <div className="leading-tight">
//                         <div className="text-white font-extrabold text-lg">Dextera Shipbrokers</div>
//                         <div className="text-xs text-sky-200">Connecting global trade by sea</div>
//                     </div>

//                 </Link>

//                 {/* Main Menu */}
//                 <ul className="flex space-x-8 mr-10">
//                     {/* Home */}
//                     <li>
//                         <Link to="/" id="" className="hover:text-secondary">
//                             Home
//                         </Link>
//                     </li>

//                     {/* SERVICES DROPDOWN */}
//                     <li className="group">
//                         <span className="cursor-pointer hover:text-secondary inline-flex items-center">
//                             Services ▾
//                         </span>


//                         <div className="absolute top-full left-0 w-full h-5 bg-transparent group-hover:block"></div>


                        

//                         {/* Dropdown container */}
//                         <DropdownMenu/>
                        
//                         {/* </div> */}
//                     </li>

//                     {/* About */}
//                     <li>
//                         <Link to="/about" className="hover:text-secondary">
//                             About
//                         </Link>
//                     </li>

//                     {/* Contact */}
//                     <li>
//                         <Link to="/contact" className="hover:text-secondary">
//                             Contact
//                         </Link>
//                     </li>
//                 </ul>
//             </nav>
//         </header>
//     );
// }
