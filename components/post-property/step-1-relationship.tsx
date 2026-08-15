"use client"

import { PostPropertyFormData, ListingRelationship } from "@/lib/post-property-types"
import { cn } from "@/lib/utils"

interface Step1Props {
  data: PostPropertyFormData
  onChange: (updates: Partial<PostPropertyFormData>) => void
}

export function Step1Relationship({ data, onChange }: Step1Props) {
  const options: {
    id: ListingRelationship
    title: string
    description: string
    badge: string
  }[] = [
    {
      id: "homeowner",
      title: "I'm the Homeowner",
      description: "You own this property and are listing directly to tenants or buyers.",
      badge: "Direct Owner",
    },
    {
      id: "behalf_homeowner",
      title: "Posting on Behalf of Homeowner",
      description: "You are a family member, representative, or property manager.",
      badge: "Representative",
    },
    {
      id: "verified_agent",
      title: "I'm a Verified Agent / Broker",
      description: "You are a licensed agent listing on behalf of your agency or client.",
      badge: "Verified Broker",
    },
  ]

  return (
    <div className="space-y-6">
      <div>
        <span className="text-label-caps text-[10px] text-primary tracking-widest block mb-1">
          Step 1 of 12 — Relationship
        </span>
        <h2 className="font-sans font-semibold text-2xl text-foreground tracking-wide">
          How are you listing this property?
        </h2>
        <p className="font-serif text-sm text-muted-foreground mt-1">
          This establishes transparency and will be displayed publicly on the property page.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {options.map((opt) => {
          const isSelected = data.relationship === opt.id
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => onChange({ relationship: opt.id })}
              className={cn(
                "p-5 rounded-2xl border text-left transition-all space-y-3 relative flex flex-col justify-between",
                isSelected
                  ? "bg-primary/10 border-primary shadow-gold-glow"
                  : "bg-card border-border/80 hover:border-primary/40"
              )}
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-label-caps text-[9px] px-2.5 py-1 rounded-full bg-background border border-border/60 text-primary">
                    {opt.badge}
                  </span>
                  <div
                    className={cn(
                      "size-5 rounded-full border flex items-center justify-center text-xs font-bold",
                      isSelected ? "border-primary bg-primary text-primary-foreground" : "border-border"
                    )}
                  >
                    {isSelected && "✓"}
                  </div>
                </div>
                <h3 className="font-sans font-semibold text-base text-foreground">{opt.title}</h3>
                <p className="font-serif text-xs text-muted-foreground leading-relaxed">{opt.description}</p>
              </div>
            </button>
          )
        })}
      </div>

      {/* Agent backing option if homeowner */}
      {data.relationship === "homeowner" && (
        <div className="p-4 rounded-xl bg-card border border-border/80 space-y-3 animate-in fade-in duration-200">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-sans font-semibold text-sm text-foreground">
                Would you like a Verified Agent to back your property?
              </h4>
              <p className="font-serif text-xs text-muted-foreground mt-0.5">
                Agent backing boosts trust score and allows agents to assist with viewing management.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onChange({ agentBackingRequested: !data.agentBackingRequested })}
              className={cn(
                "px-4 py-2 rounded-full text-xs font-sans tracking-wider uppercase transition-all border",
                data.agentBackingRequested
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-background border-border text-foreground hover:border-primary/40"
              )}
            >
              {data.agentBackingRequested ? "✓ Agent Backing Requested" : "+ Request Agent Backing"}
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
