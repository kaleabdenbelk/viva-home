"use client"

import { cn } from "@/lib/utils"

export interface StepItem {
  id: number
  key: string
  title: string
}

export const WIZARD_STEPS: StepItem[] = [
  { id: 1, key: "basics", title: "Property Basics" },
  { id: 2, key: "type", title: "Offering & Type" },
  { id: 3, key: "price", title: "Price & Costs" },
  { id: 4, key: "location", title: "Location" },
  { id: 5, key: "description", title: "Description" },
  { id: 6, key: "media", title: "Photos & Media" },
  { id: 7, key: "features", title: "Amenities" },
  { id: 8, key: "claims", title: "Promises & Claims" },
  { id: 9, key: "evidence", title: "Verification Evidence" },
  { id: 10, key: "quality", title: "Quality Check" },
  { id: 11, key: "preview", title: "Preview & Publish" },
]

interface WizardStepperProps {
  currentStep: number
  onSelectStep: (stepId: number) => void
}

export function WizardStepper({ currentStep, onSelectStep }: WizardStepperProps) {
  const completionPercentage = Math.round((currentStep / WIZARD_STEPS.length) * 100)

  return (
    <div className="w-full bg-card/60 backdrop-blur-md border-b border-border/80 sticky top-16 z-30 py-3 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto space-y-2">
        {/* Top title & percentage */}
        <div className="flex items-center justify-between text-xs font-sans tracking-widest uppercase">
          <div className="flex items-center gap-2">
            <span className="text-primary font-bold">Step {currentStep} of {WIZARD_STEPS.length}</span>
            <span className="text-muted-foreground">·</span>
            <span className="text-foreground font-semibold">
              {WIZARD_STEPS.find((s) => s.id === currentStep)?.title}
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-primary">
            <span className="font-mono font-bold text-xs">{completionPercentage}%</span>
            <span className="text-muted-foreground text-[10px]">Complete</span>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="h-1.5 w-full bg-muted/60 rounded-full overflow-hidden">
          <div
            className="h-full bg-gold-gradient transition-all duration-300 rounded-full"
            style={{ width: `${completionPercentage}%` }}
          />
        </div>

        {/* Scrollable Step Chips */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pt-1">
          {WIZARD_STEPS.map((step) => {
            const isCompleted = step.id < currentStep
            const isCurrent = step.id === currentStep
            return (
              <button
                key={step.id}
                type="button"
                onClick={() => onSelectStep(step.id)}
                className={cn(
                  "flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-sans tracking-wider uppercase transition-all whitespace-nowrap border shrink-0",
                  isCurrent
                    ? "bg-primary text-primary-foreground border-primary font-semibold shadow-gold-glow"
                    : isCompleted
                    ? "bg-primary/10 text-primary border-primary/40 hover:bg-primary/20"
                    : "bg-muted/30 text-muted-foreground border-border/40 hover:border-border"
                )}
              >
                <span>
                  {isCompleted ? "✓" : isCurrent ? "●" : "○"}
                </span>
                <span>{step.title}</span>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
