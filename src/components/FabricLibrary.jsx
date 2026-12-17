import React, { useState } from "react";
import { Search, Layers } from "lucide-react";
import { FABRIC_LIBRARY } from "../data/catalogData";

export default function FabricLibrary() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = ["All", "Cotton", "Polyester", "Blends", "Fleece", "Knitwear", "Stretch"];

  const filteredFabrics = FABRIC_LIBRARY.filter((item) => {
    const matchesCat = selectedCategory === "All" || item.category === selectedCategory;
    const matchesQuery =
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.gsm.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.finish.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.bestFor.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCat && matchesQuery;
  });

  return (
    <section id="fabrics" className="py-20 bg-slate-50 border-y border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-amber-600">
              In-House Knitting & Sourcing
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-2">
              Technical Fabric Library
            </h2>
            <p className="text-slate-600 mt-2 max-w-2xl">
              Filter our core cotton, performance polyester, fleece, and flat-knit yarn varieties by GSM,
              finish, and garment application.
            </p>
          </div>

          {/* Search Input */}
          <div className="relative w-full lg:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search GSM, Cotton, Dry-Fit..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
            />
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap gap-2 mb-8">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition ${
                selectedCategory === cat
                  ? "bg-amber-500 text-slate-950 shadow-sm"
                  : "bg-white border border-slate-200 text-slate-600 hover:border-slate-400"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Fabric Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredFabrics.map((fabric) => (
            <div
              key={fabric.name}
              className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm hover:border-amber-400 transition"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="w-10 h-10 rounded-xl bg-slate-900 text-amber-400 flex items-center justify-center shrink-0">
                  <Layers className="w-5 h-5" />
                </div>
                <span className="px-3 py-1 rounded-full bg-amber-50 text-amber-700 border border-amber-200 text-xs font-bold">
                  {fabric.gsm}
                </span>
              </div>

              <h3 className="text-lg font-bold text-slate-900 mt-4">{fabric.name}</h3>

              <div className="mt-4 space-y-2 text-sm">
                <div>
                  <span className="font-semibold text-slate-700">Finish & Treatment: </span>
                  <span className="text-slate-600">{fabric.finish}</span>
                </div>
                <div>
                  <span className="font-semibold text-slate-700">Ideal For: </span>
                  <span className="text-slate-600">{fabric.bestFor}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
