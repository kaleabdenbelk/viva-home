interface MatchScoreProps {
  matchScore: {
    overall: number
    pros: string[]
    warnings: string[]
  }
}

export function MatchScore({ matchScore }: MatchScoreProps) {
  return (
    <section className="p-5 rounded-2xl bg-card border border-border/80 space-y-4 shadow-architectural">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <span className="text-label-caps text-[10px] text-primary tracking-widest block mb-1">
            Personalised Alignment
          </span>
          <h3 className="font-sans font-semibold text-lg text-foreground tracking-wide">
            Why this home fits you
          </h3>
        </div>
        <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/30">
          <span className="font-sans font-bold text-lg text-primary">
            {matchScore.overall}%
          </span>
          <span className="text-label-caps text-[9px] text-primary tracking-wider">
            Match
          </span>
        </div>
      </div>

      {/* Distinction Banner */}
      <p className="font-serif text-xs text-muted-foreground/80 italic border-l-2 border-primary/40 pl-3 py-0.5">
        Personalised match score evaluates preference fit (budget, location, features). It is separate from Viva's verified Trust Score.
      </p>

      {/* Breakdown Checklist */}
      <div className="space-y-2 pt-1 text-sm font-serif">
        {matchScore.pros.map((pro, idx) => (
          <div key={idx} className="flex items-start gap-2 text-foreground/90">
            <span className="text-primary font-bold shrink-0 mt-0.5">✓</span>
            <span>{pro}</span>
          </div>
        ))}
        {matchScore.warnings.map((warn, idx) => (
          <div key={idx} className="flex items-start gap-2 text-amber-400/90">
            <span className="font-bold shrink-0 mt-0.5">⚠</span>
            <span>{warn}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
