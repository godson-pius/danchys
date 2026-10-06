export default function WhyDanchys() {
  const advantages = [
    {
      num: "01",
      title: "Local Market Knowledge",
      description:
        "Built on practical, ground-level understanding of Nigeria's pharmaceutical commercial ecosystems, Idumota trading networks, and institutional hospital purchasing cycles."
    },
    {
      num: "02",
      title: "International Perspective",
      description:
        "Aligning local operations with international commercial standards, transparent documentation, compliance integrity, and professional cross-border communication."
    },
    {
      num: "03",
      title: "Strategic Partnerships",
      description:
        "Established access to key healthcare providers across Nigeria, including specialist clinics, fertility centres, hospital networks, and reputable community distributors."
    },
    {
      num: "04",
      title: "Healthcare Focus",
      description:
        "Exclusively dedicated to pharmaceuticals, essential medical supplies, and clinical consumables—ensuring specialized pharmacovigilance and dedicated market attention."
    },
    {
      num: "05",
      title: "Execution-Oriented Approach",
      description:
        "Pragmatic, responsive, and dependable fulfillment operations that eliminate guesswork and keep supply chains moving reliably from port to clinic."
    }
  ];

  return (
    <section id="why-danchys" className="section-padding bg-white">
      <div className="container mx-auto">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <p className="text-primary font-bold tracking-widest text-xs uppercase mb-3">
            Competitive Advantage
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 tracking-tight mb-5">
            Why Danchys Global?
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            International manufacturers and local healthcare institutions partner with us for grounded commercial execution, reliable delivery, and transparent collaboration.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {advantages.map((item, index) => (
            <div
              key={item.num}
              className={`p-8 rounded-2xl border border-slate-200/80 bg-slate-50/50 hover:bg-white hover:shadow-md hover:border-primary/40 transition-all ${
                index === 4 ? "md:col-span-2 lg:col-span-1" : ""
              }`}
            >
              <div className="flex items-center justify-between mb-6">
                <span className="text-2xl font-black text-primary/70 tracking-tight">
                  {item.num}
                </span>
                <span className="w-8 h-8 rounded-full bg-primary-light flex items-center justify-center">
                  <span className="w-2 h-2 rounded-full bg-primary" />
                </span>
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3 tracking-tight">
                {item.title}
              </h3>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
