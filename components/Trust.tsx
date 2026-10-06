export default function Trust() {
  const pillars = [
    {
      title: "Healthcare Expertise",
      text: "Anchored in pharmacological knowledge, clinical product integrity, and an understanding of provider needs across specialty areas."
    },
    {
      title: "Cross-Border Collaboration",
      text: "Bridging global manufacturing rigor with local market realities through responsive communication and transparent governance."
    },
    {
      title: "Local Relationships",
      text: "Cultivated through sustained, direct relationships with healthcare practitioners, clinic administrators, and commercial distributors."
    },
    {
      title: "Long-Term Partnerships",
      text: "Focused on enduring market presence and steady brand equity rather than quick transactional exchanges."
    },
    {
      title: "Practical Execution",
      text: "Real-world supply-chain navigation that accounts for local logistics, customs clearance, and prompt hospital delivery."
    }
  ];

  return (
    <section className="section-padding bg-white border-b border-slate-200/60">
      <div className="container mx-auto">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <p className="text-primary font-bold tracking-widest text-xs uppercase mb-3">
            Our Foundation
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 tracking-tight mb-5">
            Built Around Relationships. Driven by Healthcare Impact.
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            In African healthcare, success depends on trust, credibility, and dependability. We hold ourselves to uncompromising standards of transparency and clinical responsibility.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 max-w-5xl mx-auto">
          {pillars.map((pillar, idx) => (
            <div
              key={pillar.title}
              className={`p-7 rounded-2xl border border-slate-200 bg-white shadow-xs hover:border-primary/40 transition-all ${
                idx === 3 ? "md:col-span-1" : ""
              } ${idx === 4 ? "md:col-span-2 lg:col-span-2" : ""}`}
            >
              <div className="flex items-center gap-3 mb-3">
                <span className="w-2.5 h-2.5 rounded-full bg-primary" />
                <h3 className="text-lg font-bold text-slate-900 tracking-tight">
                  {pillar.title}
                </h3>
              </div>
              <p className="text-slate-600 text-sm leading-relaxed">
                {pillar.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
