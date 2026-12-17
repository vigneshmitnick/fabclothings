import React, { useEffect, useRef, useState } from "react";
import { Award, Package, Tag } from "lucide-react";
import { INFRASTRUCTURE_STATS } from "../data/catalogData";

function Counter({ target, suffix }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          setStarted(true);
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;
    let current = 0;
    const increment = Math.ceil(target / 40);
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(current);
      }
    }, 30);
    return () => clearInterval(timer);
  }, [started, target]);

  return (
    <span ref={ref}>
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}

export default function InfrastructureStats() {
  const highlights = [
    {
      icon: Tag,
      title: "Custom Neck Labels & Hang Tags",
      desc: "High-density woven neck labels, size tabs, heat-transfer care labels, and custom brand hang tags.",
    },
    {
      icon: Award,
      title: "Full OEM / ODM Tech-Pack Support",
      desc: "Send a rough sketch or tech pack—our CAD pattern masters create graded specs and fit samples.",
    },
    {
      icon: Package,
      title: "Retail & Export-Ready Packaging",
      desc: "Custom-printed frosted zipper polybags, barcode stickers, and 7-ply export corrugated cartons.",
    },
  ];

  return (
    <section id="infrastructure" className="py-20 bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Metric Counters */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 pb-16 border-b border-slate-800">
          {INFRASTRUCTURE_STATS.map((stat) => (
            <div
              key={stat.label}
              className="p-6 rounded-2xl bg-slate-800/60 border border-slate-700/80 text-center"
            >
              <div className="text-3xl sm:text-4xl font-extrabold text-amber-400">
                <Counter target={stat.value} suffix={stat.suffix} />
              </div>
              <p className="text-sm text-slate-300 font-medium mt-2">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Private Label & OEM Cards */}
        <div className="grid md:grid-cols-3 gap-8 pt-16">
          {highlights.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="p-6 rounded-2xl bg-slate-800/40 border border-slate-800">
                <div className="w-11 h-11 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400 flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-white">{item.title}</h3>
                <p className="text-sm text-slate-400 mt-2 leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
