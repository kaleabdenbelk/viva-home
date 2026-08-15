"use client"

import { useState } from "react"
import { ClaimItem } from "@/lib/property-data"
import { cn } from "@/lib/utils"

interface PropertyClaimsProps {
  claims: ClaimItem[]
}

export function PropertyClaims({ claims }: PropertyClaimsProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null)

  function toggleExpand(id: string) {
    setExpandedId((prev) => (prev === id ? null : id))
  }

  return (
    <section className="p-5 rounded-2xl bg-card border border-border/80 space-y-4 shadow-architectural">
      <div>
        <span className="text-label-caps text-[10px] text-primary tracking-widest block mb-1">
          Promised Features
        </span>
        <h3 className="font-sans font-semibold text-lg text-foreground tracking-wide">
          What was promised
        </h3>
        <p className="font-serif text-xs text-muted-foreground mt-0.5">
          Key claims made by the agent/owner and their verification status. Tap any claim to inspect evidence.
        </p>
      </div>

      <div className="space-y-2.5 pt-1">
        {claims.map((claim) => {
          const isExpanded = expandedId === claim.id
          return (
            <div
              key={claim.id}
              className="rounded-xl border border-border/60 bg-muted/30 overflow-hidden transition-all"
            >
              {/* Row Header */}
              <button
                type="button"
                onClick={() => toggleExpand(claim.id)}
                className="w-full p-3.5 flex items-center justify-between gap-3 text-left hover:bg-muted/50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="size-8 rounded-lg bg-background border border-border flex items-center justify-center text-primary text-xs font-bold shrink-0">
                    {claim.category[0].toUpperCase()}
                  </div>
                  <div>
                    <h4 className="font-sans font-semibold text-sm text-foreground">
                      {claim.title}
                    </h4>
                    <p className="font-serif text-xs text-muted-foreground line-clamp-1">
                      &quot;{claim.claimedText}&quot;
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <StatusBadge status={claim.status} />
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className={cn(
                      "size-4 text-muted-foreground transition-transform duration-200",
                      isExpanded && "rotate-180 text-primary"
                    )}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
                  </svg>
                </div>
              </button>

              {/* Accordion Content */}
              {isExpanded && (
                <div className="p-4 pt-2 border-t border-border/40 bg-background/50 space-y-3 font-serif text-xs text-foreground/90 animate-in fade-in duration-200">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-muted-foreground">
                    <div>
                      <span className="text-label-caps text-[9px] text-primary block">Claimant</span>
                      <span className="text-foreground font-sans text-xs">{claim.madeBy}</span>
                    </div>
                    <div>
                      <span className="text-label-caps text-[9px] text-primary block">Date & Source</span>
                      <span className="text-foreground">{claim.madeAt} ({claim.source})</span>
                    </div>
                  </div>

                  {claim.verificationNote && (
                    <div className="p-3 rounded-lg bg-card border border-border/60">
                      <span className="text-label-caps text-[9px] text-primary block mb-1">Viva Verification Detail</span>
                      <p className="text-foreground">{claim.verificationNote}</p>
                    </div>
                  )}

                  <div className="flex items-center justify-between text-muted-foreground text-[11px] font-sans uppercase tracking-wider pt-1">
                    <span>{claim.evidenceCount} Supporting Evidence Files</span>
                    <span>{claim.experiencesCount} User Reviews Related</span>
                  </div>
                </div>
              )}
            </div>
          )
        })}
      </div>
    </section>
  )
}

function StatusBadge({ status }: { status: ClaimItem["status"] }) {
  if (status === "verified") {
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-primary/10 border border-primary/40 text-[10px] font-sans tracking-wider uppercase text-primary">
        ✓ Verified
      </span>
    )
  }
  if (status === "mixed") {
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/40 text-[10px] font-sans tracking-wider uppercase text-amber-400">
        ⚠ Mixed
      </span>
    )
  }
  return (
    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-destructive/10 border border-destructive/40 text-[10px] font-sans tracking-wider uppercase text-destructive">
      ✗ Disputed
    </span>
  )
}
