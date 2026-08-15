"use client"

import { PostPropertyFormData, ListingOffering, PropertyCategory } from "@/lib/post-property-types"
import { cn } from "@/lib/utils"

interface Step2Props {
  data: PostPropertyFormData
  onChange: (updates: Partial<PostPropertyFormData>) => void
}

export function Step2ListingType({ data, onChange }: Step2Props) {
  const categories: { id: PropertyCategory; label: string; icon: string }[] = [
    { id: "apartment", label: "Apartment / Flat", icon: "🏢" },
    { id: "house", label: "House / Standalone", icon: "🏡" },
    { id: "villa", label: "Villa / Compound", icon: "🏰" },
    { id: "condominium", label: "Condominium", icon: "🏢" },
    { id: "studio", label: "Studio Apartment", icon: "🛋" },
    { id: "commercial", label: "Commercial Office", icon: "🏢" },
    { id: "land", label: "Land / Plot", icon: "📐" },
    { id: "other", label: "Other Property", icon: "🏠" },
  ]

  return (
    <div className="space-y-8">
      <div>
        <span className="text-label-caps text-[10px] text-primary tracking-widest block mb-1">
          Step 2 of 11 — Offering & Type
        </span>
        <h2 className="font-sans font-semibold text-2xl text-foreground tracking-wide">
          What are you offering?
        </h2>
      </div>

      {/* Offering: Rent vs Sale */}
      <div className="grid grid-cols-2 gap-4">
        {[
          { id: "rent", label: "Rent", desc: "Lease on monthly or annual terms" },
          { id: "sale", label: "Sale", desc: "Outright property purchase" },
        ].map((offering) => {
          const isSelected = data.offering === offering.id
          return (
            <button
              key={offering.id}
              type="button"
              onClick={() => onChange({ offering: offering.id as ListingOffering })}
              className={cn(
                "p-6 rounded-2xl border text-center transition-all space-y-2",
                isSelected
                  ? "bg-primary/10 border-primary shadow-gold-glow"
                  : "bg-card border-border/80 hover:border-primary/40"
              )}
            >
              <div className="font-sans font-bold text-2xl text-foreground">{offering.label}</div>
              <div className="font-serif text-xs text-muted-foreground">{offering.desc}</div>
            </button>
          )
        })}
      </div>

      {/* Property Category Grid */}
      <div className="space-y-3">
        <h3 className="font-sans font-semibold text-base text-foreground">
          What type of property is it?
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {categories.map((cat) => {
            const isSelected = data.category === cat.id
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onChange({ category: cat.id })}
                className={cn(
                  "p-4 rounded-xl border text-left transition-all space-y-1",
                  isSelected
                    ? "bg-primary/10 border-primary text-primary font-semibold"
                    : "bg-card border-border/60 text-foreground hover:border-primary/30"
                )}
              >
                <div className="font-sans font-semibold text-sm">{cat.label}</div>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
