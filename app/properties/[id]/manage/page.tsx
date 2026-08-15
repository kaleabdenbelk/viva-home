"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { FeedHeader } from "@/components/feed/header"
import { Button } from "@/components/ui/button"

export default function PropertyManagementPage() {
  const [listingStatus, setListingStatus] = useState<"live" | "paused" | "rented">("live")
  const [activeTab, setActiveTab] = useState<"overview" | "inquiries" | "viewings" | "trust">("overview")

  const propertyData = {
    id: "bole-atlas-luxury-apt-842",
    title: "Modern 2 Bedroom Apartment",
    location: "Bole, Addis Ababa",
    price: "35,000 ETB / month",
    coverImage: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80",
    trustScore: 92,
    trustBreakdown: {
      accuracy: 96,
      verification: 88,
      completeness: 94,
      verifiedExperiences: 18,
    },
    funnel: {
      views: 284,
      saves: 31,
      inquiries: 12,
      viewings: 5,
    },
    improvements: [
      { id: "1", title: "Add bathroom photos", action: "Add photos", type: "warning" },
      { id: "2", title: "Verify internet availability", action: "Verify", type: "warning" },
      { id: "3", title: "Location GPS pin verified", action: "Completed", type: "success" },
      { id: "4", title: "Price information complete", action: "Completed", type: "success" },
    ],
    inquiries: [
      { id: "inq-1", name: "Hana M.", topic: "Asked about parking space access", time: "2 hours ago", unread: true },
      { id: "inq-2", name: "Samuel K.", topic: "Requested a viewing slot for Saturday", time: "5 hours ago", unread: true },
      { id: "inq-3", name: "Meron T.", topic: "Asked about water tank capacity & generator", time: "Yesterday", unread: false },
    ],
    viewings: [
      {
        id: "view-1",
        name: "Hana M.",
        date: "Saturday, Aug 15",
        time: "3:00 PM",
        status: "pending",
      },
      {
        id: "view-2",
        name: "Dawit G.",
        date: "Sunday, Aug 16",
        time: "10:30 AM",
        status: "accepted",
      },
    ],
    residentExperiences: {
      accuracy: 94,
      waterReliability: 78,
      electricityReliability: 87,
      maintenance: 82,
      communication: 95,
      totalCount: 18,
      trendNote: "3 recent resident experiences mention minor water supply interruptions.",
    },
    activity: [
      { date: "Aug 14", event: "5 people saved your property listing" },
      { date: "Aug 13", event: "2 viewing requests received from Hana M. and Dawit G." },
      { date: "Aug 12", event: "In-person field GPS & photo audit completed by Viva team" },
      { date: "Aug 10", event: "Property published live on Viva Homes feed" },
    ],
    agentBacking: {
      name: "Dawit Bekele",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=250&q=80",
      isVerified: true,
      trustScore: 94,
      since: "Aug 10, 2026",
    },
  }

  return (
    <div className="min-h-screen bg-background text-foreground pb-24">
      <FeedHeader />

      {/* Sub-Navigation for Management Context */}
      <div className="border-b border-border/80 bg-card/60 backdrop-blur-md sticky top-16 z-30 px-4 sm:px-6 py-2.5">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-1 overflow-x-auto no-scrollbar text-xs font-sans uppercase tracking-wider">
            <span className="text-primary font-bold mr-2">My Viva</span>
            <span className="text-muted-foreground mr-2">/</span>
            {(["overview", "inquiries", "viewings", "trust"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-3 py-1 rounded-full transition-colors capitalize ${
                  activeTab === tab
                    ? "bg-primary text-primary-foreground font-semibold"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="hidden sm:flex items-center gap-2 text-[11px] font-sans text-muted-foreground">
            <span>Managing as <strong className="text-foreground">Homeowner / Agent</strong></span>
          </div>
        </div>
      </div>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 pt-6 space-y-8">
        {/* 1. PROPERTY HEADER CARD */}
        <section className="p-5 md:p-6 rounded-3xl bg-card border border-border/80 shadow-architectural space-y-5">
          <div className="flex flex-col md:flex-row gap-5 items-start md:items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="relative size-20 rounded-2xl overflow-hidden border border-border shrink-0">
                <Image src={propertyData.coverImage} alt={propertyData.title} fill className="object-cover" />
              </div>

              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-sans text-[10px] uppercase font-bold tracking-widest flex items-center gap-1.5">
                    <span className="size-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    {listingStatus === "live" ? "● LIVE" : listingStatus.toUpperCase()}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-primary/10 border border-primary/30 text-primary font-sans text-[10px] uppercase font-bold tracking-widest flex items-center gap-1">
                    🛡 Trust {propertyData.trustScore}
                  </span>
                </div>

                <h1 className="font-sans font-bold text-xl md:text-2xl text-foreground tracking-wide">
                  {propertyData.title}
                </h1>
                <p className="font-serif text-xs text-muted-foreground">
                  {propertyData.location} · <strong className="text-primary font-sans">{propertyData.price}</strong>
                </p>
              </div>
            </div>

            {/* Header Actions */}
            <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
              <Link href={`/properties/${propertyData.id}`} className="flex-1 md:flex-none">
                <button type="button" className="w-full px-4 py-2 rounded-full border border-border text-xs font-sans tracking-wider uppercase text-foreground hover:border-primary transition-all">
                  View Listing
                </button>
              </Link>

              <Link href="/properties/new" className="flex-1 md:flex-none">
                <button type="button" className="w-full px-4 py-2 rounded-full border border-primary/50 text-xs font-sans tracking-wider uppercase text-primary hover:bg-primary/10 transition-all">
                  Edit Property
                </button>
              </Link>

              <Button size="sm" className="rounded-full font-sans tracking-widest uppercase text-xs px-5 shadow-gold-glow bg-primary text-primary-foreground hover:bg-secondary">
                Share
              </Button>
            </div>
          </div>

          {/* Issue / Health Note Banner */}
          <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-serif flex items-center justify-between">
            <span>💡 Your property is live, but 2 recommended improvements could increase your listing quality & trust score.</span>
            <span className="font-sans text-[10px] uppercase tracking-wider font-bold">2 Tips</span>
          </div>
        </section>

        {/* 2. PERFORMANCE FUNNEL OVERVIEW */}
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="font-sans font-semibold text-lg text-foreground tracking-wide">
              Performance Funnel
            </h2>
            <span className="font-serif text-xs text-muted-foreground">Focus on conversion outcomes, not just views</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="p-4 rounded-2xl bg-card border border-border/80 space-y-1">
              <span className="text-label-caps text-[9px] text-muted-foreground tracking-wider block">1. Discovery Views</span>
              <div className="font-sans font-bold text-2xl text-foreground">{propertyData.funnel.views}</div>
              <span className="font-serif text-[10px] text-muted-foreground block">Searches & Feed cards</span>
            </div>

            <div className="p-4 rounded-2xl bg-card border border-border/80 space-y-1">
              <span className="text-label-caps text-[9px] text-muted-foreground tracking-wider block">2. Saves & Bookmarks</span>
              <div className="font-sans font-bold text-2xl text-primary">{propertyData.funnel.saves}</div>
              <span className="font-serif text-[10px] text-muted-foreground block">Interested buyers/renters</span>
            </div>

            <div className="p-4 rounded-2xl bg-card border border-border/80 space-y-1">
              <span className="text-label-caps text-[9px] text-muted-foreground tracking-wider block">3. Inquiries</span>
              <div className="font-sans font-bold text-2xl text-primary">{propertyData.funnel.inquiries}</div>
              <span className="font-serif text-[10px] text-muted-foreground block">Questions asked</span>
            </div>

            <div className="p-4 rounded-2xl bg-card border border-border/80 space-y-1 border-primary/40 bg-primary/5">
              <span className="text-label-caps text-[9px] text-primary tracking-wider block">4. Viewing Requests</span>
              <div className="font-sans font-bold text-2xl text-gold-gradient">{propertyData.funnel.viewings}</div>
              <span className="font-serif text-[10px] text-primary/80 block">Scheduled visits</span>
            </div>
          </div>
        </section>

        {/* 3. TWO COLUMN: PROPERTY TRUST & LISTING IMPROVEMENTS */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* PROPERTY TRUST BREAKDOWN */}
          <section className="p-6 rounded-3xl bg-card border border-border/80 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-label-caps text-[10px] text-primary tracking-widest block mb-0.5">Verified Data</span>
                <h3 className="font-sans font-bold text-lg text-foreground">Property Trust Index</h3>
              </div>
              <div className="text-right">
                <span className="font-sans font-bold text-3xl text-gold-gradient">{propertyData.trustScore}</span>
                <span className="text-[10px] font-sans text-muted-foreground block uppercase">Overall Rating</span>
              </div>
            </div>

            <div className="space-y-3 font-serif text-xs">
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-foreground">Listing Accuracy</span>
                  <span className="font-sans font-semibold text-primary">{propertyData.trustBreakdown.accuracy}%</span>
                </div>
                <div className="h-1.5 w-full bg-muted rounded-full overflow-hidden">
                  <div className="h-full bg-primary rounded-full" style={{ width: `${propertyData.trustBreakdown.accuracy}%` }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-foreground">In-Person Verification</span>
                  <span className="font-sans font-semibold text-primary">{propertyData.trustBreakdown.verification}%</span>
                </div>
                <div className="h-1.5 w-full bg-muted rounded-full overflow-hidden">
                  <div className="h-full bg-primary rounded-full" style={{ width: `${propertyData.trustBreakdown.verification}%` }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-foreground">Information Completeness</span>
                  <span className="font-sans font-semibold text-primary">{propertyData.trustBreakdown.completeness}%</span>
                </div>
                <div className="h-1.5 w-full bg-muted rounded-full overflow-hidden">
                  <div className="h-full bg-primary rounded-full" style={{ width: `${propertyData.trustBreakdown.completeness}%` }} />
                </div>
              </div>

              <div className="pt-2 text-muted-foreground flex items-center justify-between text-[11px]">
                <span>Backed by {propertyData.trustBreakdown.verifiedExperiences} verified resident experiences</span>
                <span className="text-primary font-sans uppercase text-[9px]">Verified Audit</span>
              </div>
            </div>
          </section>

          {/* LISTING IMPROVEMENTS */}
          <section className="p-6 rounded-3xl bg-card border border-border/80 space-y-4">
            <div>
              <span className="text-label-caps text-[10px] text-primary tracking-widest block mb-0.5">Recommendations</span>
              <h3 className="font-sans font-bold text-lg text-foreground">Improve Your Listing</h3>
            </div>

            <div className="space-y-2.5">
              {propertyData.improvements.map((item) => (
                <div key={item.id} className="p-3 rounded-xl bg-muted/20 border border-border/60 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span className={item.type === "success" ? "text-emerald-400 font-bold" : "text-amber-400 font-bold"}>
                      {item.type === "success" ? "✓" : "⚠"}
                    </span>
                    <span className="font-sans text-foreground">{item.title}</span>
                  </div>
                  {item.type === "warning" ? (
                    <button type="button" className="px-3 py-1 rounded-full bg-primary/10 border border-primary/30 text-primary text-[10px] font-sans uppercase tracking-wider hover:bg-primary/20">
                      {item.action}
                    </button>
                  ) : (
                    <span className="text-[10px] font-sans text-muted-foreground uppercase">Verified</span>
                  )}
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* 4. INQUIRIES & VIEWING REQUESTS */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* RECENT INQUIRIES */}
          <section className="p-6 rounded-3xl bg-card border border-border/80 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-label-caps text-[10px] text-primary tracking-widest block mb-0.5">Messages</span>
                <h3 className="font-sans font-bold text-lg text-foreground">Recent Inquiries</h3>
              </div>
              <button type="button" className="text-xs font-sans text-primary uppercase tracking-wider hover:underline">
                View All →
              </button>
            </div>

            <div className="space-y-3">
              {propertyData.inquiries.map((inq) => (
                <div key={inq.id} className="p-3.5 rounded-xl bg-muted/20 border border-border/60 flex items-start justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-sans font-semibold text-sm text-foreground">{inq.name}</span>
                      {inq.unread && (
                        <span className="size-2 rounded-full bg-primary" />
                      )}
                    </div>
                    <p className="font-serif text-xs text-muted-foreground">&quot;{inq.topic}&quot;</p>
                    <span className="text-[10px] font-serif text-muted-foreground/60 block">{inq.time}</span>
                  </div>
                  <button type="button" className="px-3 py-1 rounded-full bg-background border border-border text-[10px] font-sans text-foreground hover:border-primary shrink-0">
                    Reply
                  </button>
                </div>
              ))}
            </div>
          </section>

          {/* VIEWING REQUESTS */}
          <section className="p-6 rounded-3xl bg-card border border-border/80 space-y-4">
            <div>
              <span className="text-label-caps text-[10px] text-primary tracking-widest block mb-0.5">Schedule</span>
              <h3 className="font-sans font-bold text-lg text-foreground">Viewing Requests</h3>
            </div>

            <div className="space-y-3">
              {propertyData.viewings.map((v) => (
                <div key={v.id} className="p-4 rounded-xl bg-muted/20 border border-border/60 space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-sans font-semibold text-sm text-foreground">{v.name}</h4>
                      <p className="font-serif text-xs text-primary">📅 {v.date} at {v.time}</p>
                    </div>
                    <span className={`px-2.5 py-1 rounded-full text-[9px] font-sans uppercase font-bold tracking-wider ${
                      v.status === "accepted"
                        ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/30"
                        : "bg-amber-500/10 text-amber-400 border border-amber-500/30"
                    }`}>
                      {v.status === "accepted" ? "Confirmed" : "Pending Action"}
                    </span>
                  </div>

                  {v.status === "pending" && (
                    <div className="flex items-center gap-2 pt-1">
                      <button type="button" className="flex-1 py-1.5 rounded-lg bg-primary text-primary-foreground font-sans text-[11px] font-semibold uppercase tracking-wider">
                        Accept
                      </button>
                      <button type="button" className="flex-1 py-1.5 rounded-lg bg-background border border-border text-foreground font-sans text-[11px] uppercase tracking-wider">
                        Reschedule
                      </button>
                      <button type="button" className="px-3 py-1.5 rounded-lg text-muted-foreground font-sans text-[11px] hover:text-destructive">
                        Decline
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* 5. RESIDENT EXPERIENCES (NEUTRAL REVIEWS) */}
        <section className="p-6 rounded-3xl bg-card border border-border/80 space-y-4">
          <div>
            <span className="text-label-caps text-[10px] text-primary tracking-widest block mb-0.5">Platform Neutrality</span>
            <h3 className="font-sans font-bold text-lg text-foreground">Resident Experiences & Audit Feedback</h3>
            <p className="font-serif text-xs text-muted-foreground">Viva displays verified tenant & visitor experiences transparently to protect platform trust.</p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 text-center">
            <div className="p-3 rounded-xl bg-muted/20 border border-border/60">
              <span className="text-[10px] font-serif text-muted-foreground block">Listing Accuracy</span>
              <span className="font-sans font-bold text-base text-primary">{propertyData.residentExperiences.accuracy}%</span>
            </div>
            <div className="p-3 rounded-xl bg-muted/20 border border-border/60">
              <span className="text-[10px] font-serif text-muted-foreground block">Water Reliability</span>
              <span className="font-sans font-bold text-base text-amber-400">{propertyData.residentExperiences.waterReliability}%</span>
            </div>
            <div className="p-3 rounded-xl bg-muted/20 border border-border/60">
              <span className="text-[10px] font-serif text-muted-foreground block">Electricity</span>
              <span className="font-sans font-bold text-base text-primary">{propertyData.residentExperiences.electricityReliability}%</span>
            </div>
            <div className="p-3 rounded-xl bg-muted/20 border border-border/60">
              <span className="text-[10px] font-serif text-muted-foreground block">Maintenance</span>
              <span className="font-sans font-bold text-base text-primary">{propertyData.residentExperiences.maintenance}%</span>
            </div>
            <div className="p-3 rounded-xl bg-muted/20 border border-border/60">
              <span className="text-[10px] font-serif text-muted-foreground block">Communication</span>
              <span className="font-sans font-bold text-base text-primary">{propertyData.residentExperiences.communication}%</span>
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-muted/30 border border-border/60 text-xs font-serif text-muted-foreground">
            💡 <strong>Trend Insight:</strong> {propertyData.residentExperiences.trendNote}
          </div>
        </section>

        {/* 6. AGENT BACKING & ACTIVITY TIMELINE */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* AGENT BACKING */}
          <section className="p-6 rounded-3xl bg-card border border-border/80 space-y-4">
            <div>
              <span className="text-label-caps text-[10px] text-primary tracking-widest block mb-0.5">Trust Backing</span>
              <h3 className="font-sans font-bold text-lg text-foreground">Agent Backing</h3>
            </div>

            <div className="p-4 rounded-2xl bg-muted/20 border border-border/60 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="relative size-12 rounded-full overflow-hidden border border-border">
                  <Image src={propertyData.agentBacking.avatar} alt={propertyData.agentBacking.name} fill className="object-cover" />
                </div>
                <div>
                  <h4 className="font-sans font-semibold text-sm text-foreground">{propertyData.agentBacking.name}</h4>
                  <span className="font-serif text-xs text-primary">Verified Broker · Trust {propertyData.agentBacking.trustScore}</span>
                </div>
              </div>
              <button type="button" className="px-3 py-1.5 rounded-full border border-border text-xs font-sans text-foreground hover:border-primary">
                View Profile
              </button>
            </div>
          </section>

          {/* PROPERTY ACTIVITY TIMELINE */}
          <section className="p-6 rounded-3xl bg-card border border-border/80 space-y-4">
            <div>
              <span className="text-label-caps text-[10px] text-primary tracking-widest block mb-0.5">Audit Log</span>
              <h3 className="font-sans font-bold text-lg text-foreground">Property Activity</h3>
            </div>

            <div className="space-y-3 font-serif text-xs">
              {propertyData.activity.map((act, idx) => (
                <div key={idx} className="flex items-start gap-3 border-l-2 border-primary/40 pl-3 py-1">
                  <span className="font-sans font-bold text-primary text-[11px] shrink-0">{act.date}</span>
                  <span className="text-muted-foreground">{act.event}</span>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* 7. PROPERTY STATUS ACTIONS */}
        <section className="p-6 rounded-3xl bg-card border border-border/80 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h4 className="font-sans font-semibold text-base text-foreground">Listing Management Actions</h4>
            <p className="font-serif text-xs text-muted-foreground">Pause or mark your property when terms are concluded.</p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setListingStatus(listingStatus === "live" ? "paused" : "live")}
              className="px-4 py-2 rounded-full border border-border text-xs font-sans text-foreground uppercase tracking-wider hover:border-primary"
            >
              {listingStatus === "live" ? "Pause Listing" : "Resume Listing"}
            </button>
            <button
              type="button"
              onClick={() => setListingStatus("rented")}
              className="px-4 py-2 rounded-full bg-primary text-primary-foreground text-xs font-sans uppercase font-bold tracking-wider shadow-gold-glow"
            >
              Mark as Rented / Sold
            </button>
          </div>
        </section>
      </main>
    </div>
  )
}
