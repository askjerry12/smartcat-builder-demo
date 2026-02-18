"use client";
import React, { useState } from "react";

interface FAQItem {
  question: string;
  answer: string;
}

interface FAQAccordionProps {
  title?: string;
  items?: FAQItem[];
}

const FAQAccordion: React.FC<FAQAccordionProps> = ({
  title = "Frequently Asked Questions",
  items = [
    {
      question: "How many languages does Smartcat support?",
      answer: "On Smartcat, you can translate content into 280+ languages.",
    },
    {
      question: "What file formats can I translate on Smartcat?",
      answer: "Smartcat supports 50+ file formats including DOC, JPEG, PDF, JSON, XLIFF, and more.",
    },
    {
      question: "Does Smartcat provide translation services?",
      answer: "Smartcat has an integrated Marketplace with 500,000+ translators, editors, proofreaders, and agencies.",
    },
    {
      question: "Can I use Smartcat for translation project management?",
      answer: "Yes, Smartcat provides an advanced translation management system with a simple intuitive interface.",
    },
    {
      question: "Can I localize my website using Smartcat?",
      answer: "Yes. You can easily localize your website using Smartcat Website Translator which works with any CMS.",
    },
  ],
}) => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="py-20 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold text-[#1A1A2E] text-center mb-12">{title}</h2>
        <div className="space-y-3">
          {items.map((item, i) => (
            <div
              key={i}
              className="border border-gray-200 rounded-xl overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between p-5 text-left hover:bg-gray-50 transition-colors"
              >
                <span className="font-medium text-[#1A1A2E] pr-4">{item.question}</span>
                <svg
                  className={`w-5 h-5 text-gray-400 flex-shrink-0 transition-transform ${openIndex === i ? "rotate-180" : ""}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {openIndex === i && (
                <div className="px-5 pb-5 text-gray-600 text-sm leading-relaxed">{item.answer}</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQAccordion;
