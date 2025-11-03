import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function Layout() {
  return (
    // ✅ keep navbar always on top, and allow overflow
    <div className="relative z-0 overflow-visible">
      <Navbar />
      <main className="relative z-0 pt-[120px] md:pt-[100px]"> 
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
