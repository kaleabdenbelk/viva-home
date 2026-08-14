"use client"

import { Button } from "@/components/ui/button"

export default function Page() {
  return (
    <div className="min-h-screen bg-surface text-on-surface">
      {/* Header / Navigation */}
      <header className="border-b border-outline-variant/40 px-6 lg:px-20 py-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full border border-secondary flex items-center justify-center text-xs font-sans font-semibold tracking-widest text-secondary uppercase">
            AP
          </div>
          <span className="font-sans font-light tracking-[0.2em] text-lg uppercase text-primary">
            Aethelgard & Co.
          </span>
        </div>

        <nav className="hidden md:flex items-center gap-10 font-sans text-label-caps text-on-surface-variant">
          <a href="#estates" className="hover:text-secondary transition-luxury">Residences</a>
          <a href="#architecture" className="hover:text-secondary transition-luxury">Architecture</a>
          <a href="#philosophy" className="hover:text-secondary transition-luxury">Philosophy</a>
          <a href="#contact" className="hover:text-secondary transition-luxury">Private Inquiries</a>
        </nav>

        <Button variant="outline" size="sm">
          Reserve Viewing
        </Button>
      </header>

      {/* Hero Section */}
      <section className="px-6 lg:px-20 py-24 max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Asymmetric Offset Headline */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <div className="flex items-center gap-4">
            <span className="h-[1px] w-12 bg-secondary" />
            <span className="text-label-caps text-secondary">Architectural Prestige Collection</span>
          </div>

          <h1 className="text-display-lg font-light text-primary uppercase tracking-[0.08em] leading-tight">
            Structure <br />
            <span className="italic font-serif font-normal text-gold-gradient normal-case">meets</span> <br />
            Sanctuary
          </h1>

          <p className="text-body-lg text-on-surface-variant max-w-xl">
            Curated ultra-luxury architectural masterworks. Defined by thin deliberate geometry, 
            expansive spatial rhythm, and natural tactile parchment tones.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-4">
            <Button variant="default" size="lg">
              Explore Portfolio
            </Button>
            <Button variant="outline" size="lg">
              Download Monograph
            </Button>
          </div>
        </div>

        {/* Hero Image Container with Stamp Badge */}
        <div className="lg:col-span-5 relative">
          <div className="relative border border-outline-variant p-3 bg-surface-container-low shadow-architectural rounded-3xl">
            <img
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80"
              alt="Architectural Masterwork Villa"
              className="w-full h-[480px] object-cover rounded-2xl"
            />

            {/* Overlapping Parchment Spec Container */}
            <div className="absolute -bottom-8 -left-6 right-6 bg-surface p-6 border border-outline-variant shadow-architectural-lg rounded-2xl">
              <span className="text-label-caps text-secondary block mb-1">Estate No. 048</span>
              <h3 className="font-sans font-light text-xl uppercase tracking-wider text-primary">
                Villa Solis & Grand Atelier
              </h3>
              <p className="text-body-md text-on-surface-variant text-sm mt-1">
                Engadin Valley, Swiss Alps — CHF 42,500,000
              </p>
            </div>

            {/* Circular Stamp Badge */}
            <div className="absolute -top-6 -right-6 w-20 h-20 rounded-full border border-secondary bg-surface flex flex-col items-center justify-center text-center p-2 shadow-architectural">
              <span className="text-[9px] font-sans font-semibold tracking-widest text-secondary uppercase leading-none">
                Bespoke
              </span>
              <span className="text-[11px] font-serif italic text-primary">
                2026
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Specs Bar Component */}
      <section className="bg-primary-container text-on-primary-container py-12 px-6 lg:px-20 mt-16 rounded-3xl mx-6 lg:mx-20">
        <div className="max-w-[1440px] mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-secondary/40">
          <div className="flex flex-col items-center text-center px-4">
            <span className="text-label-caps text-secondary-container mb-2">Total Living Area</span>
            <span className="text-headline-lg font-light text-on-primary">14,200 SQ FT</span>
            <span className="text-body-md text-xs text-on-primary-container mt-1">Bespoke Monolithic Concrete</span>
          </div>

          <div className="flex flex-col items-center text-center px-4">
            <span className="text-label-caps text-secondary-container mb-2">Private Grounds</span>
            <span className="text-headline-lg font-light text-on-primary">4.8 ACRES</span>
            <span className="text-body-md text-xs text-on-primary-container mt-1">Alpine Forest Perimeter</span>
          </div>

          <div className="flex flex-col items-center text-center px-4">
            <span className="text-label-caps text-secondary-container mb-2">Architectural Style</span>
            <span className="text-headline-lg font-light text-on-primary">MINIMALIST</span>
            <span className="text-body-md text-xs text-on-primary-container mt-1">Post-Modernist Precision</span>
          </div>

          <div className="flex flex-col items-center text-center px-4">
            <span className="text-label-caps text-secondary-container mb-2">Status</span>
            <span className="text-headline-lg font-light text-gold-gradient">AVAILABLE</span>
            <span className="text-body-md text-xs text-on-primary-container mt-1">Private Registry Only</span>
          </div>
        </div>
      </section>

      {/* Property Showcase Section */}
      <section id="estates" className="px-6 lg:px-20 py-32 max-w-[1440px] mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 border-b border-outline-variant/60 pb-8">
          <div>
            <span className="text-label-caps text-secondary mb-2 block">Curated Listings</span>
            <h2 className="text-display-md font-light uppercase tracking-wider text-primary">
              Featured Residences
            </h2>
          </div>
          <p className="text-body-md text-on-surface-variant max-w-md mt-4 md:mt-0">
            Each estate is verified for structural integrity, architectural significance, and absolute privacy.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {/* Card 1 */}
          <div className="group border border-outline-variant p-4 bg-surface-container-lowest transition-luxury hover:shadow-architectural-lg rounded-2xl">
            <div className="relative overflow-hidden mb-6 rounded-xl">
              <img
                src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80"
                alt="Minimalist Glass Residence"
                className="w-full h-[320px] object-cover transition-luxury group-hover:scale-105"
              />
              <div className="absolute top-4 left-4 bg-surface px-3 py-1 text-label-caps text-primary border border-outline rounded-full">
                New Construction
              </div>
            </div>
            <div className="p-2">
              <span className="text-label-caps text-secondary block mb-1">Kyoto, Japan</span>
              <h3 className="font-sans font-light text-2xl uppercase tracking-wide text-primary mb-2">
                The Kamo Pavilion
              </h3>
              <p className="text-body-md text-on-surface-variant mb-6">
                Cantilevered bamboo glasshouse floating over serene stone courtyard pools.
              </p>
              <div className="flex items-center justify-between border-t border-outline-variant/50 pt-4">
                <span className="text-label-caps text-primary">¥ 3,400,000,000</span>
                <Button variant="ghost" size="sm">Details</Button>
              </div>
            </div>
          </div>

          {/* Card 2 */}
          <div className="group border border-outline-variant p-4 bg-surface-container-lowest transition-luxury hover:shadow-architectural-lg rounded-2xl">
            <div className="relative overflow-hidden mb-6 rounded-xl">
              <img
                src="https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=800&q=80"
                alt="Brutalist Oceanfront Retreat"
                className="w-full h-[320px] object-cover transition-luxury group-hover:scale-105"
              />
              <div className="absolute top-4 left-4 bg-surface px-3 py-1 text-label-caps text-secondary border border-secondary rounded-full">
                Private Listing
              </div>
            </div>
            <div className="p-2">
              <span className="text-label-caps text-secondary block mb-1">Big Sur, California</span>
              <h3 className="font-sans font-light text-2xl uppercase tracking-wide text-primary mb-2">
                Cliffside Sanctuary
              </h3>
              <p className="text-body-md text-on-surface-variant mb-6">
                Board-formed concrete cliffs overlooking monolithic Pacific ocean vistas.
              </p>
              <div className="flex items-center justify-between border-t border-outline-variant/50 pt-4">
                <span className="text-label-caps text-primary">$ 28,000,000</span>
                <Button variant="ghost" size="sm">Details</Button>
              </div>
            </div>
          </div>

          {/* Card 3 */}
          <div className="group border border-outline-variant p-4 bg-surface-container-lowest transition-luxury hover:shadow-architectural-lg rounded-2xl">
            <div className="relative overflow-hidden mb-6 rounded-xl">
              <img
                src="https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=800&q=80"
                alt="Nordic Timber Estate"
                className="w-full h-[320px] object-cover transition-luxury group-hover:scale-105"
              />
              <div className="absolute top-4 left-4 bg-primary text-on-primary px-3 py-1 text-label-caps border border-primary rounded-full">
                Acquired
              </div>
            </div>
            <div className="p-2">
              <span className="text-label-caps text-secondary block mb-1">Oslo, Norway</span>
              <h3 className="font-sans font-light text-2xl uppercase tracking-wide text-primary mb-2">
                Fjordland Timber House
              </h3>
              <p className="text-body-md text-on-surface-variant mb-6">
                Charred cedar facade with triple-glazed floor-to-ceiling panoramic glass panels.
              </p>
              <div className="flex items-center justify-between border-t border-outline-variant/50 pt-4">
                <span className="text-label-caps text-on-surface-variant">Confidential</span>
                <Button variant="ghost" size="sm">Archive</Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Input Field & Inquiry Form Showcase */}
      <section id="contact" className="bg-surface-container-low border-y border-outline-variant py-28 px-6 lg:px-20">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-label-caps text-secondary mb-2 block">Discreet Consultation</span>
            <h2 className="text-display-md font-light uppercase tracking-wider text-primary">
              Private Inquiry
            </h2>
            <p className="text-body-lg text-on-surface-variant mt-4">
              Enter your credential details to access our unlisted off-market catalog.
            </p>
          </div>

          <form onSubmit={(e) => e.preventDefault()} className="space-y-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              {/* Rounded Input 1 */}
              <div className="flex flex-col gap-2">
                <label className="text-label-caps text-on-surface-variant">Full Legal Name</label>
                <input
                  type="text"
                  placeholder="e.g. Lord Alistair Vance"
                  className="bg-transparent border border-outline-variant rounded-2xl px-5 py-3 text-body-lg text-primary focus:border-secondary focus:outline-none transition-luxury"
                />
              </div>

              {/* Rounded Input 2 */}
              <div className="flex flex-col gap-2">
                <label className="text-label-caps text-on-surface-variant">Private Email Address</label>
                <input
                  type="email"
                  placeholder="vance@privateoffice.com"
                  className="bg-transparent border border-outline-variant rounded-2xl px-5 py-3 text-body-lg text-primary focus:border-secondary focus:outline-none transition-luxury"
                />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-label-caps text-on-surface-variant">Architectural Requirements & Portfolio Scope</label>
              <textarea
                rows={3}
                placeholder="Specify preferred regions, architectural style, or land scale..."
                className="bg-transparent border border-outline-variant rounded-2xl px-5 py-3 text-body-lg text-primary focus:border-secondary focus:outline-none transition-luxury resize-none"
              />
            </div>

            <div className="flex justify-center pt-6">
              <Button variant="default" size="lg" className="w-full md:w-auto px-16">
                Submit Private Request
              </Button>
            </div>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 lg:px-20 py-16 bg-primary text-on-primary">
        <div className="max-w-[1440px] mx-auto flex flex-col md:flex-row items-center justify-between gap-8 border-b border-on-primary-container/30 pb-12">
          <div>
            <span className="font-sans font-light tracking-[0.25em] text-2xl uppercase text-on-primary block mb-2">
              Architectural Prestige
            </span>
            <p className="text-body-md text-on-primary-container text-sm">
              Understated Luxury & Confident Restraint in Modern Architecture.
            </p>
          </div>

          <div className="flex gap-8 text-label-caps text-on-primary-container">
            <a href="#" className="hover:text-secondary-container transition-luxury">Geneva</a>
            <a href="#" className="hover:text-secondary-container transition-luxury">Tokyo</a>
            <a href="#" className="hover:text-secondary-container transition-luxury">London</a>
            <a href="#" className="hover:text-secondary-container transition-luxury">New York</a>
          </div>
        </div>

        <div className="max-w-[1440px] mx-auto pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-on-primary-container font-sans tracking-widest uppercase">
          <span>© 2026 Aethelgard & Co. All Rights Reserved.</span>
          <span>Designed with Architectural Precision</span>
        </div>
      </footer>
    </div>
  )
}

