import { useEffect, useState } from "react";
import logo from "../assests/logo.png";

export default function Loader() {
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    // Start fade out after 2 seconds
    const timer = setTimeout(() => setFadeOut(true), 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      className={`fixed inset-0 flex items-center justify-center overflow-hidden z-[9999] ${
        fadeOut ? "animate-slideUpFadeOut" : "bg-primary"
      }`}
    >
      <div className="flex flex-col items-center">
        {/* Logo */}
        <img
          src={logo}
          alt="Dextera Shipbrokers Logo"
          className="w-24 md:w-32 animate-bounce-slow"
        />
        {/* Optional tagline */}
        <p className="text-white mt-4 font-semibold tracking-wider text-sm uppercase">
          Connecting Global Trade by Sea
        </p>
      </div>
    </div>
  );
}
