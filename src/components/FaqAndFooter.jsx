import React, { useState } from "react";
import { ChevronDown, Factory, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { COMPANY_CONFIG, FAQ_ITEMS } from "../data/catalogData";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="py-20 bg-white border-t border-slate-200">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-600">
            Buyer Guidelines
          </span>
          <h2 className="text-3xl font-extrabold text-slate-900 mt-2">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-3">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.question}
                className="rounded-2xl border border-slate-200 bg-slate-50 overflow-hidden"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  className="w-full flex items-center justify-between px-6 py-4 text-left font-bold text-slate-900 hover:bg-slate-100 transition"
                >
                  <span>{item.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-slate-500 transition-transform ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 text-sm text-slate-600 leading-relaxed border-t border-slate-200/70 pt-3">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <>
      <footer className="bg-slate-950 text-slate-400 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid md:grid-cols-3 gap-10">
            {/* Brand */}
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-white">
                <div className="w-9 h-9 rounded-lg bg-amber-500 text-slate-950 flex items-center justify-center">
                  <Factory className="w-5 h-5" />
                </div>
                <span className="text-xl font-extrabold">{COMPANY_CONFIG.name}</span>
              </div>
              <p className="text-sm leading-relaxed">
                Direct B2B garment and textile manufacturing partner for sportswear, T-shirts,
                sweatshirts, and flat-knit sweaters.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-white font-bold uppercase text-xs tracking-wider mb-4">
                Quick Navigation
              </h4>
              <ul className="space-y-2.5 text-sm">
                <li><a href="#products" className="hover:text-amber-400">Product Categories</a></li>
                <li><a href="#fabrics" className="hover:text-amber-400">Technical Fabric Library</a></li>
                <li><a href="#process" className="hover:text-amber-400">6-Step Manufacturing</a></li>
                <li><a href="#quote" className="hover:text-amber-400">Request Bulk Quote</a></li>
              </ul>
            </div>

            {/* Factory Address */}
            <div>
              <h4 className="text-white font-bold uppercase text-xs tracking-wider mb-4">
                Factory & Export Office
              </h4>
              <ul className="space-y-3 text-sm">
                <li className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-1" />
                  <span>{COMPANY_CONFIG.address}</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>{COMPANY_CONFIG.phone}</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>{COMPANY_CONFIG.email}</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-slate-900 text-xs flex flex-col sm:flex-row justify-between items-center gap-4">
            <p>© {new Date().getFullYear()} {COMPANY_CONFIG.name}. All rights reserved.</p>
            <p>OEM • ODM • Private Label Garment Exports</p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a
        href={`https://wa.me/${COMPANY_CONFIG.whatsappNumber}?text=${encodeURIComponent(
          `Hello ${COMPANY_CONFIG.name}, I would like to inquire about bulk garment manufacturing.`
        )}`}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-6 right-6 z-50 flex items-center gap-2 px-4 py-3 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm shadow-2xl transition-transform hover:scale-105"
      >
        <MessageCircle className="w-5 h-5" />
        <span className="hidden sm:inline">WhatsApp Factory</span>
      </a>
    </>
  );
}
