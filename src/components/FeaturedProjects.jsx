"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import ProjectCard from "./ProjectCard";

const filters = ["Newest", "Highest ROI", "Luxury", "Ready To Move", "Under construction"];

// Sample data for the homepage UI.
const projects = [
  {
    id: "samsara", name: "Samsara Vilasa 2.0", builder: "Adani", tag: "Luxury",
    location: "Sector 63, Gurgaon", price: "₹ 4.97 Cr", size: "3, 4 BHK",
    possession: "Dec 2027", score: 4.2,
  },
  {
    id: "ace", name: "Ace The Nest Noida", builder: "ACE", tag: "New Launch",
    location: "Sector 22A, Greater Noida", price: "₹ 55 Lakhs", size: "1 BHK residences",
    possession: "Dec 2028", score: 4.4,
  },
  {
    id: "m3m", name: "M3M Capital Gurgaon", builder: "M3M", tag: "Premium",
    location: "Sector 113, Gurgaon", price: "₹ 2.93 Cr", size: "2, 4 BHK residences",
    possession: "Dec 2026", score: 4.7,
  },
  {
    id: "emaar", name: "Emaar Urban Oasis", builder: "EMAAR", tag: "High ROI",
    location: "Sector 71, Gurgaon", price: "₹ 4 Cr", size: "3, 4 BHK residences",
    possession: "Ready to move", score: 4.8,
  },
];

export default function FeaturedProjects() {
  const [filter, setFilter] = useState("Newest");
  const [city, setCity] = useState("Delhi NCR");
  let visible = projects;

  if (city !== "Delhi NCR") visible = projects.filter(item => item.location.includes(city));
  if (filter === "Highest ROI") visible = visible.filter(item => item.tag === "High ROI");
  if (filter === "Luxury") visible = visible.filter(item => item.tag === "Luxury");
  if (filter === "Ready To Move") visible = visible.filter(item => item.possession === "Ready to move");
  if (filter === "Under construction") visible = visible.filter(item => item.possession !== "Ready to move");

  function showAll() {
    setCity("Delhi NCR");
    setFilter("All");
  }

  return (
    <section id="projects" className="container-page section-space">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="eyebrow">Feature Projects</p>
          <h2 className="text-[22px] font-medium lg:text-2xl">
            Featured Projects in{" "}
            <select aria-label="Project city" value={city} onChange={event => setCity(event.target.value)}>
              <option>Delhi NCR</option>
              <option>Gurgaon</option>
              <option>Noida</option>
            </select>
          </h2>
          <p className="description">Curated opportunities matching your needs.</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {filters.map(item => (
            <button
              key={item}
              aria-pressed={filter === item}
              onClick={() => setFilter(item)}
              className="rounded border border-zinc-200 px-2.5 py-2 text-xs hover:border-brand aria-pressed:bg-brand aria-pressed:text-white"
            >
              {item}
            </button>
          ))}
          <button onClick={showAll} className="flex items-center gap-2 p-2 text-sm text-brand">
            View All Projects <ArrowRight size={16} />
          </button>
        </div>
      </div>
      <div className="mobile-row grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {visible.map(project => <ProjectCard key={project.id} project={project} />)}
      </div>
      {visible.length === 0 && <p>No matching projects. <button onClick={showAll} className="text-brand">Clear filters</button></p>}
    </section>
  );
}
