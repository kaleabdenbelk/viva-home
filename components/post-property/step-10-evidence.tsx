"use client"

import { PostPropertyFormData } from "@/lib/post-property-types"

interface Step10Props {
  data: PostPropertyFormData
  onChange: (updates: Partial<PostPropertyFormData>) => void
}

export function Step10Evidence({ data, onChange }: Step10Props) {
  function attachSampleEvidence(claimId: string) {
    const newEvidence = {
      claimId,
      documentType: "photo" as const,
      fileName: "verified_photo_upload.jpg",
      fileUrl: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=300&q=80",
      status: "attached" as const,
    }
    onChange({ evidences: [...data.evidences, newEvidence] })
  }

  return (
    <div className="space-y-6">
      <div>
        <span className="text-label-caps text-[10px] text-primary tracking-widest block mb-1">
          Step 10 of 12 — Verification Evidence
        </span>
        <h2 className="font-sans font-semibold text-2xl text-foreground tracking-wide">
          Attach Evidence & Supporting Documents
        </h2>
        <p className="font-serif text-xs text-muted-foreground mt-1">
          Attaching photos, title deeds, or speedtest screenshots helps Viva assign verified status to your claims.
        </p>
      </div>

      <div className="space-y-4">
        {data.claims.map((claim) => {
          const evidence = data.evidences.find((e) => e.claimId === claim.id)
          return (
            <div key={claim.id} className="p-4 rounded-xl bg-card border border-border/80 space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-sans font-semibold text-sm text-foreground">{claim.title}</h4>
                  <p className="font-serif text-xs text-muted-foreground">&quot;{claim.claimedText}&quot;</p>
                </div>
                {evidence ? (
                  <span className="px-2.5 py-1 rounded-full bg-primary/10 border border-primary/30 text-primary font-sans text-[10px] uppercase tracking-wider">
                    ✓ {evidence.fileName} Attached
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={() => attachSampleEvidence(claim.id)}
                    className="px-3 py-1.5 rounded-full bg-background border border-border text-xs font-sans text-foreground hover:border-primary/40"
                  >
                    + Attach Evidence
                  </button>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
