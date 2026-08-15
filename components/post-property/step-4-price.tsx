"use client"

import { PostPropertyFormData } from "@/lib/post-property-types"

interface Step4Props {
  data: PostPropertyFormData
  onChange: (updates: Partial<PostPropertyFormData>) => void
}

export function Step4Price({ data, onChange }: Step4Props) {
  function toggleCost(id: string) {
    const updated = data.additionalCosts.map((c) =>
      c.id === id ? { ...c, enabled: !c.enabled } : c
    )
    onChange({ additionalCosts: updated })
  }

  function updateCostAmount(id: string, amount: string) {
    const updated = data.additionalCosts.map((c) =>
      c.id === id ? { ...c, amount } : c
    )
    onChange({ additionalCosts: updated })
  }

  return (
    <div className="space-y-6">
      <div>
        <span className="text-label-caps text-[10px] text-primary tracking-widest block mb-1">
          Step 4 of 12 — Price & Costs
        </span>
        <h2 className="font-sans font-semibold text-2xl text-foreground tracking-wide">
          {data.offering === "rent" ? "Rent & Additional Costs" : "Sale Price & Fees"}
        </h2>
        <p className="font-serif text-xs text-muted-foreground mt-1">
          Explicit pricing helps Viva compare advertised costs with actual tenant experiences.
        </p>
      </div>

      {/* Main Price */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="font-sans font-semibold text-xs tracking-wider uppercase text-foreground block">
            {data.offering === "rent" ? "Monthly Rent (ETB)" : "Sale Price (ETB)"} <span className="text-primary">*</span>
          </label>
          <div className="relative">
            <input
              type="text"
              value={data.price}
              onChange={(e) => onChange({ price: e.target.value })}
              placeholder="35,000"
              className="w-full px-4 py-3 rounded-xl bg-card border border-border/80 text-foreground font-sans text-lg font-bold placeholder:text-muted-foreground/60 focus:outline-none focus:border-primary pr-16"
            />
            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-sans text-muted-foreground">
              ETB
            </span>
          </div>
        </div>

        {data.offering === "rent" && (
          <div className="space-y-2">
            <label className="font-sans font-semibold text-xs tracking-wider uppercase text-foreground block">
              Payment Frequency
            </label>
            <select
              value={data.paymentFrequency}
              onChange={(e) => onChange({ paymentFrequency: e.target.value })}
              className="w-full px-4 py-3.5 rounded-xl bg-card border border-border/80 text-foreground font-sans text-sm focus:outline-none focus:border-primary"
            >
              <option>Monthly</option>
              <option>Quarterly (3 Months)</option>
              <option>Bi-Annual (6 Months)</option>
              <option>Annual (1 Year)</option>
            </select>
          </div>
        )}
      </div>

      {/* Additional Fees breakdown */}
      <div className="space-y-3 pt-2">
        <h3 className="font-sans font-semibold text-sm text-foreground tracking-wide">
          Additional Costs & Fees
        </h3>

        <div className="space-y-3">
          {data.additionalCosts.map((cost) => (
            <div
              key={cost.id}
              className="p-4 rounded-xl bg-card border border-border/60 flex items-center justify-between gap-4"
            >
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={cost.enabled}
                  onChange={() => toggleCost(cost.id)}
                  className="size-4 accent-primary rounded border-border"
                />
                <span className="font-sans text-sm text-foreground">{cost.name}</span>
              </label>

              {cost.enabled && (
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={cost.amount}
                    onChange={(e) => updateCostAmount(cost.id, e.target.value)}
                    placeholder="Amount"
                    className="w-28 px-3 py-1.5 rounded-lg bg-background border border-border text-foreground font-sans text-xs text-right"
                  />
                  <span className="text-xs font-sans text-muted-foreground">ETB</span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
