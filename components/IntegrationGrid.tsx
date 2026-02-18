"use client";
import React from "react";

interface Integration {
  name: string;
  icon: string;
}

interface IntegrationGridProps {
  title?: string;
  subtitle?: string;
  integrations?: Integration[];
}

const IntegrationGrid: React.FC<IntegrationGridProps> = ({
  title = "Centralize your knowledge, streamline your workflows",
  subtitle = "Seamlessly integrate Smartcat with your content and business tools.",
  integrations = [
    { name: "Salesforce", icon: "☁️" },
    { name: "HubSpot", icon: "🔶" },
    { name: "Contentful", icon: "📦" },
    { name: "WordPress", icon: "📝" },
    { name: "Figma", icon: "🎨" },
    { name: "Shopify", icon: "🛍️" },
    { name: "Zendesk", icon: "💬" },
    { name: "Jira", icon: "📋" },
    { name: "Slack", icon: "💜" },
    { name: "GitHub", icon: "🐙" },
    { name: "Adobe XD", icon: "🔺" },
    { name: "Salsify", icon: "📊" },
  ],
}) => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-[#1A1A2E]">{title}</h2>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">{subtitle}</p>
        </div>
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4">
          {integrations.map((item, i) => (
            <div
              key={i}
              className="flex flex-col items-center gap-2 p-4 rounded-xl bg-gray-50 hover:bg-[#f5f0ff] hover:shadow-md transition-all group cursor-default"
            >
              <span className="text-3xl group-hover:scale-110 transition-transform">{item.icon}</span>
              <span className="text-xs font-medium text-gray-600 text-center">{item.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default IntegrationGrid;
