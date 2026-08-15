import Image from "next/image"
import Link from "next/link"

interface PosterIdentityProps {
  poster: {
    name: string
    avatar: string
    isVerified: boolean
    rating: number
    reviewsCount: number
    role: "Verified Agent" | "Posted by Homeowner"
  }
  trustScore: number
}

export function PosterIdentity({ poster, trustScore }: PosterIdentityProps) {
  return (
    <div className="p-4 rounded-xl bg-card border border-border/80 flex items-center justify-between gap-4">
      <div className="flex items-center gap-3.5">
        <div className="relative size-12 rounded-full bg-muted overflow-hidden border border-primary/40 shrink-0">
          <Image
            src={poster.avatar}
            alt={poster.name}
            fill
            className="object-cover"
          />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h4 className="font-sans font-semibold text-base text-foreground tracking-wide">
              {poster.name}
            </h4>
            {poster.isVerified && (
              <svg xmlns="http://www.w3.org/2000/svg" className="size-4 text-primary" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M16.403 12.652a3 3 0 0 0 0-5.304 3 3 0 0 0-3.75-3.751 3 3 0 0 0-5.305 0 3 3 0 0 0-3.751 3.75 3 3 0 0 0 0 5.305 3 3 0 0 0 3.75 3.751 3 3 0 0 0 5.305 0 3 3 0 0 0 3.751-3.75Zm-2.546-4.46a.75.75 0 0 0-1.214-.883l-3.483 4.79-1.88-1.88a.75.75 0 1 0-1.06 1.061l2.5 2.5a.75.75 0 0 0 1.137-.089l4-5.5Z" clipRule="evenodd" />
              </svg>
            )}
          </div>
          <div className="flex items-center gap-2 mt-0.5 text-xs">
            <span className="text-label-caps text-[10px] text-primary tracking-widest">
              {poster.role}
            </span>
            <span className="text-border">·</span>
            <span className="font-serif text-muted-foreground">
              ★ {poster.rating} ({poster.reviewsCount} reviews)
            </span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-4 shrink-0">
        <div className="text-right hidden sm:block">
          <div className="text-label-caps text-[9px] text-muted-foreground tracking-widest">
            Reputation
          </div>
          <div className="font-sans font-bold text-sm text-primary">
            Trust {trustScore}
          </div>
        </div>

        <Link
          href="#agent-profile"
          className="px-3.5 py-1.5 rounded-full border border-border text-xs font-sans tracking-wider uppercase text-foreground hover:border-primary/60 hover:text-primary transition-all"
        >
          Profile →
        </Link>
      </div>
    </div>
  )
}
