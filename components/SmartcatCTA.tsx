"use client";
import React from "react";

interface SmartcatCTAProps {
  title?: string;
  subtitle?: string;
  primaryCTA?: string;
  primaryCTAUrl?: string;
  secondaryCTA?: string;
  secondaryCTAUrl?: string;
  rating?: string;
  ratingSource?: string;
}

const SmartcatCTA: React.FC<SmartcatCTAProps> = ({
  title = "Discover why 25% of the Fortune 500 choose Smartcat",
  subtitle = "The #1 AI platform for global content",
  primaryCTA = "Get started free",
  primaryCTAUrl = "#",
  secondaryCTA = "Book a demo",
  secondaryCTAUrl = "#",
  rating = "4.6/5",
  ratingSource = "G2 Reviews (130)",
}) => {
  return (
    <section className="py-20 bg-gradient-to-br from-[#4B2AAD] to-[#2d1a6e]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">{title}</h2>
        <p className="text-lg text-purple-200 mb-4">{subtitle}</p>
        <div className="flex items-center justify-center gap-1 mb-8">
          {[...Array(5)].map((_, i) => (
            <svg key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          ))}
          <span className="ml-2 text-white font-medium">{rating}</span>
          <span className="text-purple-300 ml-1 text-sm">{ratingSource}</span>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href={primaryCTAUrl}
            className="px-8 py-3.5 bg-white text-[#4B2AAD] rounded-lg font-semibold hover:bg-gray-100 transition-colors"
          >
            {primaryCTA}
          </a>
          <a
            href={secondaryCTAUrl}
            className="px-8 py-3.5 border-2 border-white text-white rounded-lg font-semibold hover:bg-white hover:text-[#4B2AAD] transition-colors"
          >
            {secondaryCTA}
          </a>
        </div>
      </div>
    </section>
  );
};

export default SmartcatCTA;
