export default function Process() {
  const steps = [
    {
      num: "01",
      title: "Understand",
      description: "We understand your product, objectives, and target market.",
      detail: "Evaluating clinical category, regulatory status, commercial viability, and optimal target channels.",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      )
    },
    {
      num: "02",
      title: "Strategize",
      description: "We develop a practical market-entry or growth strategy.",
      detail: "Defining channel architecture, pricing models, compliance timelines, and distribution pathways.",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      )
    },
    {
      num: "03",
      title: "Connect",
      description: "We identify and facilitate relevant local partnerships and opportunities.",
      detail: "Engaging hospital buyers, pharmacy distributors, and regulatory stakeholders on your behalf.",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
        </svg>
      )
    },
    {
      num: "04",
      title: "Execute",
      description: "We support implementation and help move opportunities forward.",
      detail: "Overseeing logistics, inventory fulfillment, transparent reporting, and continuous relationship stewardship.",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
        </svg>
      )
    }
  ];

  return (
    <section id="process" className="section-padding bg-slate-50 border-b border-slate-200/60">
      <div className="container mx-auto">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <p className="text-primary font-bold tracking-widest text-xs uppercase mb-3">
            Engagement Model
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 tracking-tight mb-5">
            Our 4-Step Process
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            A structured, transparent pathway designed to de-risk market expansion and build long-term operational success.
          </p>
        </div>

        {/* Desktop Horizontal Timeline */}
        <div className="hidden lg:block relative">
          {/* Connecting line */}
          <div className="absolute top-1/4 left-16 right-16 h-0.5 bg-slate-200 -translate-y-1/2 z-0" />

          <div className="grid grid-cols-4 gap-8 relative z-10">
            {steps.map((step) => (
              <div
                key={step.num}
                className="bg-white p-7 rounded-2xl border border-slate-200 shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-xl bg-primary text-white flex items-center justify-center shadow-sm shadow-primary/30">
                      {step.icon}
                    </div>
                    <span className="text-sm font-black text-slate-400">
                      {step.num}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-slate-900 mb-2 tracking-tight">
                    {step.title}
                  </h3>

                  <p className="text-slate-700 text-sm font-medium leading-snug mb-3">
                    {step.description}
                  </p>
                </div>

                <p className="text-xs text-slate-500 pt-3 border-t border-slate-100">
                  {step.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile / Tablet Vertical Timeline */}
        <div className="lg:hidden relative pl-6 sm:pl-8">
          {/* Vertical connecting line */}
          <div className="absolute left-3 sm:left-4 top-4 bottom-8 w-0.5 bg-slate-200" />

          <div className="space-y-6">
            {steps.map((step) => (
              <div key={step.num} className="relative">
                {/* Timeline node */}
                <div className="absolute -left-6 sm:-left-8 top-5 w-6 h-6 rounded-full bg-primary border-4 border-slate-100 flex items-center justify-center -translate-x-1/2 z-10" />

                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-primary">
                      Step {step.num}
                    </span>
                    <div className="text-primary">{step.icon}</div>
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 mb-1.5 tracking-tight">
                    {step.title}
                  </h3>

                  <p className="text-slate-700 text-sm font-medium mb-2">
                    {step.description}
                  </p>

                  <p className="text-xs text-slate-500 pt-2 border-t border-slate-100">
                    {step.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
