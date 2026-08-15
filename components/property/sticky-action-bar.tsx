"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"

interface StickyActionBarProps {
  title: string
  price: string
  priceLabel?: string
}

export function StickyActionBar({ title, price, priceLabel }: StickyActionBarProps) {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    function handleScroll() {
      if (window.scrollY > 400) {
        setIsVisible(true)
      } else {
        setIsVisible(false)
      }
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  if (!isVisible) return null

  return (
    <div className="hidden lg:block fixed top-20 right-8 z-30 w-80 p-5 rounded-2xl bg-card/95 border border-border/80 shadow-architectural-lg backdrop-blur-xl animate-in slide-in-from-top-4 duration-300">
      <div className="space-y-3">
        <div>
          <h4 className="font-sans font-semibold text-sm text-foreground line-clamp-1">
            {title}
          </h4>
          <div className="mt-1">
            <span className="text-gold-gradient font-sans font-bold text-xl">{price}</span>
            {priceLabel && <span className="font-serif text-xs text-muted-foreground ml-1">{priceLabel}</span>}
          </div>
        </div>

        <Button
          size="default"
          className="w-full rounded-full font-sans tracking-widest uppercase text-xs shadow-gold-glow bg-primary text-primary-foreground hover:bg-secondary transition-colors"
        >
          Request Viewing
        </Button>

        <div className="flex items-center justify-between text-xs font-sans text-muted-foreground pt-1 border-t border-border/40">
          <button type="button" className="hover:text-primary transition-colors">Bookmark</button>
          <span>·</span>
          <button type="button" className="hover:text-primary transition-colors">Compare</button>
          <span>·</span>
          <button type="button" className="hover:text-primary transition-colors">Share</button>
        </div>
      </div>
    </div>
  )
}
