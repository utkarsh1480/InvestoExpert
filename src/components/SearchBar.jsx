"use client";

import { useState } from "react";
import { ChevronDown, Search, Sparkles } from "lucide-react";

const tabs = ["Buy", "Rent", "AI"];

export default function SearchBar() {
  const [activeTab, setActiveTab] = useState("Buy");
  const [preview, setPreview] = useState("");

  const hint = activeTab === "AI"
    ? "Describe your ideal home"
    : "Search by location, project, builder, PIN code, or ask AI...";

  // UI demo only. No search request is sent to a server.
  function handleSearch(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const location = form.get("location").trim();
    setPreview([activeTab, form.get("type"), location || "All locations"].join(" · "));
  }

  return (
    <div className="property-search mt-7 max-w-[960px] md:mt-12 xl:mt-16">
      <div className="flex max-w-[360px] overflow-hidden rounded-t-lg border border-b-0 border-white/40 bg-black/30 backdrop-blur-md">
        {tabs.map((tab) => (
          <button
            key={tab}
            type="button"
            aria-pressed={activeTab === tab}
            onClick={() => {
              setActiveTab(tab);
              setPreview("");
            }}
            className="flex flex-1 items-center justify-center h-11 gap-2 text-sm text-white/80 hover:text-white aria-pressed:bg-white/35 aria-pressed:text-white md:h-12 md:text-base"
          >
            {tab}
            {tab === "AI" && <Sparkles size={17} aria-hidden="true" />}
          </button>
        ))}
      </div>

      <form
        onSubmit={handleSearch}
        onChange={() => setPreview("")}
        className="flex flex-col gap-3 rounded-b-lg bg-white p-4 text-zinc-900 sm:rounded-tr-lg md:flex-row md:items-center md:gap-5 md:px-6 md:py-5 lg:px-8"
      >
        <label className="flex flex-col md:w-[22%]">
          <span className="text-sm text-zinc-500">Type</span>
          <span className="relative md:max-w-44">
            <select
              name="type"
              className="h-8 w-full appearance-none pr-6 font-medium lg:text-lg"
            >
              <option>Residential</option>
              <option>Commercial</option>
              <option>Plot</option>
            </select>
            <ChevronDown size={18} className="pointer-events-none absolute top-2 right-1" aria-hidden="true" />
          </span>
        </label>

        <label className="min-w-0 flex-1 border-t border-zinc-200 pt-2 md:border-x md:border-t-0 md:px-5 md:pt-0 lg:px-7">
          <span className="text-sm text-zinc-500">
            {activeTab === "AI" ? "Ask AI" : "Where"}
          </span>
          <span className="flex h-8 items-center gap-2">
            <Search size={18} strokeWidth={1.5} aria-hidden="true" />
            <input
              type="search"
              name="location"
              aria-label="Location or property requirements"
              placeholder={hint}
              className="min-w-0 flex-1 text-ellipsis text-base placeholder:text-xs placeholder:text-zinc-500"
            />
            <Sparkles size={17} className="text-zinc-500" aria-hidden="true" />
          </span>
        </label>

        <button className="rounded-md bg-brand px-5 py-3 text-sm text-white hover:bg-rose-800 md:py-4 lg:px-8 lg:text-base">
          Browse Properties
        </button>
      </form>

      {preview && (
        <p role="status" className="mt-2 rounded-lg bg-black/80 p-4 text-sm wrap-anywhere">
          Search preview — {preview}. Live search is unavailable.
        </p>
      )}
    </div>
  );
}
