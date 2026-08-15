import { FeedHeader } from "@/components/feed/header"
import { SearchFilterBar } from "@/components/feed/search-filter-bar"
import { PropertyCard, type PropertyPost } from "@/components/feed/property-card"

const SAMPLE_POSTS: PropertyPost[] = [
  {
    id: "bole-atlas-luxury-apt-842",
    poster: {
      name: "Dawit Bekele",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=250&q=80",
      isVerified: true,
      rating: 4.9,
      reviewsCount: 48,
      role: "Verified Agent",
    },
    timestamp: "2d ago",
    images: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
    ],
    verifiedBadge: "Location & Photos Verified",
    price: "35,000 ETB",
    priceLabel: "/ month",
    title: "Modern 2 Bedroom Apartment — Bole, Near Atlas",
    location: "Addis Ababa",
    specs: {
      beds: 2,
      baths: 2,
      area: 120,
      features: ["Dedicated Parking", "2000L Water Tank"],
    },
    trustScore: 92,
    claimsVerifiedCount: 8,
    description:
      "Quiet 3rd-floor apartment with reliable backup water system, fiber internet connection, and 24/7 security guard. Walking distance to Atlas hotels and top restaurants.",
    likesCount: 142,
  },
  {
    id: "post-2",
    poster: {
      name: "Tigist Alemu",
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=250&q=80",
      isVerified: true,
      rating: 5.0,
      reviewsCount: 19,
      role: "Posted by Homeowner",
    },
    timestamp: "4d ago",
    images: [
      "https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600573472550-8090b5e0745e?auto=format&fit=crop&w=1200&q=80",
    ],
    verifiedBadge: "GPS & Photos Verified",
    price: "18,500,000 ETB",
    title: "Luxury Duplex Townhouse — Kazanchis",
    location: "Addis Ababa",
    specs: {
      beds: 3,
      baths: 3,
      area: 210,
      features: ["Private Garden", "Backup Generator"],
    },
    trustScore: 96,
    claimsVerifiedCount: 11,
    description:
      "Beautiful multi-level home with high-end fixtures, private garden patio, and full solar-ready electric setup in the heart of Kazanchis business district.",
    likesCount: 289,
  },
  {
    id: "post-3",
    poster: {
      name: "Samuel Tadesse",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=250&q=80",
      isVerified: true,
      rating: 4.7,
      reviewsCount: 63,
      role: "Verified Agent",
    },
    timestamp: "1w ago",
    images: [
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1200&q=80",
    ],
    verifiedBadge: "Location & Photos Verified",
    price: "22,000 ETB",
    priceLabel: "/ month",
    title: "Spacious Studio with Rooftop Access — Sarbet",
    location: "Addis Ababa",
    specs: {
      beds: 1,
      baths: 1,
      area: 68,
      features: ["Rooftop Access", "Fiber Internet"],
    },
    trustScore: 88,
    claimsVerifiedCount: 5,
    description:
      "Bright studio apartment on the 6th floor with panoramic city views, dedicated rooftop terrace access, and high-speed fiber internet pre-installed.",
    likesCount: 97,
  },
]

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background text-foreground pb-20 md:pb-12">
      <FeedHeader />

      <main className="max-w-7xl mx-auto px-4 sm:px-6">
        <SearchFilterBar />

        {/* Section divider */}
        <div className="w-full max-w-2xl mx-auto mt-6 mb-4 flex items-center gap-4">
          <div className="flex-1 h-px bg-border/60" />
          <span className="text-label-caps text-[10px] text-muted-foreground tracking-widest">
            Latest Properties
          </span>
          <div className="flex-1 h-px bg-border/60" />
        </div>

        {/* Continuous Feed */}
        <section className="w-full max-w-[720px] mx-auto space-y-6 pb-10">
          {SAMPLE_POSTS.map((post) => (
            <PropertyCard key={post.id} post={post} />
          ))}
        </section>
      </main>
    </div>
  )
}
