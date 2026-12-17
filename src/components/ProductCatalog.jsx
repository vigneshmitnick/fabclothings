import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, PackageCheck, Sparkles } from "lucide-react";
import { PRODUCT_CATALOG } from "../data/catalogData";

export default function ProductCatalog({ onSelectProduct }) {
  const [activeTab, setActiveTab] = useState("All");
  const categories = ["All", ...PRODUCT_CATALOG.map((p) => p.category)];

  const filteredProducts =
    activeTab === "All"
      ? PRODUCT_CATALOG
      : PRODUCT_CATALOG.filter((p) => p.category === activeTab);

  return (
    <section id="products" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-amber-600">
              OEM & Private Label Manufacturing
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-2">
              Core Apparel & Knitwear Categories
            </h2>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveTab(cat)}
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition ${
                  activeTab === cat
                    ? "bg-slate-900 text-white shadow"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* 4-Column Product Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-7">
          {filteredProducts.map((product, idx) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="group rounded-2xl border border-slate-200 bg-slate-50 overflow-hidden flex flex-col hover:shadow-xl hover:border-amber-400/60 transition-all"
            >
              {/* Product Photo */}
              <div className="relative h-52 overflow-hidden bg-slate-200">
                <img
                  src={product.imageUrl}
                  alt={product.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-slate-900/90 text-amber-400 text-xs font-bold">
                  {product.badge}
                </span>
              </div>

              {/* Card Body */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-amber-600">
                    {product.category}
                  </p>
                  <h3 className="text-lg font-bold text-slate-900 mt-1 leading-snug">
                    {product.title}
                  </h3>
                  <p className="text-sm text-slate-600 mt-2 line-clamp-3">
                    {product.description}
                  </p>

                  {/* Specs */}
                  <div className="mt-4 pt-3 border-t border-slate-200 space-y-1.5 text-xs">
                    <div className="flex justify-between">
                      <span className="text-slate-500 font-medium">Weight / Gauge:</span>
                      <span className="font-bold text-slate-800">{product.gsmRange}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500 font-medium">Factory MOQ:</span>
                      <span className="font-bold text-emerald-700">{product.moq}</span>
                    </div>
                  </div>

                  {/* Customization Pills */}
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {product.customization.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-white border border-slate-200 text-[11px] font-medium text-slate-700"
                      >
                        <Sparkles className="w-2.5 h-2.5 text-amber-500" />
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Request Sample CTA */}
                <button
                  onClick={() => onSelectProduct(product.category)}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-amber-500 text-white hover:text-slate-950 font-bold text-sm transition"
                >
                  <PackageCheck className="w-4 h-4" />
                  Request Sample
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
