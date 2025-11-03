import React, { useState } from "react";
import emailjs from "emailjs-com";

export default function Contact() {
  const [showModal, setShowModal] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_7y7cesh",   // your EmailJS service ID
        "template_akugd5o",  // your EmailJS template ID
        e.target,
        "6_VsaTspdWpSPAD9V"  // your EmailJS public key
      )
      .then(() => {
        setShowModal(true);
      })
      .catch((err) => {
        alert("Error: " + (err?.text || "Message failed to send."));
      });

    e.target.reset();
  };

  return (
    <section id="contact" className="bg-gray-50 py-14 px-6 md:px-12 relative">
      {/* Header */}
      <div className="text-center mb-12">
        <h2 className="text-4xl font-heading font-extrabold text-primary mb-3">
          Contact Us
        </h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          We’re here to help. Whether you’d like to discuss chartering, sale & purchase,
          or market insights — reach out and our team will respond promptly.
        </p>
      </div>

      {/* Form + Map layout */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-[1fr_450px] gap-8">
        {/* Contact Form */}
        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-2xl shadow-md p-8 space-y-5 border border-gray-100"
        >
          <h3 className="text-2xl font-bold text-primary mb-4">Send us a Message</h3>

          <div>
            <label className="block font-semibold mb-1">Name</label>
            <input
              name="name"
              required
              className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-sky-200 outline-none"
            />
          </div>
          <div>
            <label className="block font-semibold mb-1">Company</label>
            <input
              name="company"
              className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-sky-200 outline-none"
            />
          </div>
          <div>
            <label className="block font-semibold mb-1">Email</label>
            <input
              type="email"
              name="email"
              required
              className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-sky-200 outline-none"
            />
          </div>
          <div>
            <label className="block font-semibold mb-1">Phone</label>
            <input
              name="phone"
              className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-sky-200 outline-none"
            />
          </div>
          <div>
            <label className="block font-semibold mb-1">Message</label>
            <textarea
              name="message"
              rows="6"
              required
              className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-sky-200 outline-none"
            ></textarea>
          </div>

          <div className="pt-2">
            <button
              type="submit"
              className="bg-secondary text-white font-semibold px-6 py-3 rounded-lg hover:bg-primary transition"
            >
              Send Message →
            </button>
          </div>

          <p className="text-xs text-gray-500">
            Messages are securely sent via EmailJS and delivered directly to Dextera Shipbrokers.
          </p>
        </form>

        {/* Map + Office Info */}
        <div className="rounded-2xl overflow-hidden shadow-md border border-gray-100">
          {/* Google Maps Embed */}
          <iframe
            title="Dextera Office Map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d19801.01823229833!2d-0.0956347!3d51.5072179!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x48760352b8a0e0f9%3A0xd8c8e88e8c7cbd51!2sCity%20of%20London!5e0!3m2!1sen!2suk!4v1700000000000!5m2!1sen!2suk"
            width="100%"
            height="300"
            allowFullScreen=""
            loading="lazy"
            className="w-full h-[300px] md:h-[450px] border-0"
          ></iframe>

          {/* Contact Details */}
          <div className="p-6 bg-white">
            <h3 className="text-xl font-bold text-primary mb-3">Office</h3>
            <p className="text-gray-600 mb-4">
              Dextera Shipbrokers Ltd.<br />
              London, United Kingdom<br />
              <span className="font-medium">Email:</span> info@dexterashipbrokers.com<br />
              <span className="font-medium">Phone:</span> +44 (0)20 1234 5678
            </p>

            <h3 className="text-xl font-bold text-primary mb-2">Follow Us</h3>
            <div className="flex gap-4 text-secondary font-medium">
              <a href="#" className="hover:underline">LinkedIn</a>
              <a href="#" className="hover:underline">Twitter</a>
            </div>
          </div>
        </div>
      </div>

      {/* Success Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 px-5">
          <div className="bg-white rounded-2xl shadow-2xl p-6 max-w-sm text-center animate-fade-in">
            <h2 className="text-2xl font-bold text-primary">✅ Message Sent!</h2>
            <p className="text-gray-600 mt-2">
              Thank you for reaching out! Our team will get back to you shortly.
            </p>
            <button
              onClick={() => setShowModal(false)}
              className="mt-4 bg-secondary text-white font-semibold px-6 py-2 rounded-lg hover:bg-primary transition"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
