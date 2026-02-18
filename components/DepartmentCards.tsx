"use client";
import React from "react";

interface Department {
  name: string;
  description: string;
  icon: string;
  color: string;
}

interface DepartmentCardsProps {
  title?: string;
  subtitle?: string;
  departments?: Department[];
}

const DepartmentCards: React.FC<DepartmentCardsProps> = ({
  title = "Drive strategic outcomes for every team",
  subtitle = "Empower any department with AI-driven global content solutions designed for growth, compliance, and performance.",
  departments = [
    { name: "L&D", description: "Improve employee retention and engagement with AI-powered learning content", icon: "📚", color: "#4B2AAD" },
    { name: "Marketing", description: "Scale global campaigns with AI translation and localization", icon: "📢", color: "#00B4D8" },
    { name: "Product & Engineering", description: "Localize your product for global markets faster", icon: "⚙️", color: "#10B981" },
    { name: "Legal & Compliance", description: "Ensure accurate translations for regulatory content", icon: "⚖️", color: "#F59E0B" },
    { name: "Ecommerce", description: "Translate product listings and drive international sales", icon: "🛒", color: "#EF4444" },
  ],
}) => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-[#1A1A2E]">{title}</h2>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">{subtitle}</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {departments.map((dept, i) => (
            <div
              key={i}
              className="group relative p-6 rounded-2xl border border-gray-100 bg-white hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-4"
                style={{ backgroundColor: `${dept.color}15` }}
              >
                {dept.icon}
              </div>
              <h3 className="text-lg font-semibold text-[#1A1A2E] mb-2">{dept.name}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{dept.description}</p>
              <div
                className="absolute bottom-0 left-0 right-0 h-1 rounded-b-2xl opacity-0 group-hover:opacity-100 transition-opacity"
                style={{ backgroundColor: dept.color }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DepartmentCards;
