"use client"

import { useState } from "react"
import Image from "next/image"
import { cn } from "@/lib/utils"

interface PropertyGalleryProps {
  images: string[]
  verifiedBadge: string
  title: string
}

function ShieldCheckIcon({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z" />
    </svg>
  )
}

export function PropertyGallery({ images, verifiedBadge, title }: PropertyGalleryProps) {
  const [currentIdx, setCurrentIdx] = useState(0)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [isSaved, setIsSaved] = useState(false)

  function nextImage(e?: React.MouseEvent) {
    e?.stopPropagation()
    setCurrentIdx((prev) => (prev + 1) % images.length)
  }

  function prevImage(e?: React.MouseEvent) {
    e?.stopPropagation()
    setCurrentIdx((prev) => (prev - 1 + images.length) % images.length)
  }

  return (
    <>
      <section className="relative w-full overflow-hidden bg-card border-y border-border/80 shadow-architectural group">
        {/* Main Viewport */}
        <div
          onClick={() => setIsFullscreen(true)}
          className="relative aspect-[16/9] md:aspect-[21/9] w-full bg-black cursor-pointer"
        >
          <Image
            src={images[currentIdx]}
            alt={`${title} - Photo ${currentIdx + 1}`}
            fill
            className="object-cover transition-opacity duration-300"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/20 pointer-events-none" />

          {/* Top-Left Trust Badge */}
          <div className="absolute top-4 left-4 z-10 flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-background/80 backdrop-blur-md border border-primary/30 text-xs font-sans tracking-wider uppercase text-primary">
            <ShieldCheckIcon className="size-4" />
            <span>{verifiedBadge}</span>
          </div>

          {/* Top-Right Action Controls */}
          <div className="absolute top-4 right-4 z-10 flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              onClick={() => setIsSaved(!isSaved)}
              className={cn(
                "p-2.5 rounded-full backdrop-blur-md border border-border/60 transition-all",
                isSaved ? "bg-primary text-primary-foreground border-primary" : "bg-background/70 text-foreground hover:bg-background"
              )}
              aria-label="Save Property"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="size-4" fill={isSaved ? "currentColor" : "none"} viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17.593 3.322c1.1.128 1.907 1.077 1.907 2.185V21L12 17.25 4.5 21V5.507c0-1.108.806-2.057 1.907-2.185a48.507 48.507 0 0 1 11.186 0Z" />
              </svg>
            </button>
            <button
              type="button"
              className="p-2.5 rounded-full bg-background/70 hover:bg-background text-foreground border border-border/60 backdrop-blur-md transition-all"
              aria-label="Compare Property"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0 3.181 3.183a8.25 8.25 0 0 0 13.803-3.7M4.031 9.865a8.25 8.25 0 0 1 13.803-3.7l3.181 3.182m0-4.991v4.99" />
              </svg>
            </button>
          </div>

          {/* Navigation Controls */}
          {images.length > 1 && (
            <>
              <button
                type="button"
                onClick={prevImage}
                className="absolute left-4 top-1/2 -translate-y-1/2 z-10 size-10 rounded-full bg-background/70 hover:bg-background text-foreground border border-border/60 flex items-center justify-center backdrop-blur-md transition-all opacity-90 group-hover:opacity-100"
                aria-label="Previous image"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="size-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
                </svg>
              </button>
              <button
                type="button"
                onClick={nextImage}
                className="absolute right-4 top-1/2 -translate-y-1/2 z-10 size-10 rounded-full bg-background/70 hover:bg-background text-foreground border border-border/60 flex items-center justify-center backdrop-blur-md transition-all opacity-90 group-hover:opacity-100"
                aria-label="Next image"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="size-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
                </svg>
              </button>

              {/* Counter Badge */}
              <div className="absolute bottom-4 right-4 z-10 px-3 py-1 rounded-full bg-background/80 backdrop-blur-md text-xs font-mono text-foreground border border-border/50">
                {currentIdx + 1} / {images.length}
              </div>
            </>
          )}
        </div>
      </section>

      {/* Fullscreen Gallery Lightbox */}
      {isFullscreen && (
        <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl flex flex-col justify-between p-4 md:p-8 animate-in fade-in duration-200">
          <div className="flex items-center justify-between text-white z-10">
            <span className="font-mono text-sm">
              {currentIdx + 1} / {images.length} — {title}
            </span>
            <button
              type="button"
              onClick={() => setIsFullscreen(false)}
              className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="size-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="relative flex-1 w-full max-w-5xl mx-auto my-4 flex items-center justify-center">
            <Image
              src={images[currentIdx]}
              alt={title}
              fill
              className="object-contain"
            />
            {images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={prevImage}
                  className="absolute left-0 size-12 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center backdrop-blur-md"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="size-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={nextImage}
                  className="absolute right-0 size-12 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center backdrop-blur-md"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="size-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
                  </svg>
                </button>
              </>
            )}
          </div>

          {/* Thumbnails row */}
          <div className="flex items-center justify-center gap-2 overflow-x-auto py-2">
            {images.map((img, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setCurrentIdx(idx)}
                className={cn(
                  "relative size-14 rounded-lg overflow-hidden border-2 transition-all shrink-0",
                  idx === currentIdx ? "border-primary scale-105" : "border-transparent opacity-50 hover:opacity-100"
                )}
              >
                <Image src={img} alt="" fill className="object-cover" />
              </button>
            ))}
          </div>
        </div>
      )}
    </>
  )
}
