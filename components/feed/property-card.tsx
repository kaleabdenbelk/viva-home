"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { cn } from "@/lib/utils"

export interface PropertyPost {
  id: string
  poster: {
    name: string
    avatar: string
    isVerified: boolean
    rating: number
    reviewsCount: number
    role: "Verified Agent" | "Posted by Homeowner"
  }
  timestamp: string
  images: string[]
  verifiedBadge: string
  price: string
  priceLabel?: string
  title: string
  location: string
  specs: {
    beds: number
    baths: number
    area: number
    features: string[]
  }
  trustScore: number
  claimsVerifiedCount: number
  description: string
  likesCount: number
}

interface PropertyCardProps {
  post: PropertyPost
}

function ShieldCheckIcon({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z" />
    </svg>
  )
}

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
    </svg>
  )
}

function VerifiedBadgeIcon({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 20 20" fill="currentColor">
      <path fillRule="evenodd" d="M16.403 12.652a3 3 0 0 0 0-5.304 3 3 0 0 0-3.75-3.751 3 3 0 0 0-5.305 0 3 3 0 0 0-3.751 3.75 3 3 0 0 0 0 5.305 3 3 0 0 0 3.75 3.751 3 3 0 0 0 5.305 0 3 3 0 0 0 3.751-3.75Zm-2.546-4.46a.75.75 0 0 0-1.214-.883l-3.483 4.79-1.88-1.88a.75.75 0 1 0-1.06 1.061l2.5 2.5a.75.75 0 0 0 1.137-.089l4-5.5Z" clipRule="evenodd" />
    </svg>
  )
}

export function PropertyCard({ post }: PropertyCardProps) {
  const [currentImageIdx, setCurrentImageIdx] = useState(0)
  const [isLiked, setIsLiked] = useState(false)
  const [likes, setLikes] = useState(post.likesCount)
  const [isSaved, setIsSaved] = useState(false)

  function nextImage(e?: React.MouseEvent) {
    e?.preventDefault()
    e?.stopPropagation()
    setCurrentImageIdx((prev) => (prev + 1) % post.images.length)
  }

  function prevImage(e?: React.MouseEvent) {
    e?.preventDefault()
    e?.stopPropagation()
    setCurrentImageIdx((prev) => (prev - 1 + post.images.length) % post.images.length)
  }

  function toggleLike(e: React.MouseEvent) {
    e.preventDefault()
    e.stopPropagation()
    setIsLiked((prev) => {
      setLikes((l) => (!prev ? l + 1 : l - 1))
      return !prev
    })
  }

  function toggleSave(e: React.MouseEvent) {
    e.preventDefault()
    e.stopPropagation()
    setIsSaved((prev) => !prev)
  }

  return (
    <article className="w-full bg-card border border-border/80 rounded-2xl overflow-hidden shadow-architectural hover:shadow-architectural-lg transition-shadow duration-500">
      <Link href={`/properties/${post.id}`} className="block">
        {/* ── 1. Post Header ──────────────────────────────── */}
        <div className="flex items-center justify-between p-4 pb-3">
          <div className="flex items-center gap-3">
            <div className="relative size-10 rounded-full bg-muted overflow-hidden border border-border/80">
              <Image
                src={post.poster.avatar}
                alt={post.poster.name}
                fill
                className="object-cover"
              />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-sans font-semibold text-sm text-foreground tracking-wide">
                  {post.poster.name}
                </span>
                {post.poster.isVerified && (
                  <VerifiedBadgeIcon className="size-4 text-primary" />
                )}
              </div>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="text-label-caps text-[9px] text-primary tracking-widest">
                  {post.poster.role}
                </span>
                <span className="text-muted-foreground/40">·</span>
                <span className="font-serif text-xs text-muted-foreground">
                  ★ {post.poster.rating} ({post.poster.reviewsCount})
                </span>
                <span className="text-muted-foreground/40">·</span>
                <span className="font-serif text-xs text-muted-foreground">{post.timestamp}</span>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={(e) => e.preventDefault()}
            className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors"
            aria-label="Options"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="size-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 12a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0ZM12.75 12a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0ZM18.75 12a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z" />
            </svg>
          </button>
        </div>

        {/* ── 2. Media Carousel ───────────────────────────── */}
        <div className="relative aspect-video w-full bg-black group overflow-hidden">
          <Image
            src={post.images[currentImageIdx]}
            alt={post.title}
            fill
            className="object-cover transition-opacity duration-500"
            priority
          />
          {/* Subtle dark vignette */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />

          {/* Top-Left Verification Badge */}
          <div className="absolute top-3 left-3 z-10 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-background/70 backdrop-blur-md border border-primary/30 text-[11px] font-sans tracking-wider uppercase text-primary">
            <ShieldCheckIcon className="size-3.5" />
            <span>{post.verifiedBadge}</span>
          </div>

          {/* Carousel Arrows */}
          {post.images.length > 1 && (
            <>
              <button
                type="button"
                onClick={prevImage}
                className="absolute left-3 top-1/2 -translate-y-1/2 z-10 size-8 rounded-full bg-background/60 hover:bg-background/90 text-foreground border border-border/60 flex items-center justify-center backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-all duration-300"
                aria-label="Previous"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
                </svg>
              </button>
              <button
                type="button"
                onClick={nextImage}
                className="absolute right-3 top-1/2 -translate-y-1/2 z-10 size-8 rounded-full bg-background/60 hover:bg-background/90 text-foreground border border-border/60 flex items-center justify-center backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-all duration-300"
                aria-label="Next"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
                </svg>
              </button>

              {/* Image counter */}
              <div className="absolute bottom-3 right-3 z-10 px-2.5 py-0.5 rounded-full bg-background/70 backdrop-blur-md text-[11px] font-mono text-muted-foreground">
                {currentImageIdx + 1} / {post.images.length}
              </div>

              {/* Pagination dots */}
              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-10 flex items-center gap-1.5">
                {post.images.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={(e) => {
                      e.preventDefault()
                      e.stopPropagation()
                      setCurrentImageIdx(idx)
                    }}
                    className={cn(
                      "rounded-full transition-all duration-300",
                      idx === currentImageIdx
                        ? "bg-primary w-5 h-1.5"
                        : "bg-white/40 size-1.5 hover:bg-white/70"
                    )}
                  />
                ))}
              </div>
            </>
          )}
        </div>

        {/* ── 3. Property Info ────────────────────────────── */}
        <div className="p-4 space-y-3">
          {/* Price + Location */}
          <div className="flex items-start justify-between gap-3">
            <div>
              <span className="text-gold-gradient font-sans font-bold text-xl tracking-tight">
                {post.price}
              </span>
              {post.priceLabel && (
                <span className="font-serif text-xs text-muted-foreground ml-1">{post.priceLabel}</span>
              )}
            </div>
            <div className="flex items-center gap-1 text-muted-foreground text-xs font-sans tracking-wider uppercase shrink-0 mt-1">
              <svg xmlns="http://www.w3.org/2000/svg" className="size-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
              </svg>
              <span>{post.location}</span>
            </div>
          </div>

          {/* Title */}
          <h3 className="font-sans font-semibold text-base text-foreground tracking-wide leading-snug">
            {post.title}
          </h3>

          {/* Specs */}
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-sans tracking-wider text-muted-foreground uppercase">
            <span>{post.specs.beds} Beds</span>
            <span className="text-border">·</span>
            <span>{post.specs.baths} Baths</span>
            <span className="text-border">·</span>
            <span>{post.specs.area} m²</span>
            {post.specs.features.map((feat) => (
              <span key={feat} className="flex items-center gap-1">
                <span className="text-border">·</span>
                <span>{feat}</span>
              </span>
            ))}
          </div>

          {/* ── 4. Trust Indicator Line ─────────────────── */}
          <div className="pt-2 border-t border-border/50 flex flex-wrap items-center gap-x-4 gap-y-2">
            <div className="flex items-center gap-1.5 text-primary">
              <ShieldCheckIcon className="size-4" />
              <span className="font-sans text-[11px] tracking-wider uppercase font-semibold">
                {post.trustScore} Trust Score
              </span>
            </div>
            <div className="flex items-center gap-1 text-muted-foreground">
              <CheckIcon className="size-3.5 text-primary/70" />
              <span className="font-sans text-[10px] tracking-wider uppercase">GPS Verified</span>
            </div>
            <div className="flex items-center gap-1 text-muted-foreground">
              <CheckIcon className="size-3.5 text-primary/70" />
              <span className="font-sans text-[10px] tracking-wider uppercase">Photos Verified</span>
            </div>
            <div className="flex items-center gap-1 text-muted-foreground">
              <CheckIcon className="size-3.5 text-primary/70" />
              <span className="font-sans text-[10px] tracking-wider uppercase">
                {post.claimsVerifiedCount} Claims Verified
              </span>
            </div>
          </div>

          {/* Short Description */}
          <p className="font-serif text-sm text-muted-foreground/90 line-clamp-2 leading-relaxed">
            {post.description}
          </p>

          {/* ── 5. Social Action Bar ────────────────────── */}
          <div className="pt-3 border-t border-border/50 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={toggleLike}
                className={cn(
                  "flex items-center gap-1.5 text-xs font-sans tracking-wider uppercase transition-colors",
                  isLiked ? "text-primary" : "text-muted-foreground hover:text-foreground"
                )}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="size-4" fill={isLiked ? "currentColor" : "none"} viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
                </svg>
                <span>{likes}</span>
              </button>

              <button
                type="button"
                onClick={toggleSave}
                className={cn(
                  "flex items-center gap-1.5 text-xs font-sans tracking-wider uppercase transition-colors",
                  isSaved ? "text-primary" : "text-muted-foreground hover:text-foreground"
                )}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="size-4" fill={isSaved ? "currentColor" : "none"} viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17.593 3.322c1.1.128 1.907 1.077 1.907 2.185V21L12 17.25 4.5 21V5.507c0-1.108.806-2.057 1.907-2.185a48.507 48.507 0 0 1 11.186 0Z" />
                </svg>
                <span>Save</span>
              </button>

              <button
                type="button"
                onClick={(e) => e.preventDefault()}
                className="flex items-center gap-1.5 text-xs font-sans tracking-wider uppercase text-muted-foreground hover:text-foreground transition-colors"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M7.217 10.907a2.25 2.25 0 1 0 0 2.186m0-2.186c.18.324.283.696.283 1.093s-.103.77-.283 1.093m0-2.186 9.566-5.314m-9.566 7.5 9.566 5.314m0 0a2.25 2.25 0 1 0 3.935 2.186 2.25 2.25 0 0 0-3.935-2.186Zm0-12.814a2.25 2.25 0 1 0 3.933-2.185 2.25 2.25 0 0 0-3.933 2.185Z" />
                </svg>
                <span>Share</span>
              </button>
            </div>

            <button
              type="button"
              onClick={(e) => e.preventDefault()}
              className="flex items-center gap-1.5 text-xs font-sans tracking-wider uppercase text-muted-foreground hover:text-foreground transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0 3.181 3.183a8.25 8.25 0 0 0 13.803-3.7M4.031 9.865a8.25 8.25 0 0 1 13.803-3.7l3.181 3.182m0-4.991v4.99" />
              </svg>
              <span>Compare</span>
            </button>
          </div>
        </div>
      </Link>
    </article>
  )
}
