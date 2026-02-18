"use client";
import React, { useState } from "react";

interface SmartcatHeroProps {
  title?: string;
  subtitle?: string;
  primaryCTA?: string;
  primaryCTAUrl?: string;
  secondaryCTA?: string;
  secondaryCTAUrl?: string;
  contentTypes?: { label: string; icon: string }[];
  trustText?: string;
}

const SmartcatHero: React.FC<SmartcatHeroProps> = ({
  title = "One AI translation platform for content in any language",
  subtitle = "Smartcat covers all your language needs with AI translation, AI content generation and AI human workflows.",
  primaryCTA = "Get started free",
  primaryCTAUrl = "#",
  secondaryCTA = "Book a demo",
  secondaryCTAUrl = "#",
  contentTypes = [
    { label: "File", icon: "📄" },
    { label: "Website", icon: "🌐" },
    { label: "Software", icon: "💻" },
    { label: "E-learning", icon: "🎓" },
    { label: "Video", icon: "🎬" },
    { label: "Design", icon: "🎨" },
  ],
  trustText = "Trusted by Fortune 1000 brands to power global content.",
}) => {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#f5f0ff] via-white to-[#e0f7fa] py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#1A1A2E] leading-tight max-w-4xl mx-auto">
          {title}
        </h1>
        <p className="mt-6 text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">{subtitle}</p>

        <div className="mt-10 flex flex-wrap justify-center gap-3">
          {contentTypes.map((ct, i) => (
            <button
              key={i}
              onClick={() => setActiveTab(i)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-all ${
                activeTab === i
                  ? "bg-[#4B2AAD] text-white shadow-lg shadow-purple-200"
                  : "bg-white text-gray-600 border border-gray-200 hover:border-[#4B2AAD] hover:text-[#4B2AAD]"
              }`}
            >
              <span>{ct.icon}</span>
              {ct.label}
            </button>
          ))}
        </div>

        <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href={primaryCTAUrl}
            className="inline-flex items-center justify-center px-8 py-3.5 bg-[#4B2AAD] text-white rounded-lg font-semibold text-base hover:bg-[#3d2290] transition-colors shadow-lg shadow-purple-200"
          >
            {primaryCTA}
          </a>
          <a
            href={secondaryCTAUrl}
            className="inline-flex items-center justify-center px-8 py-3.5 border-2 border-[#4B2AAD] text-[#4B2AAD] rounded-lg font-semibold text-base hover:bg-[#4B2AAD] hover:text-white transition-colors"
          >
            {secondaryCTA}
          </a>
        </div>

        <p className="mt-12 text-sm text-gray-500">{trustText}</p>
      </div>
    </section>
  );
};

export default SmartcatHero;
