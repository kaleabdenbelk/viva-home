"use client"

import Image from "next/image"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"



export function FeedHeader() {
  const pathname = usePathname()

  const navLinks = [
    { name: "Discover", href: "/" },
    { name: "Buy", href: "/#buy" },
    { name: "Rent", href: "/#rent" },
    { name: "Agents", href: "/#agents" },
  ]

  return (
    <>
      {/* ── Top Navbar ───────────────────────────────────── */}
      <header className="sticky top-0 z-40 w-full border-b border-border/60 bg-background/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto flex h-16 items-center justify-between px-4 sm:px-6">

          {/* Brand Logo + Wordmark */}
          <Link href="/" className="flex items-center gap-3 group">
            <Image
              src="/logo.png"
              alt="Viva Homes"
              width={36}
              height={36}
              className="h-9 w-auto object-contain group-hover:opacity-90 transition-opacity"
              priority
            />
            <span className="text-label-caps text-foreground tracking-widest text-base group-hover:text-primary transition-colors">
              Viva Homes
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = pathname === link.href || (link.href === "/" && pathname === "/")
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={cn(
                    "relative px-3.5 py-2 text-label-caps text-xs tracking-widest transition-colors",
                    isActive
                      ? "text-primary"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {link.name}
                  {isActive && (
                    <span className="absolute bottom-0 left-3.5 right-3.5 h-px bg-primary rounded-full" />
                  )}
                </Link>
              )
            })}
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Search Trigger */}
            <button
              type="button"
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-border bg-muted/40 text-xs text-muted-foreground hover:border-primary/40 hover:text-foreground transition-all"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
                <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
              </svg>
              <span className="hidden sm:inline font-sans tracking-wider uppercase text-[11px]">Search</span>
              <kbd className="hidden sm:inline-block pointer-events-none text-[10px] bg-accent border border-border px-1.5 py-0.5 rounded font-mono text-muted-foreground">
                ⌘K
              </kbd>
            </button>

            {/* Saved Items */}
            <Link
              href="/saved"
              className="p-2 rounded-lg text-muted-foreground hover:text-primary transition-colors"
              aria-label="Saved Items"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="size-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17.593 3.322c1.1.128 1.907 1.077 1.907 2.185V21L12 17.25 4.5 21V5.507c0-1.108.806-2.057 1.907-2.185a48.507 48.507 0 0 1 11.186 0Z" />
              </svg>
            </Link>

            {/* Profile Avatar */}
            <Link
              href="/dashboard"
              className="size-8 rounded-full bg-muted border border-border flex items-center justify-center hover:border-primary/60 transition-all"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="size-4 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
              </svg>
            </Link>

            {/* Primary CTA */}
            <Link href="/properties/new">
              <Button
                size="sm"
                className="rounded-full font-sans tracking-widest uppercase text-[11px] px-5 shadow-gold-glow bg-primary text-primary-foreground hover:bg-secondary transition-colors"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="size-3.5 mr-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                </svg>
                Post Property
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* ── Mobile Bottom Nav ────────────────────────────── */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 border-t border-border/60 bg-background/90 backdrop-blur-xl px-4 py-2 flex items-center justify-around">
        <MobileNavItem href="/" icon="home" label="Discover" active={pathname === "/"} />
        <MobileNavItem href="/#buy" icon="buy" label="Buy" active={false} />
        <MobileNavItem href="/#rent" icon="rent" label="Rent" active={false} />
        <MobileNavItem href="/saved" icon="saved" label="Saved" active={false} />
        <MobileNavItem href="/dashboard" icon="profile" label="Profile" active={false} />
      </div>
    </>
  )
}

function MobileNavItem({
  href,
  icon,
  label,
  active,
}: {
  href: string
  icon: "home" | "buy" | "rent" | "saved" | "profile"
  label: string
  active: boolean
}) {
  const icons: Record<string, React.ReactNode> = {
    home: (
      <svg xmlns="http://www.w3.org/2000/svg" className="size-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={active ? 2.5 : 1.75}>
        <path strokeLinecap="round" strokeLinejoin="round" d="m2.25 12 8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
      </svg>
    ),
    buy: (
      <svg xmlns="http://www.w3.org/2000/svg" className="size-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18.75a60.07 60.07 0 0 1 15.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5h16.5a1.5 1.5 0 0 1 1.5 1.5v9.75a1.5 1.5 0 0 1-1.5 1.5H3.75a1.5 1.5 0 0 1-1.5-1.5V6a1.5 1.5 0 0 1 1.5-1.5Z" />
      </svg>
    ),
    rent: (
      <svg xmlns="http://www.w3.org/2000/svg" className="size-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 5.25a3 3 0 0 1 3 3m3 0a6 6 0 0 1-7.029 5.912c-.563-.097-1.159.026-1.563.43L10.5 17.25H8.25v2.25H6v2.25H2.25v-2.818c0-.597.237-1.17.659-1.591l6.499-6.499c.404-.404.527-1 .43-1.563A6 6 0 1 1 21.75 8.25Z" />
      </svg>
    ),
    saved: (
      <svg xmlns="http://www.w3.org/2000/svg" className="size-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17.593 3.322c1.1.128 1.907 1.077 1.907 2.185V21L12 17.25 4.5 21V5.507c0-1.108.806-2.057 1.907-2.185a48.507 48.507 0 0 1 11.186 0Z" />
      </svg>
    ),
    profile: (
      <svg xmlns="http://www.w3.org/2000/svg" className="size-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
      </svg>
    ),
  }

  return (
    <Link
      href={href}
      className={cn(
        "flex flex-col items-center gap-1 text-[10px] font-sans tracking-widest uppercase transition-colors",
        active ? "text-primary" : "text-muted-foreground hover:text-foreground"
      )}
    >
      {icons[icon]}
      <span>{label}</span>
    </Link>
  )
}
