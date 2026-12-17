import React, { useState } from "react";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import ProductCatalog from "./components/ProductCatalog";
import FabricLibrary from "./components/FabricLibrary";
import ManufacturingProcess from "./components/ManufacturingProcess";
import InfrastructureStats from "./components/InfrastructureStats";
import QuoteForm from "./components/QuoteForm";
import { FaqSection, Footer } from "./components/FaqAndFooter";

export default function App() {
  const [selectedProduct, setSelectedProduct] = useState("");

  const handleSelectProduct = (category) => {
    setSelectedProduct(category);
    const el = document.getElementById("quote");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <ProductCatalog onSelectProduct={handleSelectProduct} />
        <FabricLibrary />
        <ManufacturingProcess />
        <InfrastructureStats />
        <QuoteForm selectedProduct={selectedProduct} />
        <FaqSection />
      </main>
      <Footer />
    </div>
  );
}
