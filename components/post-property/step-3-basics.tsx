"use client"

import { PostPropertyFormData, PropertyCondition, FurnishedStatus } from "@/lib/post-property-types"
import { cn } from "@/lib/utils"

interface Step3Props {
  data: PostPropertyFormData
  onChange: (updates: Partial<PostPropertyFormData>) => void
}

export function Step3Basics({ data, onChange }: Step3Props) {
  const conditions: { id: PropertyCondition; label: string }[] = [
    { id: "new", label: "Brand New" },
    { id: "excellent", label: "Excellent Condition" },
    { id: "good", label: "Good Condition" },
    { id: "needs_renovation", label: "Needs Renovation" },
  ]

  const furnishedOptions: { id: FurnishedStatus; label: string }[] = [
    { id: "unfurnished", label: "Unfurnished" },
    { id: "semi_furnished", label: "Semi-Furnished" },
    { id: "fully_furnished", label: "Fully Furnished" },
  ]

  return (
    <div className="space-y-6">
      <div>
        <span className="text-label-caps text-[10px] text-primary tracking-widest block mb-1">
          Step 1 of 11 — Property Basics
        </span>
        <h2 className="font-sans font-semibold text-2xl text-foreground tracking-wide">
          Core Property Information
        </h2>
      </div>

      {/* Property Title */}
      <div className="space-y-2">
        <label className="font-sans font-semibold text-xs tracking-wider uppercase text-foreground block">
          Property Title <span className="text-primary">*</span>
        </label>
        <input
          type="text"
          value={data.title}
          onChange={(e) => onChange({ title: e.target.value })}
          placeholder="e.g. Modern 2-bedroom apartment near Bole Atlas"
          className="w-full px-4 py-3 rounded-xl bg-card border border-border/80 text-foreground font-sans text-sm placeholder:text-muted-foreground/60 focus:outline-none focus:border-primary transition-colors"
        />
      </div>

      {/* Numeric Counters: Beds, Baths, Size */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Bedrooms */}
        <div className="p-4 rounded-xl bg-card border border-border/80 space-y-2">
          <label className="font-sans text-xs uppercase tracking-wider text-muted-foreground block">Bedrooms</label>
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={() => onChange({ bedrooms: Math.max(0, data.bedrooms - 1) })}
              className="size-8 rounded-lg bg-muted border border-border flex items-center justify-center font-bold text-foreground hover:bg-border"
            >
              -
            </button>
            <span className="font-sans font-bold text-xl text-primary">{data.bedrooms}</span>
            <button
              type="button"
              onClick={() => onChange({ bedrooms: data.bedrooms + 1 })}
              className="size-8 rounded-lg bg-muted border border-border flex items-center justify-center font-bold text-foreground hover:bg-border"
            >
              +
            </button>
          </div>
        </div>

        {/* Bathrooms */}
        <div className="p-4 rounded-xl bg-card border border-border/80 space-y-2">
          <label className="font-sans text-xs uppercase tracking-wider text-muted-foreground block">Bathrooms</label>
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={() => onChange({ bathrooms: Math.max(0, data.bathrooms - 1) })}
              className="size-8 rounded-lg bg-muted border border-border flex items-center justify-center font-bold text-foreground hover:bg-border"
            >
              -
            </button>
            <span className="font-sans font-bold text-xl text-primary">{data.bathrooms}</span>
            <button
              type="button"
              onClick={() => onChange({ bathrooms: data.bathrooms + 1 })}
              className="size-8 rounded-lg bg-muted border border-border flex items-center justify-center font-bold text-foreground hover:bg-border"
            >
              +
            </button>
          </div>
        </div>

        {/* Size Sq M */}
        <div className="p-4 rounded-xl bg-card border border-border/80 space-y-2">
          <label className="font-sans text-xs uppercase tracking-wider text-muted-foreground block">Size (m²)</label>
          <input
            type="number"
            value={data.areaSqM}
            onChange={(e) => onChange({ areaSqM: Number(e.target.value) })}
            className="w-full px-3 py-1.5 rounded-lg bg-background border border-border text-foreground font-sans font-bold text-lg focus:outline-none focus:border-primary"
          />
        </div>
      </div>

      {/* Property Condition */}
      <div className="space-y-2">
        <label className="font-sans font-semibold text-xs tracking-wider uppercase text-foreground block">
          Property Condition
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {conditions.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => onChange({ condition: c.id })}
              className={cn(
                "p-3 rounded-xl border text-xs font-sans text-center transition-all",
                data.condition === c.id
                  ? "bg-primary/10 border-primary text-primary font-semibold"
                  : "bg-card border-border/60 text-foreground hover:border-primary/30"
              )}
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>

      {/* Furnished Status */}
      <div className="space-y-2">
        <label className="font-sans font-semibold text-xs tracking-wider uppercase text-foreground block">
          Furnished Status
        </label>
        <div className="grid grid-cols-3 gap-2">
          {furnishedOptions.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => onChange({ furnished: f.id })}
              className={cn(
                "p-3 rounded-xl border text-xs font-sans text-center transition-all",
                data.furnished === f.id
                  ? "bg-primary/10 border-primary text-primary font-semibold"
                  : "bg-card border-border/60 text-foreground hover:border-primary/30"
              )}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
