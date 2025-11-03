import React, { useEffect, useState } from "react";

export default function Footer() {
  const [year, setYear] = useState(new Date().getFullYear());
  useEffect(() => setYear(new Date().getFullYear()), []);
  return (
    <footer className="bg-gradient px-5 text-slate-300 mt-10">
      <div className="container-app py-5 flex flex-col md:flex-row items-center justify-between gap-3">
        <div>© <strong>Dextera Shipbrokers</strong> {year}</div>
        <div className="text-slate-400">Terms · Privacy</div>
      </div>
    </footer>
  );
}
