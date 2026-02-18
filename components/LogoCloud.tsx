"use client";
import React from "react";

interface LogoCloudProps {
  title?: string;
  logos?: { name: string; icon: string }[];
}

const LogoCloud: React.FC<LogoCloudProps> = ({
  title = "Trusted by Fortune 1000 brands to power global content",
  logos = [
    { name: "NVIDIA", icon: "◆" },
    { name: "Babbel", icon: "●" },
    { name: "Canva", icon: "◐" },
    { name: "Expondo", icon: "■" },
    { name: "Smith+Nephew", icon: "✚" },
    { name: "Stanley", icon: "▲" },
    { name: "Wunderman", icon: "★" },
    { name: "Kids2", icon: "♦" },
  ],
}) => {
  return (
    <section className="py-12 bg-gray-50 border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-sm text-gray-500 mb-8">{title}</p>
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
          {logos.map((logo, i) => (
            <div key={i} className="flex items-center gap-2 text-gray-400 hover:text-gray-600 transition-colors">
              <span className="text-2xl">{logo.icon}</span>
              <span className="font-semibold text-sm tracking-wide">{logo.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LogoCloud;
