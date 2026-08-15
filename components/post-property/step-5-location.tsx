"use client"

import { PostPropertyFormData } from "@/lib/post-property-types"
import { cn } from "@/lib/utils"

interface Step5Props {
  data: PostPropertyFormData
  onChange: (updates: Partial<PostPropertyFormData>) => void
}

export function Step5Location({ data, onChange }: Step5Props) {
  return (
    <div className="space-y-6">
      <div>
        <span className="text-label-caps text-[10px] text-primary tracking-widest block mb-1">
          Step 5 of 12 — Location
        </span>
        <h2 className="font-sans font-semibold text-2xl text-foreground tracking-wide">
          Where is the property?
        </h2>
      </div>

      {/* Address Search */}
      <div className="space-y-2">
        <label className="font-sans font-semibold text-xs tracking-wider uppercase text-foreground block">
          Search Address / Street
        </label>
        <input
          type="text"
          value={data.addressSearch}
          onChange={(e) => onChange({ addressSearch: e.target.value })}
          placeholder="e.g. Bole Atlas, Near Atlas Hotel"
          className="w-full px-4 py-3 rounded-xl bg-card border border-border/80 text-foreground font-sans text-sm placeholder:text-muted-foreground/60 focus:outline-none focus:border-primary"
        />
      </div>

      {/* City, Sub-city, Woreda, Landmark */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="space-y-1">
          <label className="text-[10px] font-sans uppercase tracking-wider text-muted-foreground">City</label>
          <input
            type="text"
            value={data.city}
            onChange={(e) => onChange({ city: e.target.value })}
            className="w-full px-3 py-2 rounded-lg bg-card border border-border text-foreground font-sans text-xs"
          />
        </div>
        <div className="space-y-1">
          <label className="text-[10px] font-sans uppercase tracking-wider text-muted-foreground">Sub-City</label>
          <input
            type="text"
            value={data.subCity}
            onChange={(e) => onChange({ subCity: e.target.value })}
            className="w-full px-3 py-2 rounded-lg bg-card border border-border text-foreground font-sans text-xs"
          />
        </div>
        <div className="space-y-1">
          <label className="text-[10px] font-sans uppercase tracking-wider text-muted-foreground">Woreda</label>
          <input
            type="text"
            value={data.woreda}
            onChange={(e) => onChange({ woreda: e.target.value })}
            className="w-full px-3 py-2 rounded-lg bg-card border border-border text-foreground font-sans text-xs"
          />
        </div>
        <div className="space-y-1">
          <label className="text-[10px] font-sans uppercase tracking-wider text-muted-foreground">Landmark</label>
          <input
            type="text"
            value={data.landmark}
            onChange={(e) => onChange({ landmark: e.target.value })}
            className="w-full px-3 py-2 rounded-lg bg-card border border-border text-foreground font-sans text-xs"
          />
        </div>
      </div>

      {/* Interactive Map Pin Control */}
      <div className="space-y-3 pt-2">
        <div className="flex items-center justify-between">
          <h3 className="font-sans font-semibold text-sm text-foreground">Interactive Map Pin</h3>
          <span className="text-xs font-serif text-muted-foreground">Drag pin to set exact coordinates</span>
        </div>

        <div className="relative aspect-[21/9] w-full rounded-2xl bg-muted overflow-hidden border border-border/80 flex items-center justify-center">
          <div className="absolute inset-0 bg-[radial-gradient(#c9a84c_1px,transparent_1px)] [background-size:16px_16px] opacity-20" />
          <div className="relative z-10 text-center space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-background/90 border border-primary/40 text-xs font-sans uppercase tracking-wider text-primary">
              📍 Pin Set: Bole Atlas (9.0084° N, 38.7844° E)
            </div>
          </div>
        </div>

        {/* Public Pin Display Mode Toggle */}
        <div className="p-4 rounded-xl bg-card border border-border/80 space-y-3">
          <h4 className="font-sans font-semibold text-xs tracking-wider uppercase text-foreground">
            Public Pin Visibility Controls
          </h4>

          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => onChange({ isExactLocationPublic: true })}
              className={cn(
                "p-3 rounded-xl border text-left space-y-1 transition-all",
                data.isExactLocationPublic
                  ? "bg-primary/10 border-primary text-primary font-semibold"
                  : "bg-background border-border/60 text-muted-foreground hover:border-border"
              )}
            >
              <div className="font-sans text-xs">Show Exact Location</div>
              <div className="font-serif text-[10px] text-muted-foreground">Public map shows exact building pin</div>
            </button>

            <button
              type="button"
              onClick={() => onChange({ isExactLocationPublic: false })}
              className={cn(
                "p-3 rounded-xl border text-left space-y-1 transition-all",
                !data.isExactLocationPublic
                  ? "bg-primary/10 border-primary text-primary font-semibold"
                  : "bg-background border-border/60 text-muted-foreground hover:border-border"
              )}
            >
              <div className="font-sans text-xs">Show Approximate Area</div>
              <div className="font-serif text-[10px] text-muted-foreground">Public map shows 500m neighborhood radius</div>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
