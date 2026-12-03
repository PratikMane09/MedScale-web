"use client";

import React, { useState, useMemo } from "react";
import { Search, SlidersHorizontal, PhoneCall, X } from "lucide-react";
import DirectoryCard from "@/components/ui/DirectoryCard";
import { useConsultation } from "@/components/patient/ConsultationProvider";

export default function DirectoryExplorer({
  title,
  subtitle,
  searchPlaceholder = "Filter by name, specialty, or city...",
  items = [],
  filterCategories = [],
  initialSearch = "",
  emptyTitle = "No listings matched your search",
  emptyDescription = "Tell our medical team what you need and we will match you with accredited options within 24 hours.",
}) {
  const [query, setQuery] = useState(initialSearch);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const { openConsultation } = useConsultation();

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      const matchesCat =
        selectedCategory === "All" ||
        item.category?.toLowerCase() === selectedCategory.toLowerCase() ||
        item.tag?.toLowerCase().includes(selectedCategory.toLowerCase()) ||
        item.badges?.some((b) => b.toLowerCase().includes(selectedCategory.toLowerCase()));

      if (!matchesCat) return false;
      if (!q) return true;

      const haystack = [
        item.title,
        item.subtitle,
        item.description,
        item.tag,
        ...(item.badges || []),
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      return haystack.includes(q);
    });
  }, [items, query, selectedCategory]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-gray-200">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight">
            {title}
          </h1>
          <p className="text-sm sm:text-base text-gray-600 mt-1.5 max-w-2xl">{subtitle}</p>
        </div>
        <button
          type="button"
          onClick={() => openConsultation({ subject: `Help me choose: ${title}` })}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-accent-600 hover:bg-accent-700 text-white text-sm font-semibold transition-colors cursor-pointer shrink-0 self-start md:self-auto"
        >
          <PhoneCall className="w-4 h-4" />
          <span>Get Free Specialist Match</span>
        </button>
      </div>

      {/* Search + Category Filter Bar */}
      <div className="bg-white rounded-xl border border-gray-200 p-4 my-6 space-y-3 shadow-xs">
        <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={searchPlaceholder}
              className="w-full pl-10 pr-9 py-2.5 rounded-lg border border-gray-300 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-primary-600 focus:ring-2 focus:ring-primary-100"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700 cursor-pointer"
                aria-label="Clear search"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
          <div className="text-xs font-medium text-gray-600 shrink-0 tabular-nums px-1">
            Showing <strong className="text-gray-900">{filtered.length}</strong> of{" "}
            <strong className="text-gray-900">{items.length}</strong> results
          </div>
        </div>

        {filterCategories.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-gray-500 mr-1">
              <SlidersHorizontal className="w-3.5 h-3.5" /> Filter:
            </span>
            {["All", ...filterCategories].map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                  selectedCategory === cat
                    ? "bg-primary-700 text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Results List */}
      {filtered.length === 0 ? (
        <div className="bg-white rounded-xl border border-gray-200 p-10 text-center max-w-xl mx-auto my-8 space-y-3">
          <h2 className="text-lg font-bold text-gray-900">{emptyTitle}</h2>
          <p className="text-sm text-gray-600 leading-relaxed">{emptyDescription}</p>
          <div className="pt-2 flex flex-wrap justify-center gap-3">
            {(query || selectedCategory !== "All") && (
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setSelectedCategory("All");
                }}
                className="px-4 py-2 rounded-lg border border-gray-300 text-xs font-semibold text-gray-700 hover:bg-gray-50 cursor-pointer"
              >
                Reset Filters
              </button>
            )}
            <button
              type="button"
              onClick={() => openConsultation({ subject: `Request Match (${title})` })}
              className="px-4 py-2 rounded-lg bg-accent-600 hover:bg-accent-700 text-white text-xs font-semibold cursor-pointer"
            >
              Request Custom Match
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((item) => (
            <DirectoryCard key={item.id} {...item} />
          ))}
        </div>
      )}
    </div>
  );
}

