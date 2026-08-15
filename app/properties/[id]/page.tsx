import { MOCK_PROPERTY_DETAILS } from "@/lib/property-data"
import { FeedHeader } from "@/components/feed/header"
import { PropertyGallery } from "@/components/property/property-gallery"
import { PropertyHeroInfo } from "@/components/property/property-hero-info"
import { PosterIdentity } from "@/components/property/poster-identity"
import { MatchScore } from "@/components/property/match-score"
import { PropertyClaims } from "@/components/property/property-claims"
import { VivaVerification } from "@/components/property/viva-verification"
import { TrustOverview } from "@/components/property/trust-overview"
import { UserExperiences } from "@/components/property/user-experiences"
import { PropertyTimeline } from "@/components/property/property-timeline"
import { AgentProfileCard } from "@/components/property/agent-profile-card"
import { AgentListings } from "@/components/property/agent-listings"
import { NeighborhoodSection } from "@/components/property/neighborhood-section"
import { SimilarHomes } from "@/components/property/similar-homes"
import { StickyActionBar } from "@/components/property/sticky-action-bar"

export default async function PropertyDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const property = {
    ...MOCK_PROPERTY_DETAILS,
    id: id || "bole-atlas-luxury-apt-842",
  }

  return (
    <div className="min-h-screen bg-background text-foreground pb-24 md:pb-16">
      <FeedHeader />

      {/* 1. Full-Width Property Gallery */}
      <div className="w-full">
        <PropertyGallery
          images={property.images}
          verifiedBadge={property.verifiedBadge}
          title={property.title}
        />
      </div>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 pt-6 space-y-6">
        {/* 2. Hero Info & Basic Specs */}
        <PropertyHeroInfo
          title={property.title}
          location={property.location}
          price={property.price}
          priceLabel={property.priceLabel}
          specs={property.specs}
        />

        {/* 3. Poster / Agent Identity */}
        <PosterIdentity
          poster={property.poster}
          trustScore={property.trustScore}
        />

        {/* 4. Personalised Match */}
        <MatchScore matchScore={property.matchScore} />

        {/* 5. What Was Promised (Claims) */}
        <PropertyClaims claims={property.claims} />

        {/* 6. What Viva Verified */}
        <VivaVerification verifications={property.verifications} />

        {/* 7. Trust Overview & Metrics */}
        <TrustOverview trustDimensions={property.trustDimensions} />

        {/* 8. Real User Experiences */}
        <UserExperiences experiences={property.experiences} />

        {/* 9. Property Timeline */}
        <PropertyTimeline timeline={property.timeline} />

        {/* 10. Agent Profile Section */}
        <AgentProfileCard agent={property.agentDetails} />

        {/* 11. More Properties From This Agent */}
        <AgentListings
          agentName={property.agentDetails.name}
          properties={property.similarProperties}
        />

        {/* 12. Neighborhood Context */}
        <NeighborhoodSection neighborhood={property.neighborhood} />

        {/* 13. Similar Homes Recommendation */}
        <SimilarHomes properties={property.similarProperties} />
      </main>

      {/* 14. Desktop Sticky Action Bar */}
      <StickyActionBar
        title={property.title}
        price={property.price}
        priceLabel={property.priceLabel}
      />
    </div>
  )
}
