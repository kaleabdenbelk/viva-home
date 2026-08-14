"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Field, FieldGroup, FieldLabel, FieldDescription } from "@/components/ui/field"
import { cn } from "@/lib/utils"

interface OnboardingWizardProps {
  user: {
    id: string
    name?: string | null
    email?: string | null
    role?: string
  }
}

export function OnboardingWizard({ user }: OnboardingWizardProps) {
  const router = useRouter()
  const role = user.role || "USER"

  const [step, setStep] = useState(1)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // User fields
  const [age, setAge] = useState("")
  const [gender, setGender] = useState("Prefer not to say")
  const [lookingFor, setLookingFor] = useState("Buy")
  const [priceMin, setPriceMin] = useState("200000")
  const [priceMax, setPriceMax] = useState("800000")
  const [preferredCity, setPreferredCity] = useState("")

  // Agent fields
  const [agencyName, setAgencyName] = useState("")
  const [licenseNumber, setLicenseNumber] = useState("")
  const [experienceYears, setExperienceYears] = useState("")
  const [specialization, setSpecialization] = useState("Residential")
  const [activeListings, setActiveListings] = useState("")

  // Homeowner fields
  const [propertyType, setPropertyType] = useState("Apartment")
  const [intent, setIntent] = useState("Selling")
  const [location, setLocation] = useState("")
  const [estimatedValue, setEstimatedValue] = useState("")

  const totalSteps = 3

  async function handleSubmit() {
    setLoading(true)
    setError(null)

    try {
      const payload =
        role === "AGENT"
          ? { agencyName, licenseNumber, experienceYears, specialization, activeListings }
          : role === "HOMEOWNER"
          ? { propertyType, intent, location, estimatedValue }
          : { age, gender, lookingFor, priceRangeMin: priceMin, priceRangeMax: priceMax, preferredCity }

      const res = await fetch("/api/onboarding", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })

      if (!res.ok) {
        const data = await res.json()
        throw new Error(data.error || "Failed to submit onboarding")
      }

      router.push("/dashboard")
      router.refresh()
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Something went wrong")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="w-full max-w-xl mx-auto p-6 md:p-8 bg-card border border-border rounded-2xl shadow-xl space-y-6">
      {/* Progress Bar & Header */}
      <div className="space-y-3">
        <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          <span>
            Step {step} of {totalSteps} — {role === "AGENT" ? "Agent Profile" : role === "HOMEOWNER" ? "Property Setup" : "Buyer Preferences"}
          </span>
          <span className="text-primary font-bold">{Math.round((step / totalSteps) * 100)}%</span>
        </div>
        <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
          <div
            className="h-full bg-primary transition-all duration-300 ease-out"
            style={{ width: `${(step / totalSteps) * 100}%` }}
          />
        </div>
      </div>

      {error && (
        <div className="p-3 text-sm text-red-500 bg-red-500/10 border border-red-500/20 rounded-lg text-center">
          {error}
        </div>
      )}

      {/* RENDER USER (BUYER/TENANT) STEPS */}
      {role === "USER" && (
        <>
          {step === 1 && (
            <div className="space-y-4">
              <div>
                <h2 className="text-xl font-bold tracking-tight">Personal Details</h2>
                <p className="text-sm text-muted-foreground">Tell us a little bit about yourself to personalize your experience.</p>
              </div>
              <FieldGroup>
                <Field>
                  <FieldLabel htmlFor="age">Your Age</FieldLabel>
                  <Input
                    id="age"
                    type="number"
                    placeholder="e.g. 32"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                  />
                </Field>
                <Field>
                  <FieldLabel>Gender</FieldLabel>
                  <div className="grid grid-cols-3 gap-2">
                    {["Male", "Female", "Prefer not to say"].map((g) => (
                      <button
                        key={g}
                        type="button"
                        onClick={() => setGender(g)}
                        className={cn(
                          "py-2 px-3 text-xs font-medium rounded-md border transition-all text-center",
                          gender === g ? "border-primary bg-primary/10 text-primary font-semibold" : "border-border hover:bg-muted text-muted-foreground"
                        )}
                      >
                        {g}
                      </button>
                    ))}
                  </div>
                </Field>
              </FieldGroup>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <div>
                <h2 className="text-xl font-bold tracking-tight">What are you looking for?</h2>
                <p className="text-sm text-muted-foreground">Select your primary goal on Viva Home.</p>
              </div>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { title: "Buy a Home", val: "Buy", desc: "Purchasing a property" },
                  { title: "Rent a Home", val: "Rent", desc: "Finding a rental space" },
                  { title: "Investment", val: "Invest", desc: "Real estate investment" },
                ].map((opt) => (
                  <button
                    key={opt.val}
                    type="button"
                    onClick={() => setLookingFor(opt.val)}
                    className={cn(
                      "flex flex-col p-4 rounded-xl border text-left transition-all space-y-1",
                      lookingFor === opt.val ? "border-primary bg-primary/10 ring-1 ring-primary" : "border-border hover:bg-muted"
                    )}
                  >
                    <span className="font-semibold text-sm">{opt.title}</span>
                    <span className="text-xs text-muted-foreground">{opt.desc}</span>
                  </button>
                ))}
              </div>
              <Field>
                <FieldLabel htmlFor="city">Preferred City / Neighborhood</FieldLabel>
                <Input
                  id="city"
                  placeholder="e.g. New York, Downtown"
                  value={preferredCity}
                  onChange={(e) => setPreferredCity(e.target.value)}
                />
              </Field>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <div>
                <h2 className="text-xl font-bold tracking-tight">Your Budget Range</h2>
                <p className="text-sm text-muted-foreground">Help us recommend properties within your budget limit.</p>
              </div>
              <FieldGroup>
                <div className="grid grid-cols-2 gap-4">
                  <Field>
                    <FieldLabel htmlFor="min-price">Min Price ($)</FieldLabel>
                    <Input
                      id="min-price"
                      type="number"
                      placeholder="100,000"
                      value={priceMin}
                      onChange={(e) => setPriceMin(e.target.value)}
                    />
                  </Field>
                  <Field>
                    <FieldLabel htmlFor="max-price">Max Price ($)</FieldLabel>
                    <Input
                      id="max-price"
                      type="number"
                      placeholder="1,000,000"
                      value={priceMax}
                      onChange={(e) => setPriceMax(e.target.value)}
                    />
                  </Field>
                </div>
              </FieldGroup>
            </div>
          )}
        </>
      )}

      {/* RENDER AGENT STEPS */}
      {role === "AGENT" && (
        <>
          {step === 1 && (
            <div className="space-y-4">
              <div>
                <h2 className="text-xl font-bold tracking-tight">Agency Information</h2>
                <p className="text-sm text-muted-foreground">Provide details about your real estate business or brokerage.</p>
              </div>
              <FieldGroup>
                <Field>
                  <FieldLabel htmlFor="agency">Agency / Brokerage Name</FieldLabel>
                  <Input
                    id="agency"
                    placeholder="e.g. Apex Real Estate Corp"
                    value={agencyName}
                    onChange={(e) => setAgencyName(e.target.value)}
                  />
                </Field>
                <Field>
                  <FieldLabel htmlFor="license">License / Registration Number</FieldLabel>
                  <Input
                    id="license"
                    placeholder="e.g. RE-987654321"
                    value={licenseNumber}
                    onChange={(e) => setLicenseNumber(e.target.value)}
                  />
                </Field>
              </FieldGroup>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <div>
                <h2 className="text-xl font-bold tracking-tight">Experience & Specialization</h2>
                <p className="text-sm text-muted-foreground">Show potential clients your area of expertise.</p>
              </div>
              <FieldGroup>
                <Field>
                  <FieldLabel htmlFor="exp">Years of Experience</FieldLabel>
                  <Input
                    id="exp"
                    type="number"
                    placeholder="e.g. 5"
                    value={experienceYears}
                    onChange={(e) => setExperienceYears(e.target.value)}
                  />
                </Field>
                <Field>
                  <FieldLabel>Primary Focus</FieldLabel>
                  <div className="grid grid-cols-3 gap-2">
                    {["Residential", "Commercial", "Luxury Properties"].map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setSpecialization(s)}
                        className={cn(
                          "py-2 px-3 text-xs font-medium rounded-md border transition-all text-center",
                          specialization === s ? "border-primary bg-primary/10 text-primary font-semibold" : "border-border hover:bg-muted text-muted-foreground"
                        )}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </Field>
              </FieldGroup>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <div>
                <h2 className="text-xl font-bold tracking-tight">Current Portfolio</h2>
                <p className="text-sm text-muted-foreground">How many active listings are you currently managing?</p>
              </div>
              <Field>
                <FieldLabel htmlFor="active-listings">Active Listings Count</FieldLabel>
                <Input
                  id="active-listings"
                  type="number"
                  placeholder="e.g. 12"
                  value={activeListings}
                  onChange={(e) => setActiveListings(e.target.value)}
                />
              </Field>
            </div>
          )}
        </>
      )}

      {/* RENDER HOMEOWNER STEPS */}
      {role === "HOMEOWNER" && (
        <>
          {step === 1 && (
            <div className="space-y-4">
              <div>
                <h2 className="text-xl font-bold tracking-tight">Property Type</h2>
                <p className="text-sm text-muted-foreground">Select the type of home you own.</p>
              </div>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { title: "Apartment", val: "Apartment", desc: "Flat or Condo" },
                  { title: "Villa", val: "Villa", desc: "Single-family house" },
                  { title: "Townhouse", val: "Townhouse", desc: "Multi-story home" },
                ].map((p) => (
                  <button
                    key={p.val}
                    type="button"
                    onClick={() => setPropertyType(p.val)}
                    className={cn(
                      "flex flex-col p-4 rounded-xl border text-left transition-all space-y-1",
                      propertyType === p.val ? "border-primary bg-primary/10 ring-1 ring-primary" : "border-border hover:bg-muted"
                    )}
                  >
                    <span className="font-semibold text-sm">{p.title}</span>
                    <span className="text-xs text-muted-foreground">{p.desc}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <div>
                <h2 className="text-xl font-bold tracking-tight">Your Intent</h2>
                <p className="text-sm text-muted-foreground">What would you like to achieve on Viva Home?</p>
              </div>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { title: "Selling Home", val: "Selling" },
                  { title: "Renting Out", val: "Renting" },
                  { title: "Get Valuation", val: "Valuation" },
                ].map((i) => (
                  <button
                    key={i.val}
                    type="button"
                    onClick={() => setIntent(i.val)}
                    className={cn(
                      "p-4 rounded-xl border text-center font-semibold text-sm transition-all",
                      intent === i.val ? "border-primary bg-primary/10 ring-1 ring-primary" : "border-border hover:bg-muted text-muted-foreground"
                    )}
                  >
                    {i.title}
                  </button>
                ))}
              </div>
              <Field>
                <FieldLabel htmlFor="loc">Property Location</FieldLabel>
                <Input
                  id="loc"
                  placeholder="e.g. 742 Evergreen Terrace, Springfield"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                />
              </Field>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <div>
                <h2 className="text-xl font-bold tracking-tight">Estimated Property Value</h2>
                <p className="text-sm text-muted-foreground">Give an approximate market value for your property.</p>
              </div>
              <Field>
                <FieldLabel htmlFor="est-val">Estimated Value ($)</FieldLabel>
                <Input
                  id="est-val"
                  type="number"
                  placeholder="e.g. 450,000"
                  value={estimatedValue}
                  onChange={(e) => setEstimatedValue(e.target.value)}
                />
              </Field>
            </div>
          )}
        </>
      )}

      {/* Wizard Footer Controls */}
      <div className="flex items-center justify-between pt-4 border-t border-border">
        {step > 1 ? (
          <Button
            type="button"
            variant="outline"
            onClick={() => setStep((s) => s - 1)}
            disabled={loading}
          >
            Back
          </Button>
        ) : (
          <div />
        )}

        {step < totalSteps ? (
          <Button type="button" onClick={() => setStep((s) => s + 1)}>
            Continue
          </Button>
        ) : (
          <Button type="button" disabled={loading} onClick={handleSubmit}>
            {loading ? "Saving Profile..." : "Complete Setup"}
          </Button>
        )}
      </div>
    </div>
  )
}
