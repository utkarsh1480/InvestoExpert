"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import NewsCard from "./NewsCard";

const articles = [
  {
    id: "regional-plan", type: "Market Insights", photo: "gurgaon", source: "UNI",
    headline: "NCR Regional Plan 2041",
    title: "Regional Plan 2041: A New Era for NCR",
    summary: "Featured by United News of India.",
    details: "A closer look at how the proposed regional plan connects housing, transport and jobs across Delhi NCR, including the links between new townships and employment centres.",
  },
  {
    id: "returns", type: "Market Insights", photo: "m3m", source: "Outlook",
    headline: "What shapes property returns?",
    title: "What Really Determines Real Estate Returns Today",
    summary: "The role of infrastructure in a changing property market.",
    details: "This feature looks at the relationship between new commuter routes, demand for rental housing and the amenities available in a neighbourhood.",
  },
  {
    id: "jewar", type: "Market Insights", photo: "noida", source: "Business Today",
    headline: "Jewar Airport and the Yamuna Expressway",
    title: "Jewar Airport and the Yamuna Expressway",
    summary: "How new connectivity is changing the region.",
    details: "The airport corridor brings together new infrastructure, residential developments and logistics hubs. The feature follows the changes around Greater Noida and the Yamuna Expressway.",
  },
  {
    id: "chennai", type: "Market Insights", photo: "mumbai", source: "Times Property",
    headline: "North Chennai’s new momentum",
    title: "North Chennai’s New Momentum",
    summary: "Exploring the transformation of North Chennai.",
    details: "This overview explores North Chennai’s industrial heritage and the role of transport upgrades in connecting established neighbourhoods to new residential areas.",
  },
];

export default function MarketInsights() {
  const [start, setStart] = useState(0);
  const ordered = [...articles.slice(start), ...articles.slice(0, start)];

  return (
    <section className="container-page section-space">
      <p className="eyebrow">MARKET INTELLIGENCE</p>
      <h2 className="section-title">Insights That Move Markets</h2>
      <p className="description max-w-lg">Stay ahead with expert perspectives, industry developments, and market analysis shaping the future of real estate.</p>

      <div className="relative mt-6">
        <div className="grid gap-6 lg:grid-cols-2 lg:gap-9">
          {ordered.map(article => <NewsCard key={article.id} item={article} />)}
        </div>
        <div className="insight-buttons">
          <button className="round-button" aria-label="Previous insight" onClick={() => setStart(start === 0 ? articles.length - 1 : start - 1)}><ArrowLeft /></button>
          <button className="round-button" aria-label="Next insight" onClick={() => setStart((start + 1) % articles.length)}><ArrowRight /></button>
        </div>
      </div>
    </section>
  );
}
