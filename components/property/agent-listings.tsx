import { PropertyCard, PropertyPost } from "@/components/feed/property-card"

interface AgentListingsProps {
  agentName: string
  properties: PropertyPost[]
}

export function AgentListings({ agentName, properties }: AgentListingsProps) {
  if (properties.length === 0) return null

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <span className="text-label-caps text-[10px] text-primary tracking-widest block mb-1">
            Agent Portfolio
          </span>
          <h3 className="font-sans font-semibold text-lg text-foreground tracking-wide">
            More from {agentName}
          </h3>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {properties.map((post) => (
          <PropertyCard key={post.id} post={post} />
        ))}
      </div>
    </section>
  )
}
