interface TrustOverviewProps {
  trustDimensions: {
    overall: number
    listingAccuracy: number
    propertyCondition: number
    utilities: number
    amenities: number
    locationAccuracy: number
  }
}

export function TrustOverview({ trustDimensions }: TrustOverviewProps) {
  const dimensions = [
    { label: "Listing Accuracy", score: trustDimensions.listingAccuracy },
    { label: "Property Condition", score: trustDimensions.propertyCondition },
    { label: "Utilities (Water/Power)", score: trustDimensions.utilities },
    { label: "Amenities & Features", score: trustDimensions.amenities },
    { label: "Location Accuracy", score: trustDimensions.locationAccuracy },
  ]

  return (
    <section className="p-5 rounded-2xl bg-card border border-border/80 space-y-4 shadow-architectural">
      <div className="flex items-center justify-between">
        <div>
          <span className="text-label-caps text-[10px] text-primary tracking-widest block mb-1">
            Integrity Index
          </span>
          <h3 className="font-sans font-semibold text-lg text-foreground tracking-wide">
            Trust Overview
          </h3>
        </div>
        <div className="text-right">
          <div className="font-sans font-bold text-2xl text-gold-gradient">
            {trustDimensions.overall}
          </div>
          <div className="text-label-caps text-[9px] text-muted-foreground tracking-wider uppercase">
            Overall Score
          </div>
        </div>
      </div>

      <p className="font-serif text-xs text-muted-foreground">
        Scores are calculated from physical audits, document cross-referencing, and verified occupant reports.
      </p>

      <div className="space-y-3 pt-2">
        {dimensions.map((dim) => (
          <div key={dim.label} className="space-y-1">
            <div className="flex items-center justify-between text-xs font-sans">
              <span className="text-foreground tracking-wide">{dim.label}</span>
              <span className="text-primary font-semibold">{dim.score}%</span>
            </div>
            <div className="h-1.5 w-full rounded-full bg-muted/60 overflow-hidden">
              <div
                className="h-full bg-gold-gradient rounded-full transition-all duration-500"
                style={{ width: `${dim.score}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
