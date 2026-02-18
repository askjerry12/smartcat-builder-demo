"use client";
import "@builder.io/widgets";
import { builder, Builder } from "@builder.io/react";
import SmartcatHero from "./components/SmartcatHero";
import SmartcatHeader from "./components/SmartcatHeader";
import SmartcatFooter from "./components/SmartcatFooter";
import DepartmentCards from "./components/DepartmentCards";
import ProductTabs from "./components/ProductTabs";
import MetricsBar from "./components/MetricsBar";
import TestimonialCarousel from "./components/TestimonialCarousel";
import IntegrationGrid from "./components/IntegrationGrid";
import LogoCloud from "./components/LogoCloud";
import FAQAccordion from "./components/FAQAccordion";
import SmartcatCTA from "./components/SmartcatCTA";
import ContentTypeShowcase from "./components/ContentTypeShowcase";

builder.init(process.env.NEXT_PUBLIC_BUILDER_API_KEY!);

// ── Design Tokens (SmartCat Brand) ──────────────────────────────
Builder.register("editor.settings", {
  styleStrictMode: false,
  allowOverridingTokens: true,
  models: ["page"],
  designTokens: {
    colors: [
      { name: "Primary", value: "var(--color-primary, #4B2AAD)" },
      { name: "Secondary", value: "var(--color-secondary, #00B4D8)" },
      { name: "Accent", value: "var(--color-accent, #10B981)" },
      { name: "Dark", value: "var(--color-dark, #1A1A2E)" },
      { name: "Text", value: "var(--color-text, #333333)" },
      { name: "Muted", value: "var(--color-muted, #6B7280)" },
      { name: "Background", value: "var(--color-background, #FFFFFF)" },
      { name: "Light Background", value: "var(--color-light-bg, #F8FAFC)" },
    ],
    spacing: [
      { name: "Large", value: "var(--space-large, 20px)" },
      { name: "Small", value: "var(--space-small, 10px)" },
      { name: "Tiny", value: "5px" },
    ],
    fontFamily: [
      { name: "Primary", value: "var(--font-primary, Inter)" },
    ],
    fontSize: [
      { name: "Small", value: "12px" },
      { name: "Medium", value: "14px" },
      { name: "Large", value: "16px" },
      { name: "XL", value: "20px" },
      { name: "2XL", value: "24px" },
      { name: "3XL", value: "30px" },
      { name: "4XL", value: "36px" },
    ],
    fontWeight: [
      { name: "Normal", value: "400" },
      { name: "Medium", value: "500" },
      { name: "Semibold", value: "600" },
      { name: "Bold", value: "700" },
    ],
  },
});

// ── Insert Menus ────────────────────────────────────────────────
Builder.register("insertMenu", {
  name: "Smartcat Heroes",
  items: [{ name: "SmartcatHero" }, { name: "SmartcatCTA" }],
});

Builder.register("insertMenu", {
  name: "Smartcat Sections",
  items: [
    { name: "DepartmentCards" },
    { name: "ProductTabs" },
    { name: "ContentTypeShowcase" },
    { name: "MetricsBar" },
    { name: "IntegrationGrid" },
    { name: "LogoCloud" },
  ],
});

Builder.register("insertMenu", {
  name: "Smartcat Social Proof",
  items: [{ name: "TestimonialCarousel" }, { name: "FAQAccordion" }],
});

Builder.register("insertMenu", {
  name: "Layout",
  items: [{ name: "SmartcatHeader" }, { name: "SmartcatFooter" }],
});

// ── Component Registrations ─────────────────────────────────────

Builder.registerComponent(SmartcatHero, {
  name: "SmartcatHero",
  image: "https://cdn.builder.io/api/v1/image/assets%2Fa87584e551b6472fa0f0a2eb10f2c0ff%2F6c33301bb9e94d46ad293b704457b991",
  inputs: [
    { name: "title", type: "string", defaultValue: "One AI translation platform for content in any language", required: true },
    { name: "subtitle", type: "longText", defaultValue: "Smartcat covers all your language needs with AI translation, AI content generation and AI human workflows." },
    { name: "primaryCTA", type: "string", defaultValue: "Get started free" },
    { name: "primaryCTAUrl", type: "url", defaultValue: "#" },
    { name: "secondaryCTA", type: "string", defaultValue: "Book a demo" },
    { name: "secondaryCTAUrl", type: "url", defaultValue: "#" },
    {
      name: "contentTypes",
      type: "list",
      subFields: [
        { name: "label", type: "string", required: true },
        { name: "icon", type: "string", defaultValue: "📄" },
      ],
    },
    { name: "trustText", type: "string", defaultValue: "Trusted by Fortune 1000 brands to power global content." },
  ],
});

Builder.registerComponent(DepartmentCards, {
  name: "DepartmentCards",
  image: "https://cdn.builder.io/api/v1/image/assets%2Fa87584e551b6472fa0f0a2eb10f2c0ff%2Fa1602969eefa459cbc1cc4e9bff96555",
  inputs: [
    { name: "title", type: "string", defaultValue: "Drive strategic outcomes for every team", required: true },
    { name: "subtitle", type: "longText", defaultValue: "Empower any department with AI-driven global content solutions." },
    {
      name: "departments",
      type: "list",
      subFields: [
        { name: "name", type: "string", required: true },
        { name: "description", type: "string", required: true },
        { name: "icon", type: "string", defaultValue: "📚" },
        { name: "color", type: "color", defaultValue: "#4B2AAD" },
      ],
    },
  ],
});

Builder.registerComponent(ProductTabs, {
  name: "ProductTabs",
  inputs: [
    { name: "sectionTitle", type: "string", defaultValue: "Reinvent your global content", required: true },
    {
      name: "tabs",
      type: "list",
      subFields: [
        { name: "name", type: "string", required: true },
        { name: "title", type: "string", required: true },
        { name: "description", type: "longText", required: true },
        { name: "icon", type: "string", defaultValue: "🌍" },
      ],
    },
  ],
});

Builder.registerComponent(MetricsBar, {
  name: "MetricsBar",
  inputs: [
    { name: "title", type: "string", defaultValue: "Real results in global content", required: true },
    {
      name: "metrics",
      type: "list",
      subFields: [
        { name: "value", type: "string", required: true, defaultValue: "70%" },
        { name: "label", type: "string", required: true, defaultValue: "Cost savings" },
        { name: "quote", type: "longText" },
        { name: "company", type: "string" },
      ],
    },
  ],
});

Builder.registerComponent(ContentTypeShowcase, {
  name: "ContentTypeShowcase",
  inputs: [
    { name: "title", type: "string", defaultValue: "Create any content in any language with AI agents", required: true },
    { name: "subtitle", type: "longText", defaultValue: "AI-driven global content tailored for websites, software, files, and more" },
    {
      name: "contentTypes",
      type: "list",
      subFields: [
        { name: "name", type: "string", required: true },
        { name: "description", type: "string" },
        { name: "icon", type: "string", defaultValue: "🌐" },
      ],
    },
  ],
});

Builder.registerComponent(TestimonialCarousel, {
  name: "TestimonialCarousel",
  inputs: [
    { name: "title", type: "string", defaultValue: "Join the world's best brands", required: true },
    {
      name: "testimonials",
      type: "list",
      subFields: [
        { name: "quote", type: "longText", required: true },
        { name: "author", type: "string", required: true },
        { name: "company", type: "string", required: true },
      ],
    },
  ],
});

Builder.registerComponent(IntegrationGrid, {
  name: "IntegrationGrid",
  inputs: [
    { name: "title", type: "string", defaultValue: "Centralize your knowledge, streamline your workflows", required: true },
    { name: "subtitle", type: "longText", defaultValue: "Seamlessly integrate Smartcat with your content and business tools." },
    {
      name: "integrations",
      type: "list",
      subFields: [
        { name: "name", type: "string", required: true },
        { name: "icon", type: "string", defaultValue: "☁️" },
      ],
    },
  ],
});

Builder.registerComponent(LogoCloud, {
  name: "LogoCloud",
  inputs: [
    { name: "title", type: "string", defaultValue: "Trusted by Fortune 1000 brands to power global content" },
    {
      name: "logos",
      type: "list",
      subFields: [
        { name: "name", type: "string", required: true },
        { name: "icon", type: "string", defaultValue: "●" },
      ],
    },
  ],
});

Builder.registerComponent(FAQAccordion, {
  name: "FAQAccordion",
  inputs: [
    { name: "title", type: "string", defaultValue: "Frequently Asked Questions", required: true },
    {
      name: "items",
      type: "list",
      subFields: [
        { name: "question", type: "string", required: true },
        { name: "answer", type: "longText", required: true },
      ],
    },
  ],
});

Builder.registerComponent(SmartcatCTA, {
  name: "SmartcatCTA",
  inputs: [
    { name: "title", type: "string", defaultValue: "Discover why 25% of the Fortune 500 choose Smartcat", required: true },
    { name: "subtitle", type: "string", defaultValue: "The #1 AI platform for global content" },
    { name: "primaryCTA", type: "string", defaultValue: "Get started free" },
    { name: "primaryCTAUrl", type: "url", defaultValue: "#" },
    { name: "secondaryCTA", type: "string", defaultValue: "Book a demo" },
    { name: "secondaryCTAUrl", type: "url", defaultValue: "#" },
    { name: "rating", type: "string", defaultValue: "4.6/5" },
    { name: "ratingSource", type: "string", defaultValue: "G2 Reviews (130)" },
  ],
});

Builder.registerComponent(SmartcatHeader, {
  name: "SmartcatHeader",
  inputs: [
    { name: "logoText", type: "string", defaultValue: "Smartcat" },
    {
      name: "navItems",
      type: "list",
      subFields: [
        { name: "label", type: "string", required: true },
        { name: "url", type: "url", defaultValue: "#" },
      ],
    },
    { name: "ctaText", type: "string", defaultValue: "Get started free" },
    { name: "ctaUrl", type: "url", defaultValue: "#" },
  ],
});

Builder.registerComponent(SmartcatFooter, {
  name: "SmartcatFooter",
  inputs: [
    {
      name: "columns",
      type: "list",
      subFields: [
        { name: "title", type: "string", required: true },
        {
          name: "links",
          type: "list",
          subFields: [
            { name: "label", type: "string", required: true },
            { name: "url", type: "url", defaultValue: "#" },
          ],
        },
      ],
    },
    { name: "copyright", type: "string", defaultValue: "© 2026 Smartcat. All rights reserved." },
  ],
});
