import { Link, useLocation } from "react-router-dom";
import logo from "../assests/logo.png";
import { useState, useEffect } from "react";

export default function Footer() {
  const [path, setPath] = useState("");
  const location = useLocation();

  useEffect(() => {
    setPath(location.pathname.replace("/", ""));
  }, [location]);

  console.log(path);

  return (
    <footer className="bg-white border-t border-gray-200 pt-16 pb-8 text-primary">
      
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-10 mb-16">
        
        {path !== "contact" && (
          <div>
            <h3 className="text-2xl font-heading mb-4">
              Want to know more about our services?
            </h3>
            <div className="flex gap-4">
              <Link
                to="/contact"
                className="bg-secondary hover:bg-primary text-white px-6 py-3 rounded-lg font-semibold transition"
              >
                Contact Us
              </Link>
            </div>
          </div>
        )}

        <div>
          <h3 className="text-2xl font-heading mb-4">Stay Connected</h3>
          <p className="text-gray-600 mb-4">
            Follow Dextera Shipbrokers for the latest market updates and
            insights.
          </p>
          <div className="flex gap-4">
            <a href="#/linkedin" className="hover:text-secondary">
              LinkedIn
            </a>
            <a href="#/email" className="hover:text-secondary">
              Email
            </a>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-10 border-t border-gray-100 pt-10">
        {/* Logo & tagline */}
        <div>
          <img src={logo} alt="Dextera logo" className="w-24 mb-4" />
          <p className="text-gray-600 text-sm mb-2">Experience Matters.</p>
          <p className="text-gray-500 text-xs">
            © {new Date().getFullYear()} Dextera Shipbrokers. All rights
            reserved.
          </p>
        </div>

        {/* Services */}
        <div>
          <h4 className="font-semibold text-gray-800 mb-3">Services</h4>
          <ul className="space-y-2 text-sm text-gray-600">
            <li>
              <Link to="/services/dry-cargo" className="hover:text-secondary">
                Dry Cargo
              </Link>
            </li>
            <li>
              <Link to="/services/tankers" className="hover:text-secondary">
                Tankers
              </Link>
            </li>
            <li>
              <Link to="/services/derivatives" className="hover:text-secondary">
                Chemicals
              </Link>
            </li>
            <li>
              <Link to="/services/lng" className="hover:text-secondary">
                LNG
              </Link>
            </li>
            <li>
              <Link to="/services/snp" className="hover:text-secondary">
                Sale & Purchase
              </Link>
            </li>
            <li>
              <Link to="/services/lpg" className="hover:text-secondary">
                LPG
              </Link>
            </li>
          </ul>
        </div>

        {/* Company */}
        <div>
          <h4 className="font-semibold text-gray-800 mb-3">Company</h4>
          <ul className="space-y-2 text-sm text-gray-600">
            <li>
              <Link to="/" className="hover:text-secondary">
                Who We Are
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-secondary">
                Contact
              </Link>
            </li>
            <li>
              <a href="/contact" className="hover:text-secondary">
                Offices
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
