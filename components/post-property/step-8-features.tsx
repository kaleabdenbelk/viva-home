"use client"

import { PostPropertyFormData } from "@/lib/post-property-types"
import { cn } from "@/lib/utils"

interface Step8Props {
  data: PostPropertyFormData
  onChange: (updates: Partial<PostPropertyFormData>) => void
}

export function Step8Features({ data, onChange }: Step8Props) {
  const interiorOptions = ["Balcony", "Storage", "Built-in kitchen", "Air conditioning", "Furnished", "Elevator"]
  const utilityOptions = ["Water", "Electricity", "Backup generator", "Water tank", "Internet", "Fiber"]
  const securityOptions = ["Security guard", "CCTV", "Gated compound", "Controlled entrance"]
  const parkingOptions = ["Private parking", "Shared parking", "Street parking", "No parking"]

  function toggleArrayItem(key: "interiorFeatures" | "utilities" | "securityFeatures", item: string) {
    const list = data[key]
    const updated = list.includes(item) ? list.filter((i) => i !== item) : [...list, item]
    onChange({ [key]: updated })
  }

  return (
    <div className="space-y-6">
      <div>
        <span className="text-label-caps text-[10px] text-primary tracking-widest block mb-1">
          Step 8 of 12 — Features & Amenities
        </span>
        <h2 className="font-sans font-semibold text-2xl text-foreground tracking-wide">
          Structured Property Amenities
        </h2>
      </div>

      {/* Interior */}
      <div className="space-y-2">
        <label className="font-sans font-semibold text-xs tracking-wider uppercase text-foreground block">
          Interior Features
        </label>
        <div className="flex flex-wrap gap-2">
          {interiorOptions.map((item) => {
            const isSelected = data.interiorFeatures.includes(item)
            return (
              <button
                key={item}
                type="button"
                onClick={() => toggleArrayItem("interiorFeatures", item)}
                className={cn(
                  "px-3.5 py-1.5 rounded-full text-xs font-sans tracking-wider uppercase border transition-all",
                  isSelected
                    ? "bg-primary text-primary-foreground border-primary"
                    : "bg-card border-border/60 text-muted-foreground hover:border-primary/40"
                )}
              >
                {isSelected ? "✓ " : "+ "}{item}
              </button>
            )
          })}
        </div>
      </div>

      {/* Utilities */}
      <div className="space-y-2">
        <label className="font-sans font-semibold text-xs tracking-wider uppercase text-foreground block">
          Utilities & Services
        </label>
        <div className="flex flex-wrap gap-2">
          {utilityOptions.map((item) => {
            const isSelected = data.utilities.includes(item)
            return (
              <button
                key={item}
                type="button"
                onClick={() => toggleArrayItem("utilities", item)}
                className={cn(
                  "px-3.5 py-1.5 rounded-full text-xs font-sans tracking-wider uppercase border transition-all",
                  isSelected
                    ? "bg-primary text-primary-foreground border-primary"
                    : "bg-card border-border/60 text-muted-foreground hover:border-primary/40"
                )}
              >
                {isSelected ? "✓ " : "+ "}{item}
              </button>
            )
          })}
        </div>
      </div>

      {/* Security */}
      <div className="space-y-2">
        <label className="font-sans font-semibold text-xs tracking-wider uppercase text-foreground block">
          Security Features
        </label>
        <div className="flex flex-wrap gap-2">
          {securityOptions.map((item) => {
            const isSelected = data.securityFeatures.includes(item)
            return (
              <button
                key={item}
                type="button"
                onClick={() => toggleArrayItem("securityFeatures", item)}
                className={cn(
                  "px-3.5 py-1.5 rounded-full text-xs font-sans tracking-wider uppercase border transition-all",
                  isSelected
                    ? "bg-primary text-primary-foreground border-primary"
                    : "bg-card border-border/60 text-muted-foreground hover:border-primary/40"
                )}
              >
                {isSelected ? "✓ " : "+ "}{item}
              </button>
            )
          })}
        </div>
      </div>

      {/* Parking */}
      <div className="space-y-2">
        <label className="font-sans font-semibold text-xs tracking-wider uppercase text-foreground block">
          Parking Option
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {parkingOptions.map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => onChange({ parkingType: p })}
              className={cn(
                "p-3 rounded-xl border text-xs font-sans text-center transition-all",
                data.parkingType === p
                  ? "bg-primary/10 border-primary text-primary font-semibold"
                  : "bg-card border-border/60 text-foreground hover:border-primary/30"
              )}
            >
              {p}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
