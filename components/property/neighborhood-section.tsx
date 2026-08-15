interface NeighborhoodSectionProps {
  neighborhood: {
    area: string
    city: string
    nearbyServices: {
      name: string
      distance: string
      iconType: "road" | "shop" | "hospital"
    }[]
  }
}

export function NeighborhoodSection({ neighborhood }: NeighborhoodSectionProps) {
  return (
    <section className="p-5 rounded-2xl bg-card border border-border/80 space-y-4 shadow-architectural">
      <div>
        <span className="text-label-caps text-[10px] text-primary tracking-widest block mb-1">
          Location Context
        </span>
        <h3 className="font-sans font-semibold text-lg text-foreground tracking-wide">
          {neighborhood.area}, {neighborhood.city}
        </h3>
      </div>

      {/* Map placeholder */}
      <div className="relative aspect-[21/9] w-full rounded-xl bg-muted overflow-hidden border border-border/60 flex items-center justify-center">
        <div className="absolute inset-0 bg-[radial-gradient(#c9a84c_1px,transparent_1px)] [background-size:16px_16px] opacity-20" />
        <div className="relative z-10 text-center space-y-1">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-background/80 border border-primary/40 text-xs font-sans uppercase tracking-wider text-primary">
            📍 Interactive Map Preview
          </div>
          <p className="font-serif text-xs text-muted-foreground">Exact GPS Verified by Viva In-Person Audit</p>
        </div>
      </div>

      {/* Nearby Services */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
        {neighborhood.nearbyServices.map((service, idx) => (
          <div key={idx} className="p-3 rounded-xl bg-muted/20 border border-border/40 space-y-1">
            <div className="font-sans font-semibold text-xs text-foreground">{service.name}</div>
            <div className="font-serif text-xs text-primary/90">{service.distance}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
