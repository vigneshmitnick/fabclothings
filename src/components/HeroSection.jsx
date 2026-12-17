import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Layers, ShieldCheck } from "lucide-react";
import { COMPANY_CONFIG } from "../data/catalogData";

export default function HeroSection() {
  const badges = [
    "MOQ from 100 Pcs",
    "In-House Knitting & Stitching",
    "Custom Private Labeling",
    "Export Quality",
  ];

  return (
    <section
      id="home"
      className="relative bg-slate-900 text-white overflow-hidden py-20 lg:py-28 border-b border-slate-800"
    >
      {/* Subtle Industrial Grid Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:24px_24px] opacity-40" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-800 border border-slate-700 text-amber-400 text-xs font-semibold uppercase tracking-wider">
              <ShieldCheck className="w-4 h-4" />
              Direct Factory • {COMPANY_CONFIG.city}
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.12]">
              End-to-End Garment & Textile Manufacturing for{" "}
              <span className="text-amber-400">Global Brands</span>
            </h1>

            <p className="text-lg text-slate-300 max-w-2xl leading-relaxed">
              Direct bulk manufacturing of Sportswear, T-Shirts, Sweatshirts, and Knitted
              Sweaters using premium Cotton, Polyester, and custom fabric blends.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4 pt-2">
              <a
                href="#quote"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-base transition shadow-lg shadow-amber-500/20"
              >
                Get Bulk Quote
                <ArrowRight className="w-5 h-5" />
              </a>
              <a
                href="#fabrics"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white font-semibold text-base transition"
              >
                <Layers className="w-5 h-5 text-amber-400" />
                Explore Fabrics
              </a>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-6 border-t border-slate-800">
              {badges.map((badge) => (
                <div key={badge} className="flex items-center gap-2 text-xs sm:text-sm text-slate-300 font-medium">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>{badge}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Factory Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-5"
          >
            <div className="relative rounded-2xl overflow-hidden border border-slate-700 shadow-2xl bg-slate-800">
              <img
                src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=1000&q=80"
                alt="Modern textile manufacturing floor and fabric rolls"
                className="w-full h-[420px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 p-4 rounded-xl bg-slate-900/90 backdrop-blur border border-slate-700/80">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-amber-400 font-semibold uppercase tracking-wider">
                      Vertical Production Unit
                    </p>
                    <p className="text-sm font-bold text-white mt-0.5">
                      Circular Knitting • Dyeing • Cut & Sew • Finishing
                    </p>
                  </div>
                  <span className="px-3 py-1 rounded-md bg-emerald-500/20 text-emerald-300 text-xs font-bold border border-emerald-500/30">
                    ISO & OEKO-TEX
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
