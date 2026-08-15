import { TimelineEvent } from "@/lib/property-data"

interface PropertyTimelineProps {
  timeline: TimelineEvent[]
}

export function PropertyTimeline({ timeline }: PropertyTimelineProps) {
  return (
    <section className="p-5 rounded-2xl bg-card border border-border/80 space-y-4 shadow-architectural">
      <div>
        <span className="text-label-caps text-[10px] text-primary tracking-widest block mb-1">
          Audit Trail
        </span>
        <h3 className="font-sans font-semibold text-lg text-foreground tracking-wide">
          Property History
        </h3>
      </div>

      <div className="relative pl-6 space-y-6 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-px before:bg-border/80">
        {timeline.map((event) => (
          <div key={event.id} className="relative group">
            {/* Timeline Dot */}
            <div className="absolute -left-6 top-1 size-3 rounded-full bg-background border-2 border-primary group-hover:scale-125 transition-transform" />
            
            <div className="space-y-0.5">
              <span className="font-serif text-xs text-muted-foreground block">{event.date}</span>
              <h4 className="font-sans font-semibold text-sm text-foreground">{event.title}</h4>
              <p className="font-serif text-xs text-muted-foreground/90">{event.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
