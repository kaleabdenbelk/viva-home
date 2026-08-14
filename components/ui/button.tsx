import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center rounded-3xl border border-transparent font-sans text-button-label text-xs tracking-[0.15em] uppercase whitespace-nowrap transition-all duration-400 ease-in-out outline-none select-none focus-visible:ring-1 focus-visible:ring-[#7d571d] disabled:pointer-events-none disabled:opacity-50 cursor-pointer [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "bg-[#000000] text-[#fcf9f4] hover:bg-[#171a2f] hover:text-[#ffffff]",
        outline:
          "border-[#7d571d] bg-transparent text-[#1c1c19] hover:bg-[#7d571d] hover:text-[#ffffff]",
        secondary:
          "bg-[#ffcc87] text-[#7a541a] hover:bg-[#7d571d] hover:text-[#ffffff]",
        ghost:
          "border border-transparent hover:border-[#7d571d] hover:bg-[#f0ede9] text-[#1c1c19]",
        destructive:
          "bg-[#ba1a1a] text-[#ffffff] hover:bg-[#93000a]",
        link: "text-[#7d571d] underline-offset-4 hover:underline",
      },
      size: {
        default:
          "h-11 px-6 py-3 gap-2",
        xs: "h-7 px-3 py-1 text-[10px] gap-1",
        sm: "h-9 px-4 py-2 text-xs gap-1.5",
        lg: "h-14 px-8 py-4 text-sm gap-2.5",
        icon: "size-11",
        "icon-xs": "size-7",
        "icon-sm": "size-9",
        "icon-lg": "size-14",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = "default",
  size = "default",
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
