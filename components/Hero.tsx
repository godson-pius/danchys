import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative pt-32 sm:pt-36 lg:pt-40 pb-16 lg:pb-24 bg-linear-to-b from-slate-50/80 via-white to-slate-50/60 overflow-hidden border-b border-slate-200/60">
      {/* Subtle ambient medical-blue background accents */}
      <div className="absolute top-0 right-0 w-[550px] h-[550px] bg-primary/5 rounded-full blur-3xl pointer-events-none -mr-24 -mt-24" />
      <div className="absolute bottom-10 left-10 w-[400px] h-[400px] bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Value Proposition & CTAs */}
          <div className="lg:col-span-7 max-w-2xl">
            {/* Context Badge */}
            <div className="inline-flex items-center gap-2.5 py-1.5 px-3.5 rounded-full bg-primary-light/80 border border-primary/20 text-primary text-xs sm:text-sm font-semibold mb-6 shadow-xs">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span>Pharmaceutical Supply & Market Entry Partner • Lagos, Nigeria</span>
            </div>

            {/* Headline */}
            <h1 className="text-3xl sm:text-5xl lg:text-5xl xl:text-6xl font-bold text-slate-900 tracking-tight leading-[1.12] mb-6">
              Connecting Global Healthcare Solutions to <span className="text-primary">Africa</span>.
            </h1>

            {/* Supporting Text */}
            <p className="text-base sm:text-lg text-slate-600 mb-8 leading-relaxed font-normal">
              Danchys Global helps international healthcare and pharmaceutical companies navigate market entry, partnerships, distribution, and growth opportunities across Africa.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mb-10">
              <Link
                href="#services"
                className="btn-primary text-center px-7 py-3.5 text-base flex items-center justify-center gap-2 group"
              >
                <span>Explore Our Services</span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4 group-hover:translate-x-0.5 transition-transform"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </Link>
              <Link
                href="#contact"
                className="btn-secondary text-center px-7 py-3.5 text-base"
              >
                Talk to Danchys
              </Link>
            </div>

            {/* Healthcare Domain Credibility Highlights */}
            <div className="pt-6 border-t border-slate-200/80 grid grid-cols-1 sm:grid-cols-3 gap-4 text-slate-700">
              <div className="flex items-start gap-2.5">
                <span className="w-5 h-5 rounded-md bg-primary-light text-primary flex items-center justify-center shrink-0 text-xs font-bold mt-0.5">
                  ✓
                </span>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900">
                    Idumota Hub
                  </h4>
                  <p className="text-xs text-slate-500">
                    Direct access to Nigeria&apos;s primary commercial pharma ecosystem.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <span className="w-5 h-5 rounded-md bg-primary-light text-primary flex items-center justify-center shrink-0 text-xs font-bold mt-0.5">
                  ✓
                </span>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900">
                    Clinical Reach
                  </h4>
                  <p className="text-xs text-slate-500">
                    Serving hospitals, specialist centres, and fertility clinics.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <span className="w-5 h-5 rounded-md bg-primary-light text-primary flex items-center justify-center shrink-0 text-xs font-bold mt-0.5">
                  ✓
                </span>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900">
                    Compliance
                  </h4>
                  <p className="text-xs text-slate-500">
                    Hands-on regulatory guidance and local documentation support.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Tangible Pharmaceutical & Market-Entry Visual Card */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Framed Image Container */}
              <div className="relative h-[340px] sm:h-[420px] lg:h-[460px] rounded-3xl overflow-hidden border border-slate-200/90 shadow-2xl bg-slate-100">
                <Image
                  src="/medical_supply_hero_1776813833638.png"
                  alt="Danchys Global pharmaceutical supply chain and healthcare logistics"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center"
                />
                <div className="absolute inset-0 bg-linear-to-t from-slate-950/70 via-slate-950/10 to-transparent" />

                {/* Bottom Overlay Info on Image */}
                <div className="absolute bottom-4 left-4 right-4 p-4 rounded-2xl bg-white/95 backdrop-blur-md border border-white/60 shadow-lg">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-emerald-500" />
                      Frontline Supply Network
                    </span>
                    <span className="text-[11px] font-semibold text-primary bg-primary-light px-2 py-0.5 rounded-full">
                      Lagos &bull; Nationwide
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1.5 text-[11px] text-slate-600 font-medium">
                    <span className="bg-slate-100 px-2 py-0.5 rounded-md">Chronic Therapeutics</span>
                    <span className="bg-slate-100 px-2 py-0.5 rounded-md">Fertility Medicines</span>
                    <span className="bg-slate-100 px-2 py-0.5 rounded-md">Clinical Consumables</span>
                  </div>
                </div>
              </div>

              {/* Floating Top Badge */}
              <div className="hidden sm:flex absolute -top-4 -left-4 items-center gap-3 bg-white py-2.5 px-4 rounded-2xl border border-slate-200 shadow-lg">
                <div className="w-8 h-8 rounded-xl bg-primary text-white flex items-center justify-center font-bold text-sm">
                  DG
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-900">
                    Trusted Sourcing Corridor
                  </div>
                  <div className="text-[10px] text-slate-500">
                    Transparent, dependable local supply
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
