"use client"

import { PostPropertyFormData } from "@/lib/post-property-types"

interface Step6Props {
  data: PostPropertyFormData
  onChange: (updates: Partial<PostPropertyFormData>) => void
}

export function Step6Description({ data, onChange }: Step6Props) {
  return (
    <div className="space-y-6">
      <div>
        <span className="text-label-caps text-[10px] text-primary tracking-widest block mb-1">
          Step 6 of 12 — Description
        </span>
        <h2 className="font-sans font-semibold text-2xl text-foreground tracking-wide">
          Tell people about this property
        </h2>
      </div>

      <div className="space-y-3">
        <textarea
          rows={7}
          value={data.description}
          onChange={(e) => onChange({ description: e.target.value })}
          placeholder="Describe what makes this property special, utility availability, nearby access, and any specific house rules..."
          className="w-full p-4 rounded-xl bg-card border border-border/80 text-foreground font-serif text-sm placeholder:text-muted-foreground/60 focus:outline-none focus:border-primary leading-relaxed"
        />

        <div className="p-3.5 rounded-xl bg-muted/20 border border-border/60 flex items-center justify-between text-xs font-serif text-muted-foreground">
          <span>💡 Viva AI will help format claims in Step 9 based on your description.</span>
          <button
            type="button"
            className="px-3 py-1 rounded-full bg-primary/10 border border-primary/30 text-primary font-sans text-[11px] tracking-wider uppercase hover:bg-primary/20"
          >
            ✨ Polish Writing
          </button>
        </div>
      </div>
    </div>
  )
}
