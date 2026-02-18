"use client";
import React from "react";
import Link from "next/link";

interface FooterColumn {
  title: string;
  links: { label: string; url: string }[];
}

interface SmartcatFooterProps {
  columns?: FooterColumn[];
  copyright?: string;
}

export const SmartcatFooter: React.FC<SmartcatFooterProps> = ({
  columns = [
    {
      title: "Product",
      links: [
        { label: "AI Translation", url: "#" },
        { label: "AI Content Generation", url: "#" },
        { label: "AI Human Workflows", url: "#" },
        { label: "Website Translator", url: "#" },
        { label: "Integrations", url: "#" },
      ],
    },
    {
      title: "Solutions",
      links: [
        { label: "Marketing", url: "#" },
        { label: "Product & Engineering", url: "#" },
        { label: "L&D", url: "#" },
        { label: "Legal & Compliance", url: "#" },
        { label: "Ecommerce", url: "#" },
      ],
    },
    {
      title: "Resources",
      links: [
        { label: "Blog", url: "#" },
        { label: "Help Center", url: "#" },
        { label: "API Documentation", url: "#" },
        { label: "Case Studies", url: "#" },
        { label: "Webinars", url: "#" },
      ],
    },
    {
      title: "Company",
      links: [
        { label: "About", url: "#" },
        { label: "Careers", url: "#" },
        { label: "Contact", url: "#" },
        { label: "Partners", url: "#" },
        { label: "Press", url: "#" },
      ],
    },
  ],
  copyright = "© 2026 Smartcat. All rights reserved.",
}) => {
  return (
    <footer className="bg-[#1A1A2E] text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          {columns.map((col, i) => (
            <div key={i}>
              <h3 className="font-semibold text-sm uppercase tracking-wider text-gray-400 mb-4">
                {col.title}
              </h3>
              <ul className="space-y-3">
                {col.links.map((link, j) => (
                  <li key={j}>
                    <Link href={link.url} className="text-gray-300 hover:text-white text-sm transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t border-gray-700 pt-8 flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center gap-2 mb-4 md:mb-0">
            <div className="w-8 h-8 bg-[#4B2AAD] rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">S</span>
            </div>
            <span className="font-bold text-lg">Smartcat</span>
          </div>
          <p className="text-gray-400 text-sm">{copyright}</p>
        </div>
      </div>
    </footer>
  );
};

export default SmartcatFooter;
