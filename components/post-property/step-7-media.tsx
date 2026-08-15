"use client"

import Image from "next/image"
import { PostPropertyFormData } from "@/lib/post-property-types"
import { cn } from "@/lib/utils"

interface Step7Props {
  data: PostPropertyFormData
  onChange: (updates: Partial<PostPropertyFormData>) => void
}

export function Step7Media({ data, onChange }: Step7Props) {
  const missingCategories = ["bathroom"].filter(
    (cat) => !data.images.some((img) => img.category === cat)
  )

  function setCover(id: string) {
    const updated = data.images.map((img) => ({
      ...img,
      isCover: img.id === id,
    }))
    onChange({ images: updated })
  }

  function removeImage(id: string) {
    const updated = data.images.filter((img) => img.id !== id)
    onChange({ images: updated })
  }

  return (
    <div className="space-y-6">
      <div>
        <span className="text-label-caps text-[10px] text-primary tracking-widest block mb-1">
          Step 7 of 12 — Photos & Videos
        </span>
        <h2 className="font-sans font-semibold text-2xl text-foreground tracking-wide">
          Show people the property
        </h2>
        <p className="font-serif text-xs text-muted-foreground mt-1">
          High quality photos increase viewing requests by up to 3x.
        </p>
      </div>

      {/* Missing room hint banner */}
      {missingCategories.length > 0 && (
        <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-serif flex items-center justify-between">
          <span>💡 Recommended: Your listing doesn&apos;t have a bathroom photo yet.</span>
          <span className="font-sans text-[10px] uppercase tracking-wider">Optional</span>
        </div>
      )}

      {/* Upload Dropzone */}
      <div className="p-8 rounded-2xl bg-card border-2 border-dashed border-border/80 text-center hover:border-primary/60 transition-colors cursor-pointer space-y-2">
        <div className="size-12 rounded-full bg-primary/10 text-primary mx-auto flex items-center justify-center font-bold text-xl">
          📸
        </div>
        <div className="font-sans font-semibold text-sm text-foreground">
          Drag & Drop property photos or click to browse
        </div>
        <p className="font-serif text-xs text-muted-foreground">
          Supports JPG, PNG, WEBP, and MP4 videos (Max 25MB per file)
        </p>
      </div>

      {/* Current Uploaded Grid */}
      <div className="space-y-3">
        <h3 className="font-sans font-semibold text-sm text-foreground">
          Uploaded Media ({data.images.length})
        </h3>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {data.images.map((img) => (
            <div
              key={img.id}
              className={cn(
                "relative aspect-video rounded-xl overflow-hidden border bg-black group",
                img.isCover ? "border-primary ring-2 ring-primary/40" : "border-border/60"
              )}
            >
              <Image src={img.url} alt="" fill className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-90" />

              {/* Cover badge */}
              {img.isCover && (
                <span className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-primary text-primary-foreground text-[9px] font-sans tracking-widest uppercase font-bold">
                  Cover Image
                </span>
              )}

              {/* Actions */}
              <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between text-white text-[10px] font-sans">
                <span className="uppercase tracking-wider opacity-80">{img.category}</span>
                <div className="flex items-center gap-1">
                  {!img.isCover && (
                    <button
                      type="button"
                      onClick={() => setCover(img.id)}
                      className="px-2 py-0.5 rounded bg-white/20 hover:bg-white/40"
                    >
                      Make Cover
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => removeImage(img.id)}
                    className="p-1 rounded bg-destructive/80 hover:bg-destructive text-white"
                  >
                    ✕
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
