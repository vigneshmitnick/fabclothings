import React, { useEffect, useState } from "react";
import { CheckCircle2, MessageSquare, Send, Upload } from "lucide-react";
import { COMPANY_CONFIG } from "../data/catalogData";

export default function QuoteForm({ selectedProduct }) {
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    category: "Sportswear & Activewear",
    fabric: "100% Combed Cotton",
    quantity: "100 - 300 Pcs",
    branding: [],
    notes: "",
  });

  const [techPackName, setTechPackName] = useState("");
  const [submittedRef, setSubmittedRef] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (selectedProduct) {
      setFormData((prev) => ({ ...prev, category: selectedProduct }));
    }
  }, [selectedProduct]);

  const brandingOptions = [
    "Screen Printing",
    "Sublimation",
    "Embroidery",
    "Private Label / Neck Tags",
    "Custom Packaging",
  ];

  const toggleBranding = (option) => {
    setFormData((prev) => ({
      ...prev,
      branding: prev.branding.includes(option)
        ? prev.branding.filter((b) => b !== option)
        : [...prev.branding, option],
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const refId = `INQ-${Math.floor(100000 + Math.random() * 900000)}`;

    // Ready for your Node.js / Supabase / Formspree backend API:
    // await fetch(COMPANY_CONFIG.apiEndpoint, {
    //   method: "POST",
    //   headers: { "Content-Type": "application/json" },
    //   body: JSON.stringify({ ...formData, techPackName, refId }),
    // });

    setTimeout(() => {
      setSubmittedRef(refId);
      setIsSubmitting(false);
    }, 500);
  };

  const openWhatsApp = () => {
    const text = encodeURIComponent(
      `Hello ${COMPANY_CONFIG.name}, I would like a bulk manufacturing quote.\n` +
        `Ref: ${submittedRef || "New Inquiry"}\n` +
        `Name: ${formData.name} (${formData.company})\n` +
        `Product: ${formData.category}\n` +
        `Fabric: ${formData.fabric}\n` +
        `Quantity: ${formData.quantity}\n` +
        `Notes: ${formData.notes}`
    );
    window.open(`https://wa.me/${COMPANY_CONFIG.whatsappNumber}?text=${text}`, "_blank");
  };

  return (
    <section id="quote" className="py-20 bg-slate-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl shadow-xl border border-slate-200 overflow-hidden">
          <div className="bg-slate-900 px-8 py-8 text-white">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-400">
              Factory Direct Pricing
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold mt-1">
              Request a Bulk Quote or Sample Kit
            </h2>
            <p className="text-slate-300 text-sm mt-2">
              Share your product specs and estimated volume. Our merchandising team replies within 4
              business hours.
            </p>
          </div>

          {submittedRef ? (
            <div className="p-10 text-center space-y-5">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-9 h-9" />
              </div>
              <h3 className="text-2xl font-extrabold text-slate-900">
                Inquiry Received! ({submittedRef})
              </h3>
              <p className="text-slate-600 max-w-md mx-auto text-sm">
                Thank you, <span className="font-bold">{formData.name}</span>. Our production estimator
                has logged your request for <span className="font-bold">{formData.category}</span> (
                {formData.quantity}).
              </p>
              <div className="flex flex-wrap justify-center gap-4 pt-3">
                <button
                  onClick={openWhatsApp}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm transition"
                >
                  <MessageSquare className="w-4 h-4" />
                  Fast-Track on WhatsApp
                </button>
                <button
                  onClick={() => setSubmittedRef(null)}
                  className="px-6 py-3 rounded-xl border border-slate-300 text-slate-700 font-semibold text-sm hover:bg-slate-100"
                >
                  Submit Another Inquiry
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="p-8 space-y-6">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-700 mb-1.5">
                    Full Name *
                  </label>
                  <input
                    required
                    type="text"
                    placeholder="Rahul Sharma"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-amber-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-700 mb-1.5">
                    Company / Brand Name *
                  </label>
                  <input
                    required
                    type="text"
                    placeholder="UrbanFit Apparel Pvt Ltd"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-amber-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-700 mb-1.5">
                    Work Email *
                  </label>
                  <input
                    required
                    type="email"
                    placeholder="sourcing@yourbrand.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-amber-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-700 mb-1.5">
                    Phone / WhatsApp Number *
                  </label>
                  <input
                    required
                    type="tel"
                    placeholder="+91 98765 43210"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-amber-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-3 gap-5">
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-700 mb-1.5">
                    Product Category
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white focus:ring-2 focus:ring-amber-500 focus:outline-none"
                  >
                    <option>Sportswear & Activewear</option>
                    <option>T-Shirts & Polos</option>
                    <option>Sweatshirts & Hoodies</option>
                    <option>Knitted Sweaters</option>
                    <option>Bulk Fabric Rolls</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-slate-700 mb-1.5">
                    Preferred Fabric
                  </label>
                  <select
                    value={formData.fabric}
                    onChange={(e) => setFormData({ ...formData, fabric: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white focus:ring-2 focus:ring-amber-500 focus:outline-none"
                  >
                    <option>100% Combed Cotton</option>
                    <option>Performance Polyester / Dry-Fit</option>
                    <option>Cotton-Polyester Blend</option>
                    <option>French Terry / Fleece</option>
                    <option>Flat-Knit Sweater Yarn</option>
                    <option>Need Fabric Recommendation</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-slate-700 mb-1.5">
                    Estimated Quantity
                  </label>
                  <select
                    value={formData.quantity}
                    onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white focus:ring-2 focus:ring-amber-500 focus:outline-none"
                  >
                    <option>100 - 300 Pcs</option>
                    <option>300 - 1,000 Pcs</option>
                    <option>1,000 - 5,000 Pcs</option>
                    <option>5,000+ Pcs</option>
                  </select>
                </div>
              </div>

              {/* Branding Multi-select */}
              <div>
                <label className="block text-xs font-bold uppercase text-slate-700 mb-2">
                  Branding & Customization Needed
                </label>
                <div className="flex flex-wrap gap-2">
                  {brandingOptions.map((opt) => {
                    const active = formData.branding.includes(opt);
                    return (
                      <button
                        type="button"
                        key={opt}
                        onClick={() => toggleBranding(opt)}
                        className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold border transition ${
                          active
                            ? "bg-slate-900 text-amber-400 border-slate-900"
                            : "bg-slate-50 text-slate-600 border-slate-200 hover:border-slate-400"
                        }`}
                      >
                        {active ? "✓ " : "+ "}
                        {opt}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Tech Pack Upload */}
              <div>
                <label className="block text-xs font-bold uppercase text-slate-700 mb-1.5">
                  Attach Tech Pack / Logo Reference (Optional)
                </label>
                <label className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-dashed border-slate-300 bg-slate-50 hover:bg-slate-100 cursor-pointer text-sm text-slate-600">
                  <Upload className="w-4 h-4 text-amber-600" />
                  <span>{techPackName || "Upload PDF, AI, PNG, or ZIP"}</span>
                  <input
                    type="file"
                    className="hidden"
                    onChange={(e) => setTechPackName(e.target.files?.[0]?.name || "")}
                  />
                </label>
              </div>

              {/* Notes */}
              <div>
                <label className="block text-xs font-bold uppercase text-slate-700 mb-1.5">
                  Project Details & GSM Requirements
                </label>
                <textarea
                  rows={3}
                  placeholder="Mention target GSM, colors, size ratio (S-XXL), or delivery destination..."
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-amber-500 focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full inline-flex items-center justify-center gap-2 py-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-base transition shadow-lg"
              >
                <Send className="w-5 h-5" />
                {isSubmitting ? "Submitting Inquiry..." : "Send Bulk Inquiry"}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
