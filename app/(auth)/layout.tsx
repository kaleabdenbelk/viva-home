import Image from "next/image"

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="grid min-h-svh lg:grid-cols-2">
      <div className="flex flex-col gap-4 p-6 md:p-10">
        <div className="flex justify-center gap-2 md:justify-start">
          <a href="/" className="flex items-center gap-2 font-medium">
            <img src="/logo.png" alt="Viva Home Logo" className="h-8 w-auto object-contain" />
          </a>
        </div>
        <div className="flex flex-1 items-center justify-center">
          <div className="w-full max-w-xs">{children}</div>
        </div>
      </div>
      <div className="relative hidden bg-zinc-900 lg:flex flex-col justify-between p-10 text-white dark:border-r">
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent z-10" />
        <img
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop"
          alt="Modern Architectural Interior"
          className="absolute inset-0 h-full w-full object-cover grayscale opacity-40"
        />
        <div className="relative z-20 flex items-center gap-3 text-lg font-medium">
          <img src="/logo.png" alt="Viva Home Logo" className="h-8 w-auto object-contain brightness-0 invert" />
        </div>
        <div className="relative z-20 mt-auto">
          <blockquote className="space-y-2">
            <p className="text-lg font-light leading-relaxed">
              &ldquo;Architectural perfection meets high-precision digital site foreman tools.&rdquo;
            </p>
            <footer className="text-sm text-zinc-400">Viva Design Systems</footer>
          </blockquote>
        </div>
      </div>
    </div>
  )
}
