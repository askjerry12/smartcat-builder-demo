"use client";
import React from "react";

interface ContentType {
  name: string;
  description: string;
  icon: string;
}

interface ContentTypeShowcaseProps {
  title?: string;
  subtitle?: string;
  contentTypes?: ContentType[];
}

const ContentTypeShowcase: React.FC<ContentTypeShowcaseProps> = ({
  title = "Create any content in any language with AI agents",
  subtitle = "AI-driven global content tailored for websites, software, files, and more",
  contentTypes = [
    { name: "Website", description: "Localize your website with real-time preview and editing", icon: "🌐" },
    { name: "File", description: "Translate 50+ file formats including DOC, PDF, JSON", icon: "📄" },
    { name: "Software", description: "Localize your app with continuous integration support", icon: "💻" },
    { name: "eLearning", description: "Create AI-powered learning content in any language", icon: "🎓" },
    { name: "Video", description: "Subtitle and dub your video content for global audiences", icon: "🎬" },
    { name: "eCommerce", description: "Translate product listings to drive international sales", icon: "🛒" },
    { name: "Design", description: "Localize designs directly from Figma and Adobe tools", icon: "🎨" },
  ],
}) => {
  return (
    <section className="py-20 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-[#1A1A2E]">{title}</h2>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">{subtitle}</p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {contentTypes.map((ct, i) => (
            <div
              key={i}
              className="bg-white p-6 rounded-2xl border border-gray-100 hover:shadow-lg hover:border-[#4B2AAD]/20 transition-all group cursor-default"
            >
              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">{ct.icon}</div>
              <h3 className="font-semibold text-[#1A1A2E] mb-2">{ct.name}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{ct.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ContentTypeShowcase;
