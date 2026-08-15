"use client"

import { PostPropertyFormData } from "@/lib/post-property-types"
import { PropertyCard, PropertyPost } from "@/components/feed/property-card"
import { Button } from "@/components/ui/button"

interface Step12Props {
  data: PostPropertyFormData
  onPublish: () => void
}

export function Step12Preview({ data, onPublish }: Step12Props) {
  // Map form data to feed PropertyPost structure using real user inputs
  const previewImages =
    data.images.length > 0
      ? data.images.map((i) => i.url)
      : ["https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80"]

  const previewPost: PropertyPost = {
    id: "preview-property",
    poster: {
      name: "Your Listing Account",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=250&q=80",
      isVerified: true,
      rating: 5.0,
      reviewsCount: 1,
      role: "Verified Agent",
    },
    timestamp: "Just now",
    images: previewImages,
    verifiedBadge: data.isExactLocationPublic ? "Location & Photos Verified" : "Approximate Location Verified",
    price: `${data.price || "0"} ETB`,
    priceLabel: data.offering === "rent" ? `/${data.paymentFrequency?.toLowerCase() || "month"}` : "",
    title: data.title || "Untitled Property",
    location: `${data.subCity || "Bole"}, ${data.city || "Addis Ababa"}`,
    specs: {
      beds: data.bedrooms,
      baths: data.bathrooms,
      area: data.areaSqM,
      features: [...data.interiorFeatures, ...data.utilities].slice(0, 3),
    },
    trustScore: Math.min(99, 70 + data.claims.length * 5 + data.evidences.length * 10),
    claimsVerifiedCount: data.claims.length,
    description: data.description || "No description provided.",
    likesCount: 0,
  }

  return (
    <div className="space-y-6">
      <div>
        <span className="text-label-caps text-[10px] text-primary tracking-widest block mb-1">
          Step 11 of 11 — Preview & Publish
        </span>
        <h2 className="font-sans font-semibold text-2xl text-foreground tracking-wide">
          Live Listing Preview
        </h2>
        <p className="font-serif text-xs text-muted-foreground mt-1">
          This is built dynamically from the exact data you entered in the previous steps.
        </p>
      </div>

      {/* Property Feed Card Preview */}
      <div className="max-w-xl mx-auto space-y-4">
        <PropertyCard post={previewPost} />

        {/* Live Claims Summary List */}
        <div className="p-4 rounded-xl bg-card border border-border/80 space-y-2 text-xs">
          <div className="font-sans font-semibold text-foreground tracking-wider uppercase text-[11px]">
            Promised Claims ({data.claims.length}):
          </div>
          {data.claims.length > 0 ? (
            <div className="space-y-1.5 font-serif text-muted-foreground">
              {data.claims.map((c) => (
                <div key={c.id} className="flex items-center justify-between border-b border-border/40 pb-1">
                  <span>• <strong className="text-foreground font-sans">{c.title}:</strong> &quot;{c.claimedText}&quot;</span>
                  <span className="text-[10px] uppercase font-sans text-primary">Active Claim</span>
                </div>
              ))}
            </div>
          ) : (
            <p className="font-serif text-muted-foreground italic">No specific claims added.</p>
          )}
        </div>
      </div>

      {/* Publish Action Button Container */}
      <div className="p-6 rounded-2xl bg-card border border-border/80 text-center space-y-3">
        <h3 className="font-sans font-semibold text-lg text-foreground">Ready to publish your listing?</h3>
        <p className="font-serif text-xs text-muted-foreground max-w-md mx-auto">
          By publishing, your property will immediately be listed on the Viva Homes discovery feed and sent for field verification.
        </p>
        <Button
          onClick={onPublish}
          size="lg"
          className="rounded-full font-sans tracking-widest uppercase text-xs px-10 shadow-gold-glow bg-primary text-primary-foreground hover:bg-secondary transition-colors"
        >
          🚀 Publish Property Now
        </Button>
      </div>
    </div>
  )
}
