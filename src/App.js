import { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import About from "./pages/About";
import DryCargo from "./pages/services/DryCargo";
import Tankers from "./pages/services/Tankers";
import Hero from "./pages/Hero";
import Services from "./pages/Services";
import Contact from "./pages/Contacts";
import Derivatives from "./pages/services/Dervatives";
import Lng from "./pages/services/Lng";
import Lpg from "./pages/services/Lpg";
import SnP from "./pages/services/SnP";
import ScrollToTop from "./components/ScrollToTop";
import Loader from "./components/Loader"; // ✅ import the Loader

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1500); // show for 2.5s
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <Loader />; // ✅ show loading screen first
  }

  return (
    <Router>
      <ScrollToTop />
      <Routes>
        <Route element={<Layout />}>
          <Route
            path="/"
            element={
              <>
                <Hero />
                <Services />
              </>
            }
          />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/services/dry-cargo" element={<DryCargo />} />
          <Route path="/services/tankers" element={<Tankers />} />
          <Route path="/services/derivatives" element={<Derivatives />} />
          <Route path="/services/lng" element={<Lng />} />
          <Route path="/services/lpg" element={<Lpg />} />
          <Route path="/services/snp" element={<SnP />} />
        </Route>
      </Routes>
    </Router>
  );
}
