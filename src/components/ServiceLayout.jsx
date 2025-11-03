import React from "react";

export default function ServiceLayout({
  subtitle,
  title,
  image,
  children,
}) {
  return (
    <section className="min-h-screen flex flex-col bg-gray-50">
      {/* HERO SECTION */}
      <div className="w-full p-7">
        <img
          src={image}
          alt={title}
          className="w-full h-[60vh] object-cover"
        />
        
      </div>
      <div className="flex flex-col justify-center px-10 mt-5 md:px-20">
          <p className="text-sm uppercase tracking-widest text-secondary mb-2">
            {subtitle}
          </p>
          <h1 className="text-5xl font-heading text-black">{title}</h1>
        </div>

      {/* MAIN CONTENT */}
      <div className="max-w-6xl mx-auto py-16 px-8 text-gray-700">
        {children}
      </div>
    </section>
  );
}
