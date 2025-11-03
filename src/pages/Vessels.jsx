import React from "react";

export default function Vessels() {
  return (
    <section id="vessels" className="px-3 py-10 md:py-14">
      <h2 className="text-2xl md:text-3xl font-extrabold">Vessel Requirements &amp; Positions</h2>

      <div className="flex flex-col md:flex-row gap-4 mt-4">
        <div className="bg-card rounded-xl shadow-soft p-5 flex-1 border shadow-lg">
          <h3 className="font-bold text-lg">Submit Vessel Details</h3>
          <p className="text-muted mt-1">
            Owners: share vessel specs, hold photos and position for immediate consideration.
          </p>
          <ul className="list-disc list-inside text-muted mt-3 space-y-1">
            <li>DWT / LOA / Beam / Draft</li>
            <li>GRT / Gear / Crane Capacity</li>
            <li>Holds: Cleanliness &amp; Coating</li>
          </ul>
        </div>

        <div className="bg-card rounded-xl shadow-soft p-5 flex-1 border shadow-lg">
          <h3 className="font-bold text-lg">Current Positions (sample)</h3>
          <p className="text-muted mt-1">
            Handy Bulker — Singapore 10 Nov | MR Tanker — Jubail 12 Nov | Panamax — EC Australia 8 Dec
          </p>
        </div>
      </div>
    </section>
  );
}
