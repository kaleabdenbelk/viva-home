import Image from "next/image"
import { AgentDetails } from "@/lib/property-data"
import { Button } from "@/components/ui/button"

interface AgentProfileCardProps {
  agent: AgentDetails
}

export function AgentProfileCard({ agent }: AgentProfileCardProps) {
  const metrics = [
    { label: "Listing Accuracy", score: agent.metrics.listingAccuracy },
    { label: "Price Transparency", score: agent.metrics.priceTransparency },
    { label: "Communication Speed", score: agent.metrics.communication },
    { label: "Contract Reliability", score: agent.metrics.reliability },
  ]

  return (
    <section id="agent-profile" className="p-6 rounded-2xl bg-card border border-border/80 space-y-5 shadow-architectural">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="relative size-16 rounded-full bg-muted overflow-hidden border-2 border-primary/60 shrink-0">
            <Image src={agent.avatar} alt={agent.name} fill className="object-cover" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-sans font-bold text-lg text-foreground tracking-wide">{agent.name}</h3>
              <span className="text-label-caps text-[9px] px-2 py-0.5 rounded-full bg-primary/10 border border-primary/30 text-primary">
                {agent.role}
              </span>
            </div>
            <p className="font-serif text-xs text-muted-foreground mt-0.5 max-w-md">{agent.bio}</p>
          </div>
        </div>

        <div className="text-right">
          <div className="font-sans font-bold text-2xl text-gold-gradient">Trust {agent.trustScore}</div>
          <div className="text-label-caps text-[9px] text-muted-foreground uppercase">{agent.verifiedTransactions} Verified Transactions</div>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 border-t border-border/50 text-center">
        {metrics.map((m) => (
          <div key={m.label} className="p-2.5 rounded-xl bg-muted/20 border border-border/40">
            <div className="font-sans font-bold text-sm text-primary">{m.score}%</div>
            <div className="text-[10px] font-sans tracking-wider uppercase text-muted-foreground mt-0.5">{m.label}</div>
          </div>
        ))}
      </div>

      <div className="pt-1 flex justify-end">
        <Button variant="outline" size="sm" className="rounded-full font-sans text-xs tracking-widest uppercase border-border hover:border-primary">
          View Agent Profile & Portfolio →
        </Button>
      </div>
    </section>
  )
}
