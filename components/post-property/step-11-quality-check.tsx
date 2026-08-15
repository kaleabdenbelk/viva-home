"use client"

import { PostPropertyFormData } from "@/lib/post-property-types"

interface Step11Props {
  data: PostPropertyFormData
}

export function Step11QualityCheck({ data }: Step11Props) {
  const checks = [
    { label: "Photos", status: data.images.length >= 3, note: `${data.images.length} photos uploaded` },
    { label: "Location", status: !!data.addressSearch, note: `${data.subCity}, ${data.city}` },
    { label: "Price & Fees", status: !!data.price, note: `${data.price} ETB` },
    { label: "Property Details", status: !!data.title, note: `${data.bedrooms} Bed, ${data.bathrooms} Bath` },
    { label: "Description", status: data.description.length > 20, note: `${data.description.length} chars` },
    { label: "Structured Claims", status: data.claims.length > 0, note: `${data.claims.length} claims defined` },
    { label: "Evidence Attached", status: data.evidences.length > 0, note: `${data.evidences.length} files attached` },
  ]

  const passedCount = checks.filter((c) => c.status).length
  const scorePercent = Math.round((passedCount / checks.length) * 100)

  return (
    <div className="space-y-6">
      <div>
        <span className="text-label-caps text-[10px] text-primary tracking-widest block mb-1">
          Step 11 of 12 — Listing Quality Check
        </span>
        <h2 className="font-sans font-semibold text-2xl text-foreground tracking-wide">
          Quality Score Audit Summary
        </h2>
      </div>

      {/* Audit Banner */}
      <div className="p-5 rounded-2xl bg-card border border-border/80 flex items-center justify-between gap-4">
        <div>
          <span className="text-label-caps text-[10px] text-primary tracking-widest block mb-0.5">
            Listing Health
          </span>
          <h3 className="font-sans font-bold text-xl text-foreground">
            {scorePercent >= 80 ? "High Quality Listing" : "Good Start"}
          </h3>
          <p className="font-serif text-xs text-muted-foreground mt-0.5">
            Well-detailed listings receive priority placement in discovery feeds.
          </p>
        </div>

        <div className="text-right shrink-0">
          <div className="font-sans font-bold text-3xl text-gold-gradient">{scorePercent}%</div>
          <div className="text-[10px] font-sans uppercase tracking-wider text-muted-foreground">Score</div>
        </div>
      </div>

      {/* Checks Checklist */}
      <div className="space-y-2">
        {checks.map((c) => (
          <div key={c.label} className="p-3.5 rounded-xl bg-card border border-border/60 flex items-center justify-between text-xs font-serif">
            <div className="flex items-center gap-2">
              <span className={c.status ? "text-primary font-bold" : "text-amber-400 font-bold"}>
                {c.status ? "✓" : "⚠"}
              </span>
              <span className="font-sans font-semibold text-foreground">{c.label}</span>
            </div>
            <span className="text-muted-foreground">{c.note}</span>
          </div>
        ))}
      </div>

      {/* Actionable recommendations */}
      <div className="p-4 rounded-xl bg-muted/20 border border-border/60 space-y-2 font-serif text-xs text-muted-foreground">
        <h4 className="font-sans font-semibold text-xs text-foreground uppercase tracking-wider">Recommendations</h4>
        <ul className="list-disc pl-4 space-y-1">
          <li>Adding a bathroom photo could improve your listing completeness score.</li>
          <li>Adding video walkthroughs boosts viewing conversion rates by 40%.</li>
        </ul>
      </div>
    </div>
  )
}
