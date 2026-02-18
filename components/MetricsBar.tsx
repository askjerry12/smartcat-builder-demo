"use client";
import React from "react";

interface Metric {
  value: string;
  label: string;
  quote: string;
  company: string;
}

interface MetricsBarProps {
  title?: string;
  metrics?: Metric[];
}

const MetricsBar: React.FC<MetricsBarProps> = ({
  title = "Real results in global content",
  metrics = [
    {
      value: "70%",
      label: "Cost savings",
      quote: "Stanley Black & Decker saved 70% on global content costs when switching to Smartcat.",
      company: "Stanley Black & Decker",
    },
    {
      value: "85%",
      label: "AI language accuracy",
      quote: "Expondo was impressed with the quality of AI and human hybrid workflows.",
      company: "expondo",
    },
    {
      value: "400%",
      label: "Faster turnaround",
      quote: "Smith+Nephew accelerated their global content turnaround by 400% with Smartcat.",
      company: "Smith+Nephew",
    },
  ],
}) => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold text-[#1A1A2E] text-center mb-14">{title}</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {metrics.map((metric, i) => (
            <div key={i} className="text-center p-8 rounded-2xl bg-gradient-to-br from-[#f5f0ff] to-white">
              <div className="text-5xl md:text-6xl font-bold text-[#4B2AAD] mb-2">{metric.value}</div>
              <div className="text-lg font-semibold text-[#1A1A2E] mb-4">{metric.label}</div>
              <p className="text-sm text-gray-500 italic">&ldquo;{metric.quote}&rdquo;</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MetricsBar;
