import { VerificationItem } from "@/lib/property-data"

interface VivaVerificationProps {
  verifications: VerificationItem[]
}

export function VivaVerification({ verifications }: VivaVerificationProps) {
  return (
    <section className="p-5 rounded-2xl bg-card border border-border/80 space-y-4 shadow-architectural">
      <div>
        <span className="text-label-caps text-[10px] text-primary tracking-widest block mb-1">
          Independent Audit
        </span>
        <h3 className="font-sans font-semibold text-lg text-foreground tracking-wide">
          What Viva verified
        </h3>
        <p className="font-serif text-xs text-muted-foreground mt-0.5">
          Every indicator includes exact audit dates, methodologies, and findings.
        </p>
      </div>

      <div className="space-y-3 pt-1">
        {verifications.map((v) => (
          <div key={v.id} className="p-3.5 rounded-xl bg-muted/20 border border-border/60 space-y-1.5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="size-4 text-primary shrink-0" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M16.403 12.652a3 3 0 0 0 0-5.304 3 3 0 0 0-3.75-3.751 3 3 0 0 0-5.305 0 3 3 0 0 0-3.751 3.75 3 3 0 0 0 0 5.305 3 3 0 0 0 3.75 3.751 3 3 0 0 0 5.305 0 3 3 0 0 0 3.751-3.75Zm-2.546-4.46a.75.75 0 0 0-1.214-.883l-3.483 4.79-1.88-1.88a.75.75 0 1 0-1.06 1.061l2.5 2.5a.75.75 0 0 0 1.137-.089l4-5.5Z" clipRule="evenodd" />
                </svg>
                <span className="font-sans font-semibold text-sm text-foreground">{v.title}</span>
              </div>
              {v.date && (
                <span className="font-serif text-[11px] text-muted-foreground">{v.date}</span>
              )}
            </div>

            <p className="font-serif text-xs text-muted-foreground/90 pl-6">
              {v.explanation}
            </p>

            {v.method && (
              <div className="pl-6 pt-1 text-[10px] font-sans tracking-wider uppercase text-primary/80">
                Method: {v.method}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}
