"use client";
import React, { useState } from "react";

interface ProductTab {
  name: string;
  title: string;
  description: string;
  icon: string;
}

interface ProductTabsProps {
  sectionTitle?: string;
  tabs?: ProductTab[];
}

const ProductTabs: React.FC<ProductTabsProps> = ({
  sectionTitle = "Reinvent your global content",
  tabs = [
    {
      name: "AI Translation",
      title: "Translate content instantly, at scale",
      description: "AI-powered translations in 280+ languages with near-human accuracy. Leverage machine learning that improves with every edit.",
      icon: "🌍",
    },
    {
      name: "AI Content Generation",
      title: "Generate multilingual content from scratch",
      description: "Create original content in any language powered by AI. From marketing copy to product descriptions, generate at scale.",
      icon: "✨",
    },
    {
      name: "AI Human Workflows",
      title: "Combine AI speed with human quality",
      description: "Automatic translation with professional editing. Get the best of both worlds with hybrid AI + human workflows.",
      icon: "🤝",
    },
    {
      name: "AI Procurement",
      title: "Source linguists intelligently",
      description: "AI-driven linguist sourcing from a marketplace of 500,000+ professionals. Automate hiring, management, and payments.",
      icon: "🎯",
    },
  ],
}) => {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section className="py-20 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold text-[#1A1A2E] text-center mb-12">{sectionTitle}</h2>
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {tabs.map((tab, i) => (
            <button
              key={i}
              onClick={() => setActiveTab(i)}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all ${
                activeTab === i
                  ? "bg-[#4B2AAD] text-white"
                  : "bg-white text-gray-600 border border-gray-200 hover:border-[#4B2AAD]"
              }`}
            >
              {tab.name}
            </button>
          ))}
        </div>
        <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-lg p-8 md:p-12">
          <div className="text-5xl mb-6">{tabs[activeTab].icon}</div>
          <h3 className="text-2xl font-bold text-[#1A1A2E] mb-4">{tabs[activeTab].title}</h3>
          <p className="text-gray-600 text-lg leading-relaxed">{tabs[activeTab].description}</p>
          <a
            href="#"
            className="inline-block mt-8 px-6 py-3 bg-[#4B2AAD] text-white rounded-lg font-medium hover:bg-[#3d2290] transition-colors"
          >
            Get started
          </a>
        </div>
      </div>
    </section>
  );
};

export default ProductTabs;
