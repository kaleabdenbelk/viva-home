import { PropertyCard, PropertyPost } from "@/components/feed/property-card"

interface SimilarHomesProps {
  properties: PropertyPost[]
}

export function SimilarHomes({ properties }: SimilarHomesProps) {
  if (properties.length === 0) return null

  return (
    <section className="space-y-4 pt-4 border-t border-border/60">
      <div>
        <span className="text-label-caps text-[10px] text-primary tracking-widest block mb-1">
          Recommendations
        </span>
        <h3 className="font-sans font-semibold text-xl text-foreground tracking-wide">
          You might also like
        </h3>
        <p className="font-serif text-xs text-muted-foreground mt-0.5">
          Curated properties in similar locations with high trust ratings.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {properties.map((post) => (
          <PropertyCard key={post.id} post={post} />
        ))}
      </div>
    </section>
  )
}
