"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { INITIAL_POST_PROPERTY_DATA, PostPropertyFormData } from "@/lib/post-property-types"
import { FeedHeader } from "@/components/feed/header"
import { WizardStepper, WIZARD_STEPS } from "@/components/post-property/wizard-stepper"
import { Step1Relationship } from "@/components/post-property/step-1-relationship"
import { Step2ListingType } from "@/components/post-property/step-2-listing-type"
import { Step3Basics } from "@/components/post-property/step-3-basics"
import { Step4Price } from "@/components/post-property/step-4-price"
import { Step5Location } from "@/components/post-property/step-5-location"
import { Step6Description } from "@/components/post-property/step-6-description"
import { Step7Media } from "@/components/post-property/step-7-media"
import { Step8Features } from "@/components/post-property/step-8-features"
import { Step9Claims } from "@/components/post-property/step-9-claims"
import { Step10Evidence } from "@/components/post-property/step-10-evidence"
import { Step11QualityCheck } from "@/components/post-property/step-11-quality-check"
import { Step12Preview } from "@/components/post-property/step-12-preview"
import { Button } from "@/components/ui/button"

export default function PostPropertyPage() {
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState<PostPropertyFormData>(INITIAL_POST_PROPERTY_DATA)
  const [isPublished, setIsPublished] = useState(false)
  const [isDraftSaved, setIsDraftSaved] = useState(false)

  // Auto-save draft effect
  useEffect(() => {
    const saved = localStorage.getItem("viva_property_draft")
    if (saved) {
      try {
        setFormData(JSON.parse(saved))
      } catch (e) {
        console.error("Failed to parse draft", e)
      }
    }
  }, [])

  function updateFormData(updates: Partial<PostPropertyFormData>) {
    setFormData((prev) => {
      const next = { ...prev, ...updates }
      localStorage.setItem("viva_property_draft", JSON.stringify(next))
      return next
    })
  }

  function handleSaveDraft() {
    localStorage.setItem("viva_property_draft", JSON.stringify(formData))
    setIsDraftSaved(true)
    setTimeout(() => setIsDraftSaved(false), 2500)
  }

  function handlePublish() {
    localStorage.removeItem("viva_property_draft")
    setIsPublished(true)
  }

  function nextStep() {
    if (currentStep < WIZARD_STEPS.length) {
      setCurrentStep((prev) => prev + 1)
      window.scrollTo({ top: 0, behavior: "smooth" })
    }
  }

  function prevStep() {
    if (currentStep > 1) {
      setCurrentStep((prev) => prev - 1)
      window.scrollTo({ top: 0, behavior: "smooth" })
    }
  }

  if (isPublished) {
    return <PublishSuccessScreen propertyTitle={formData.title} />
  }

  return (
    <div className="min-h-screen bg-background text-foreground pb-24">
      <FeedHeader />

      {/* Persistent Progress Header */}
      <WizardStepper currentStep={currentStep} onSelectStep={setCurrentStep} />

      {/* Main Wizard Content Area */}
      <main className="max-w-3xl mx-auto px-4 sm:px-6 pt-8">
        <div className="p-6 md:p-8 rounded-3xl bg-card/40 border border-border/80 shadow-architectural backdrop-blur-sm">
          {currentStep === 1 && <Step3Basics data={formData} onChange={updateFormData} />}
          {currentStep === 2 && <Step2ListingType data={formData} onChange={updateFormData} />}
          {currentStep === 3 && <Step4Price data={formData} onChange={updateFormData} />}
          {currentStep === 4 && <Step5Location data={formData} onChange={updateFormData} />}
          {currentStep === 5 && <Step6Description data={formData} onChange={updateFormData} />}
          {currentStep === 6 && <Step7Media data={formData} onChange={updateFormData} />}
          {currentStep === 7 && <Step8Features data={formData} onChange={updateFormData} />}
          {currentStep === 8 && <Step9Claims data={formData} onChange={updateFormData} />}
          {currentStep === 9 && <Step10Evidence data={formData} onChange={updateFormData} />}
          {currentStep === 10 && <Step11QualityCheck data={formData} />}
          {currentStep === 11 && <Step12Preview data={formData} onPublish={handlePublish} />}
        </div>
      </main>

      {/* Fixed Navigation Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-card/90 backdrop-blur-md border-t border-border/80 py-3 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={prevStep}
            disabled={currentStep === 1}
            className="px-5 py-2.5 rounded-full border border-border/80 text-xs font-sans tracking-wider uppercase text-foreground hover:border-primary disabled:opacity-30 transition-all"
          >
            ← Back
          </button>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleSaveDraft}
              className="px-4 py-2.5 rounded-full border border-border/60 text-xs font-sans tracking-wider uppercase text-muted-foreground hover:text-foreground transition-all"
            >
              {isDraftSaved ? "✓ Draft Saved" : "Save Draft"}
            </button>

            {currentStep < WIZARD_STEPS.length ? (
              <Button
                onClick={nextStep}
                className="rounded-full font-sans tracking-widest uppercase text-xs px-8 shadow-gold-glow bg-primary text-primary-foreground hover:bg-secondary transition-colors"
              >
                Continue →
              </Button>
            ) : (
              <Button
                onClick={handlePublish}
                className="rounded-full font-sans tracking-widest uppercase text-xs px-8 shadow-gold-glow bg-primary text-primary-foreground hover:bg-secondary transition-colors"
              >
                🚀 Publish Property
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

function PublishSuccessScreen({ propertyTitle }: { propertyTitle: string }) {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col justify-between">
      <FeedHeader />
      <div className="max-w-md mx-auto px-4 text-center space-y-6 my-auto py-12 animate-in zoom-in-95 duration-300">
        <div className="size-20 rounded-full bg-primary/10 border-2 border-primary text-primary mx-auto flex items-center justify-center text-3xl font-bold">
          🎉
        </div>
        <div className="space-y-2">
          <span className="text-label-caps text-[10px] text-primary tracking-widest block">Listing Created</span>
          <h1 className="font-sans font-bold text-3xl text-foreground">Your property is live!</h1>
          <p className="font-serif text-sm text-muted-foreground leading-relaxed">
            &quot;{propertyTitle || "Modern 2-bedroom apartment near Bole Atlas"}&quot; has been published to the Viva Homes feed.
          </p>
        </div>

        <div className="p-4 rounded-xl bg-card border border-border/80 text-xs font-serif text-muted-foreground text-left space-y-1">
          <div className="flex items-center justify-between">
            <span className="font-sans font-semibold text-foreground">Status:</span>
            <span className="text-primary font-sans uppercase tracking-wider font-bold">Live & Auditing</span>
          </div>
          <p className="text-[11px] pt-1">
            Viva auditors will conduct an in-person field verification visit within 24 hours.
          </p>
        </div>

        <div className="flex flex-col gap-3 pt-2">
          <Link
            href="/properties/bole-atlas-luxury-apt-842/manage"
            className="w-full py-3 rounded-full bg-primary text-primary-foreground font-sans text-xs tracking-widest uppercase font-bold text-center shadow-gold-glow"
          >
            Manage Property & Leads →
          </Link>
          <Link
            href="/properties/bole-atlas-luxury-apt-842"
            className="w-full py-3 rounded-full border border-border text-foreground font-sans text-xs tracking-widest uppercase text-center hover:border-primary"
          >
            View Live Listing Page
          </Link>
        </div>
      </div>
      <div className="py-4 text-center font-serif text-xs text-muted-foreground border-t border-border/40">
        Viva Homes Ethiopia — Transparent Housing Discovery
      </div>
    </div>
  )
}
