import Image from "next/image"
import { UserExperience } from "@/lib/property-data"

interface UserExperiencesProps {
  experiences: UserExperience[]
}

export function UserExperiences({ experiences }: UserExperiencesProps) {
  return (
    <section className="p-5 rounded-2xl bg-card border border-border/80 space-y-4 shadow-architectural">
      <div className="flex items-center justify-between">
        <div>
          <span className="text-label-caps text-[10px] text-primary tracking-widest block mb-1">
            Occupant & Visitor Records
          </span>
          <h3 className="font-sans font-semibold text-lg text-foreground tracking-wide">
            What people experienced
          </h3>
        </div>
        <span className="text-label-caps text-[10px] text-muted-foreground tracking-wider uppercase">
          {experiences.length} Verified Records
        </span>
      </div>

      <div className="space-y-4 pt-1">
        {experiences.map((exp) => (
          <div key={exp.id} className="p-4 rounded-xl bg-muted/20 border border-border/60 space-y-3">
            {/* User Header */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="relative size-9 rounded-full bg-muted overflow-hidden border border-border shrink-0">
                  <Image src={exp.user.avatar} alt={exp.user.name} fill className="object-cover" />
                </div>
                <div>
                  <h4 className="font-sans font-semibold text-sm text-foreground">{exp.user.name}</h4>
                  <div className="flex items-center gap-2 text-xs font-serif text-muted-foreground">
                    <span className="text-primary text-[11px] font-sans uppercase tracking-wider">{exp.user.role}</span>
                    <span>·</span>
                    <span>{exp.user.duration}</span>
                  </div>
                </div>
              </div>
              <span className="font-serif text-xs text-muted-foreground">{exp.date}</span>
            </div>

            {/* Claim vs Experience Box */}
            <div className="p-3 rounded-lg bg-background border border-border/40 space-y-1.5 text-xs font-serif">
              <div className="flex items-center justify-between">
                <span className="text-label-caps text-[9px] text-primary">{exp.category}</span>
                <ExperienceBadge status={exp.experienced} />
              </div>
              <div className="text-muted-foreground text-xs">
                <strong className="text-foreground font-sans">Advertised:</strong> {exp.advertised}
              </div>
            </div>

            {/* Comment */}
            <p className="font-serif text-xs text-foreground/90 leading-relaxed italic">
              &quot;{exp.comment}&quot;
            </p>

            {/* Evidence Thumbnails */}
            {exp.evidence && exp.evidence.length > 0 && (
              <div className="pt-1 flex items-center gap-2">
                <span className="text-label-caps text-[9px] text-muted-foreground mr-1">Evidence attached:</span>
                {exp.evidence.map((img, idx) => (
                  <div key={idx} className="relative size-12 rounded-lg overflow-hidden border border-border">
                    <Image src={img} alt="Evidence" fill className="object-cover" />
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}

function ExperienceBadge({ status }: { status: UserExperience["experienced"] }) {
  if (status === "as_advertised" || status === "better") {
    return (
      <span className="px-2 py-0.5 rounded-full bg-primary/10 border border-primary/40 text-[9px] font-sans tracking-wider uppercase text-primary">
        ✓ As Advertised
      </span>
    )
  }
  return (
    <span className="px-2 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/40 text-[9px] font-sans tracking-wider uppercase text-amber-400">
      ⚠ Discrepancy Found
    </span>
  )
}
