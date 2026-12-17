import React from "react";
import { PROCESS_STEPS } from "../data/catalogData";

export default function ManufacturingProcess() {
  return (
    <section id="process" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-600">
            Vertical Integration
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-2">
            6-Step End-to-End Manufacturing Process
          </h2>
          <p className="text-slate-600 mt-3">
            Complete control from raw yarn knitting and bio-wash dyeing to automated cutting, printing, and
            AQL quality inspection.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROCESS_STEPS.map((item) => (
            <div
              key={item.step}
              className="p-6 rounded-2xl border border-slate-200 bg-slate-50 hover:bg-white hover:shadow-lg transition"
            >
              <span className="inline-block text-3xl font-black text-amber-500/80 mb-3">
                {item.step}
              </span>
              <h3 className="text-lg font-bold text-slate-900">{item.title}</h3>
              <p className="text-sm text-slate-600 mt-2 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
