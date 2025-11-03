import React from "react";

export default function Reports() {
  return (
    <section id="reports" className="px-3 py-10 md:py-14">
      <h2 className="text-2xl md:text-3xl font-extrabold">Market Insights</h2>
      <div className="grid md:grid-cols-3 gap-4 mt-4">
        <div className="bg-white rounded-xl shadow-card p-5 border shadow-lg">
          <h3 className="font-bold text-lg">Freight Trends</h3>
          <p className="text-muted mt-1">Regular updates on freight indices and supply/demand dynamics.</p>
        </div>
        <div className="bg-white rounded-xl shadow-card p-5 border shadow-lg">
          <h3 className="font-bold text-lg">Tonnage Availability</h3>
          <p className="text-muted mt-1">Short-term outlook on available tonnage by sector and region.</p>
        </div>
        <div className="bg-white rounded-xl shadow-card p-5 border shadow-lg">
          <h3 className="font-bold text-lg">Trade Routes</h3>
          <p className="text-muted mt-1">Analysis of high-traffic trade lanes and port congestion risks.</p>
        </div>
      </div>
    </section>
  );
}
