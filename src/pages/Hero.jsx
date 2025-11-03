import React, { useEffect } from "react";
import heroImage from "../assests/chemical tanker image 1.webp"; // ✅ your image
import { Link } from "react-router-dom";
export default function Hero() {
  // Optional scroll animation using Intersection Observer
  useEffect(() => {
    const elements = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("fade-in");
          }
        });
      },
      { threshold: 0.2 }
    );

    elements.forEach((el) => observer.observe(el));
  }, []);

  return (
    <section id="home" className="w-full bg-gray-50">
      {/* --- HERO IMAGE --- */}
      <div className="w-full h-[100vh] md:h-[85vh] overflow-visible relative">
        <img
          src={heroImage}
          alt="Dextera Shipbrokers Vessel"
          className="w-full h-full object-cover"
        />
        {/* Optional Overlay Text */}
        <div className="absolute inset-0 bg-black/30 flex flex-col items-center justify-center text-center px-4">
          <h1 className="text-white text-3xl md:text-5xl font-heading font-bold drop-shadow-lg">
            Connecting Global Trade by Sea
          </h1>
          <p className="text-sky-100 mt-3 text-lg md:text-xl font-medium">
            • Dry Bulk • Tanker • LNG • LPG • S&P • Chemicals
          </p>
        </div>
      </div>

      {/* --- TEXT SECTION BELOW IMAGE --- */}
      <div className="max-w-6xl mx-auto px-6 md:px-12 py-16 reveal opacity-0 translate-y-6 transition-all duration-700">
        <h2 className="text-3xl md:text-4xl font-extrabold text-primary leading-snug mb-4">
          Professional Chartering & Shipbroking Services
        </h2>
        <p className="text-lg text-gray-700 leading-relaxed mb-6">
          Dextera Shipbrokers offers practical market knowledge, reliable fixture execution,
          and post-fixture support — tailored to owners, charterers, and traders across
          international markets. Our expertise spans Dry Cargo, Tankers, Gas, and Sale &
          Purchase, supported by a strong network of global partners.
        </p>

        <p className="text-lg text-gray-700 leading-relaxed">
          With data-driven insights and a focus on client relationships, we combine
          efficiency, transparency, and innovation to deliver world-class broking services.
          Dextera Shipbrokers remains committed to connecting global trade by sea.
        </p>

        <Link
          to="/contact"
          className="inline-block mt-8 bg-secondary hover:bg-primary text-white font-semibold px-6 py-3 rounded-lg transition"
        >
          Get in Touch →
        </Link>
      </div>
    </section>
  );
}


// import React, { useState } from "react";
// import emailjs from "emailjs-com";

// export default function Hero() {
//   const [showModal, setShowModal] = useState(false);

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     emailjs
//       .sendForm(
//         "service_7y7cesh",     
//         "template_e7j1e4j",    
//         e.target,
//         "6_VsaTspdWpSPAD9V"    
//       )
//       .then(() => {
//         setShowModal(true); 
//       })
//       .catch((err) => {
//         alert("Error: " + (err?.text || "Failed to send message."));
//       });

//     e.target.reset();
//   };

//   return (
//     <section className="px-3 py-10 md:py-14" id="#home">
//       <div className="grid md:grid-cols-2 gap-8 items-center">
//         {/* --- LEFT TEXT SECTION --- */}
//         <div>
//           <h1 className="text-3xl md:text-4xl font-extrabold leading-snug">
//             Professional chartering & shipbroking services
//             <br />
//             <span className="text-sky-300 font-extrabold">
//               Dry Bulk • Tanker • S&amp;P • Agency
//             </span>
//           </h1>

//           <p className="text-muted mt-3">
//             Dextera Shipbrokers offer practical market knowledge, reliable fixture execution,
//             and post-fixture support — tailored to owners, charterers and traders.
//           </p>

//           <a
//             href="#contact"
//             className="inline-block mt-5 bg-slate-100 text-navy font-bold px-5 py-3 rounded-lg hover:scale-105 transition-transform"
//           >
//             Request a Quote
//           </a>
//         </div>

//         {/* --- RIGHT QUICK ENQUIRY FORM --- */}
//         <div>
//           <div className="bg-card rounded-xl shadow-soft p-5 border shadow-lg">
//             <h3 className="text-xl font-bold mb-3">Quick Enquiry</h3>

//             <form onSubmit={handleSubmit} className="space-y-3">
//               <div>
//                 <label className="block font-semibold mb-1">Company</label>
//                 <input
//                   name="company"
//                   required
//                   className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-sky-200"
//                 />
//               </div>

//               <div>
//                 <label className="block font-semibold mb-1">Cargo / Vessel</label>
//                 <input
//                   name="cargo"
//                   required
//                   className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-sky-200"
//                 />
//               </div>

//               <div>
//                 <label className="block font-semibold mb-1">Email</label>
//                 <input
//                   type="email"
//                   name="email"
//                   required
//                   className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-sky-200"
//                 />
//               </div>

//               <div className="flex gap-3 pt-2">
//                 <button
//                   type="submit"
//                   className="bg-slate-100 text-navy font-bold px-4 py-2 rounded-lg hover:scale-105 transition-transform"
//                 >
//                   Send
//                 </button>
//                 <button
//                   type="reset"
//                   className="bg-slate-100 text-navy font-semibold px-4 py-2 rounded-lg hover:scale-105 transition-transform"
//                 >
//                   Reset
//                 </button>
//               </div>
//             </form>

//             <p className="text-xs text-slate-500 mt-3">
//               Messages are securely sent via Gmail API through EmailJS and delivered to your
//               Dextera Shipbrokers mailbox.
//             </p>
//           </div>
//         </div>
//       </div>

//       {showModal && (
//         <div className="fixed inset-0 bg-black/40 px-5 flex items-center justify-center z-50">
//           <div className="bg-white rounded-2xl shadow-2xl p-6 max-w-sm text-center animate-fade-in">
//             <h2 className="text-2xl font-bold text-navy">Message Sent!</h2>
//             <p className="text-slate-600 mt-2">
//               Thank you for your enquiry. Our team will reach out to you shortly.
//             </p>
//             <button
//               onClick={() => setShowModal(false)}
//               className="mt-4 bg-slate-100 text-navy font-semibold px-5 py-2 rounded-lg hover:bg-sky-900 transition"
//             >
//               Close
//             </button>
//           </div>
//         </div>
//       )}
//     </section>
//   );
// }
