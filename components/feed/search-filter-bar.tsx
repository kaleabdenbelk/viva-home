"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"

const FILTERS = [
  { label: "For Rent" },
  { label: "For Sale" },
  { label: "Bole" },
  { label: "25k – 40k ETB" },
  { label: "2+ Bedrooms" },
  { label: "Parking" },
  { label: "Kazanchis" },
  { label: "Furnished" },
]

export function SearchFilterBar() {
  const [selectedFilter, setSelectedFilter] = useState("For Rent")

  return (
    <div className="w-full max-w-2xl mx-auto space-y-5 pt-8 pb-2 px-4 sm:px-0">
      {/* Hero Headline */}
      <div className="text-center space-y-2">
        <p className="text-label-caps text-primary text-xs tracking-[0.25em]">
          Addis Ababa &nbsp;·&nbsp; Ethiopia
        </p>
        <h1 className="text-headline-lg text-foreground">
          Find somewhere that fits your life.
        </h1>
        <p className="font-serif text-sm text-muted-foreground leading-relaxed max-w-md mx-auto">
          Discover homes that match your needs, budget, and preferences — verified and curated for you.
        </p>
      </div>

      {/* Search Bar */}
      <div className="relative group">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="size-4 text-muted-foreground group-focus-within:text-primary transition-colors"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.75}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
          </svg>
        </div>
        <input
          type="text"
          placeholder="Search by area, property type, or budget..."
          className="w-full h-12 pl-11 pr-4 rounded-xl bg-card border border-border text-sm font-serif placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary/60 transition-all shadow-architectural"
        />
      </div>

      {/* Filter Chips */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 text-[11px]">
        {FILTERS.map((f) => {
          const isActive = selectedFilter === f.label
          return (
            <button
              key={f.label}
              type="button"
              onClick={() => setSelectedFilter(f.label)}
              className={cn(
                "whitespace-nowrap px-4 py-1.5 rounded-full border font-sans tracking-widest uppercase text-[10px] transition-all",
                isActive
                  ? "border-primary bg-primary text-primary-foreground shadow-gold-glow"
                  : "border-border/70 bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground"
              )}
            >
              {f.label}
            </button>
          )
        })}
      </div>
    </div>
  )
}
