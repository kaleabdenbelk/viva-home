import { Button } from "@/components/ui/button"

interface PropertyHeroInfoProps {
  title: string
  location: string
  price: string
  priceLabel?: string
  specs: {
    beds: number
    baths: number
    area: number
    features: string[]
  }
}

export function PropertyHeroInfo({
  title,
  location,
  price,
  priceLabel,
  specs,
}: PropertyHeroInfoProps) {
  return (
    <div className="space-y-4 pt-2">
      {/* Title & Location */}
      <div className="space-y-1.5">
        <div className="flex items-center gap-1.5 text-xs text-primary font-sans tracking-widest uppercase">
          <svg xmlns="http://www.w3.org/2000/svg" className="size-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
          </svg>
          <span>{location}</span>
        </div>
        <h1 className="font-sans font-semibold text-2xl md:text-3xl text-foreground tracking-wide leading-tight">
          {title}
        </h1>
      </div>

      {/* Price & Primary CTA */}
      <div className="flex flex-wrap items-center justify-between gap-4 py-3 border-y border-border/60">
        <div>
          <span className="text-gold-gradient font-sans font-bold text-3xl tracking-tight">
            {price}
          </span>
          {priceLabel && (
            <span className="font-serif text-sm text-muted-foreground ml-1.5">{priceLabel}</span>
          )}
        </div>

        <div className="flex items-center gap-3">
          <Button
            size="lg"
            className="rounded-full font-sans tracking-widest uppercase text-xs px-8 shadow-gold-glow bg-primary text-primary-foreground hover:bg-secondary transition-colors"
          >
            Request Viewing
          </Button>
        </div>
      </div>

      {/* Specs bar */}
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-sans tracking-wider text-muted-foreground uppercase pt-1">
        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-card border border-border/60">
          <span className="text-foreground font-semibold">{specs.beds}</span> Bedrooms
        </div>
        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-card border border-border/60">
          <span className="text-foreground font-semibold">{specs.baths}</span> Bathrooms
        </div>
        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-card border border-border/60">
          <span className="text-foreground font-semibold">{specs.area}</span> m²
        </div>
        {specs.features.map((feat) => (
          <div key={feat} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-card border border-border/60 text-primary/90">
            ✓ {feat}
          </div>
        ))}
      </div>
    </div>
  )
}
