"use client"

import { useState } from "react"
import { PostPropertyFormData, PropertyClaim } from "@/lib/post-property-types"

interface Step9Props {
  data: PostPropertyFormData
  onChange: (updates: Partial<PostPropertyFormData>) => void
}

export function Step9Claims({ data, onChange }: Step9Props) {
  const [newTitle, setNewTitle] = useState("")
  const [newText, setNewText] = useState("")
  const [newCategory, setNewCategory] = useState<PropertyClaim["category"]>("water")

  // Simulated AI parser detection from description text
  const detectedClaims: PropertyClaim[] = [
    {
      id: "ai-1",
      category: "water",
      title: "Water Backup System",
      claimedText: "2000L backup water tank installed",
      isAiDetected: true,
    },
    {
      id: "ai-2",
      category: "internet",
      title: "Dedicated Fiber",
      claimedText: "Dedicated Ethio Telecom fiber optic line",
      isAiDetected: true,
    },
    {
      id: "ai-3",
      category: "parking",
      title: "Underground Parking",
      claimedText: "1 underground secure parking spot with automated gate",
      isAiDetected: true,
    },
  ]

  function addClaim() {
    if (!newTitle || !newText) return
    const claim: PropertyClaim = {
      id: `c-${Date.now()}`,
      category: newCategory,
      title: newTitle,
      claimedText: newText,
    }
    onChange({ claims: [...data.claims, claim] })
    setNewTitle("")
    setNewText("")
  }

  function confirmAiClaim(claim: PropertyClaim) {
    if (data.claims.some((c) => c.title === claim.title)) return
    onChange({ claims: [...data.claims, { ...claim, isAiDetected: false }] })
  }

  function removeClaim(id: string) {
    onChange({ claims: data.claims.filter((c) => c.id !== id) })
  }

  return (
    <div className="space-y-6">
      <div>
        <span className="text-label-caps text-[10px] text-primary tracking-widest block mb-1">
          Step 9 of 12 — Promises & Claims
        </span>
        <h2 className="font-sans font-semibold text-2xl text-foreground tracking-wide">
          What are you promising?
        </h2>
        <p className="font-serif text-xs text-muted-foreground mt-1">
          Explicit promises create property audit records that will later be cross-checked with tenant reviews.
        </p>
      </div>

      {/* AI Description Extraction Card */}
      <div className="p-4 rounded-xl bg-card border border-primary/40 space-y-3">
        <div className="flex items-center gap-2 text-xs font-sans text-primary">
          <span>✨</span>
          <span className="font-semibold uppercase tracking-wider">AI Detected Claims from Description</span>
        </div>
        <div className="space-y-2">
          {detectedClaims.map((claim) => {
            const isAdded = data.claims.some((c) => c.title === claim.title)
            return (
              <div key={claim.id} className="p-2.5 rounded-lg bg-background border border-border/60 flex items-center justify-between gap-3 text-xs font-serif">
                <div>
                  <strong className="font-sans text-foreground">{claim.title}:</strong> &quot;{claim.claimedText}&quot;
                </div>
                <button
                  type="button"
                  onClick={() => confirmAiClaim(claim)}
                  disabled={isAdded}
                  className="px-3 py-1 rounded-full bg-primary/10 border border-primary/30 text-primary font-sans text-[10px] tracking-wider uppercase hover:bg-primary/20 disabled:opacity-50"
                >
                  {isAdded ? "✓ Added" : "+ Confirm Claim"}
                </button>
              </div>
            )
          })}
        </div>
      </div>

      {/* Active Claims List */}
      <div className="space-y-3">
        <h3 className="font-sans font-semibold text-sm text-foreground">
          Active Listing Claims ({data.claims.length})
        </h3>
        <div className="space-y-2">
          {data.claims.map((claim) => (
            <div key={claim.id} className="p-3.5 rounded-xl bg-muted/20 border border-border/60 flex items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-sans font-semibold text-xs text-foreground">{claim.title}</span>
                  <span className="text-label-caps text-[9px] px-2 py-0.5 rounded bg-background border border-border text-primary">
                    {claim.category}
                  </span>
                </div>
                <p className="font-serif text-xs text-muted-foreground mt-0.5">&quot;{claim.claimedText}&quot;</p>
              </div>
              <button
                type="button"
                onClick={() => removeClaim(claim.id)}
                className="text-xs text-muted-foreground hover:text-destructive"
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Add Custom Claim */}
      <div className="p-4 rounded-xl bg-card border border-border/80 space-y-3">
        <h4 className="font-sans font-semibold text-xs tracking-wider uppercase text-foreground">
          + Add Custom Claim
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          <select
            value={newCategory}
            onChange={(e) => setNewCategory(e.target.value as PropertyClaim["category"])}
            className="px-3 py-2 rounded-lg bg-background border border-border text-xs text-foreground"
          >
            <option value="water">Water</option>
            <option value="internet">Internet</option>
            <option value="parking">Parking</option>
            <option value="distance">Distance / Access</option>
            <option value="electricity">Electricity</option>
            <option value="other">Other</option>
          </select>
          <input
            type="text"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            placeholder="Claim Title (e.g. Generator)"
            className="px-3 py-2 rounded-lg bg-background border border-border text-xs text-foreground"
          />
          <input
            type="text"
            value={newText}
            onChange={(e) => setNewText(e.target.value)}
            placeholder="Claimed Detail..."
            className="px-3 py-2 rounded-lg bg-background border border-border text-xs text-foreground"
          />
        </div>
        <button
          type="button"
          onClick={addClaim}
          className="px-4 py-2 rounded-full bg-primary text-primary-foreground font-sans text-xs uppercase tracking-wider"
        >
          Add Promise
        </button>
      </div>
    </div>
  )
}
