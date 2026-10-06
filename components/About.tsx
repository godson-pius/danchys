import Link from "next/link";

export default function About() {
  return (
    <section id="about" className="section-padding bg-slate-50 border-b border-slate-200/60">
      <div className="container mx-auto">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <p className="text-primary font-bold tracking-widest text-xs uppercase mb-3">
            About Danchys Global Link
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 tracking-tight mb-5">
            Grounded Local Knowledge. Global Healthcare Standards.
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Danchys Global Link is a Lagos-based pharmaceutical and medical supply company built on practical knowledge of Nigeria&apos;s healthcare market, Idumota&apos;s pharmaceutical ecosystem, pharmacology, and supply-chain operations.
          </p>
        </div>

        {/* Narrative Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16 items-start">
          {/* Main Story */}
          <div className="lg:col-span-7 bg-white p-8 sm:p-10 rounded-3xl border border-slate-200/80 shadow-xs space-y-6">
            <div>
              <h3 className="text-xl font-bold text-slate-900 mb-3 tracking-tight">
                Who We Are & What We Solve
              </h3>
              <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
                For international manufacturers, expanding into West Africa often presents steep hurdles: opaque distribution channels, counterfeit risks, and regulatory complexity. For local healthcare facilities, securing authentic, hard-to-find medications on schedule is an ongoing clinical challenge.
              </p>
              <p className="text-slate-600 leading-relaxed text-sm sm:text-base mt-3">
                Danchys Global bridges this divide. Built from within Lagos&apos;s vibrant commercial medical sector and grounded in pharmaceutical science, we operate as a dependable link connecting verified global production with frontline Nigerian care providers.
              </p>
            </div>

            <div className="pt-6 border-t border-slate-100">
              <h3 className="text-xl font-bold text-slate-900 mb-3 tracking-tight">
                Why Nigeria & Africa Matter
              </h3>
              <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
                Nigeria represents one of the largest and most dynamic healthcare markets on the African continent. Accelerating demand for specialized pharmaceuticals—including oncology, nephrology, fertility support, and chronic disease therapies—requires experienced local partners capable of handling cold-chain requirements and navigating high-velocity trading hubs like Idumota.
              </p>
            </div>

            <div className="pt-6 border-t border-slate-100">
              <h3 className="text-xl font-bold text-slate-900 mb-3 tracking-tight">
                Who We Serve
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-slate-700">
                <div className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <span className="w-2 h-2 rounded-full bg-primary shrink-0" />
                  <span>Tertiary & Private Hospitals</span>
                </div>
                <div className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <span className="w-2 h-2 rounded-full bg-primary shrink-0" />
                  <span>Fertility & Specialist Clinics</span>
                </div>
                <div className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <span className="w-2 h-2 rounded-full bg-primary shrink-0" />
                  <span>Retail & Community Pharmacies</span>
                </div>
                <div className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <span className="w-2 h-2 rounded-full bg-primary shrink-0" />
                  <span>Global Healthcare Manufacturers</span>
                </div>
              </div>
            </div>
          </div>

          {/* Mission & Goal Cards */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-primary text-white p-8 sm:p-9 rounded-3xl shadow-md shadow-primary/20 relative overflow-hidden">
              <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center mb-5 text-white">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xs uppercase tracking-widest font-bold text-blue-200 mb-2">
                Our Mission
              </h3>
              <p className="text-white text-base sm:text-lg font-medium leading-relaxed">
                &ldquo;To make quality medicines and medical supplies reliably available to Nigerian healthcare providers by connecting trusted manufacturers with responsive, transparent, and dependable local supply.&rdquo;
              </p>
            </div>

            <div className="bg-white p-8 sm:p-9 rounded-3xl border border-slate-200/80 shadow-xs">
              <div className="w-10 h-10 rounded-xl bg-accent/10 text-accent flex items-center justify-center mb-5">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xs uppercase tracking-widest font-bold text-slate-400 mb-2">
                Our Strategic Goal
              </h3>
              <p className="text-slate-800 text-sm sm:text-base leading-relaxed">
                To become a leading Nigerian market-entry and distribution partner for international healthcare manufacturers, while serving as a first-call supplier for hospitals, pharmacies, fertility clinics, specialist centres, and other healthcare providers.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-slate-200 flex items-center justify-between gap-4">
              <div>
                <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                  Partner with Us
                </div>
                <div className="text-sm font-bold text-slate-900">
                  Ready to collaborate?
                </div>
              </div>
              <Link
                href="#contact"
                className="btn-primary py-2 px-5 text-sm"
              >
                Get in Touch
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
