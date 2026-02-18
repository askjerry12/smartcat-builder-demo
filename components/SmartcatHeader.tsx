"use client";
import React from "react";
import Link from "next/link";

interface NavItem {
  label: string;
  url: string;
}

interface SmartcatHeaderProps {
  logoText?: string;
  navItems?: NavItem[];
  ctaText?: string;
  ctaUrl?: string;
}

export const SmartcatHeader: React.FC<SmartcatHeaderProps> = ({
  logoText = "Smartcat",
  navItems = [
    { label: "Platform", url: "#" },
    { label: "Solutions", url: "#" },
    { label: "Resources", url: "#" },
    { label: "Pricing", url: "#" },
  ],
  ctaText = "Get started free",
  ctaUrl = "#",
}) => {
  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-[#4B2AAD] rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">S</span>
            </div>
            <span className="text-xl font-bold text-[#1A1A2E]">{logoText}</span>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item, i) => (
              <Link
                key={i}
                href={item.url}
                className="text-sm font-medium text-gray-600 hover:text-[#4B2AAD] transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-4">
            <Link href="#" className="text-sm font-medium text-gray-600 hover:text-[#4B2AAD]">
              Log in
            </Link>
            <Link
              href={ctaUrl}
              className="bg-[#4B2AAD] text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-[#3d2290] transition-colors"
            >
              {ctaText}
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};

export default SmartcatHeader;
