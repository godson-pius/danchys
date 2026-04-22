export default function Process() {
  const steps = [
    {
      title: "Client Request",
      description: "Send us your specific request or a comprehensive drug list via our form or WhatsApp.",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      )
    },
    {
      title: "Global Sourcing",
      description: "We leverage our international network in India, Turkey, and China to find the best quality and price.",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
        </svg>
      )
    },
    {
      title: "Agreement & Payment",
      description: "Transparency is key. We provide a detailed quotation followed by an agreement and initial part payment.",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      )
    },
    {
      title: "Fast Procurement",
      description: "Our logistics team ensures swift procurement and safe delivery to your hospital or pharmacy door.",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      )
    },
    {
      title: "Growth Partnership",
      description: "We don't just supply; we partner. Enjoy consistent stock availability and priority sourcing for hard-to-find drugs.",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
        </svg>
      )
    }
  ];

  return (
    <section id="process" className="section-padding overflow-hidden bg-slate-900 text-white">
      <div className="container mx-auto">
        <div className="flex flex-col lg:flex-row items-end justify-between mb-20 gap-8">
          <div className="max-w-2xl">
            <h2 className="text-primary font-bold tracking-widest text-sm uppercase mb-4">The Workflow</h2>
            <h3 className="text-4xl md:text-5xl font-bold leading-tight">
              A <span className="text-primary italic">Seamless</span> Journey from Request to Delivery
            </h3>
          </div>
          <p className="text-slate-400 text-lg max-w-sm">
            We've refined our procurement process to be as fast, transparent, and reliable as possible.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {steps.map((step, index) => (
            <div
              key={index}
              className="relative group p-8 bg-white/5 border border-white/10 rounded-3xl hover:bg-white/10 hover:border-primary/50 transition-all duration-500 flex flex-col h-full"
            >
              <div className="text-6xl font-black text-white/5 absolute top-4 right-6 group-hover:text-primary/10 transition-colors">
                0{index + 1}
              </div>

              <div className="w-14 h-14 bg-primary/20 text-primary rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                {step.icon}
              </div>

              <h4 className="text-xl font-bold mb-4 group-hover:text-primary transition-colors">
                {step.title}
              </h4>

              <p className="text-slate-400 text-sm leading-relaxed mb-6">
                {step.description}
              </p>

              <div className="mt-auto pt-4 border-t border-white/5">
                <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500 group-hover:text-primary transition-colors">
                  Phase 0{index + 1}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Visual Connector for Desktop */}
        <div className="hidden lg:flex justify-around mt-12 px-10">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="flex-1 flex items-center justify-center">
              <div className="w-full h-px bg-linear-to-r from-transparent via-primary/30 to-transparent" />
              <div className="w-2 h-2 rounded-full bg-primary/40 mx-2" />
              <div className="w-full h-px bg-linear-to-r from-transparent via-primary/30 to-transparent" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
