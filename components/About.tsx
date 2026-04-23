export default function About() {
  return (
    <section id="about" className="section-padding">
      <div className="container mx-auto">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-center">
          <div className="lg:w-1/2 w-full">
            <div className="relative">
              <div className="w-full h-[300px] md:h-[500px] bg-slate-200 rounded-3xl overflow-hidden relative z-10">
                {/* Placeholder for an image or I can generate another one if needed */}
                <div className="absolute inset-0 bg-primary/10 flex items-center justify-center p-6 text-center">
                  <span className="text-primary/40 font-bold text-2xl md:text-4xl">DANCHYS GLOBAL</span>
                </div>
              </div>
              <div className="absolute -bottom-4 -right-4 md:-bottom-8 md:-right-8 w-32 h-32 md:w-48 md:h-48 bg-accent rounded-3xl z-0 opacity-20 animate-pulse" />
              <div className="absolute -top-4 -left-4 md:-top-8 md:-left-8 w-24 h-24 md:w-32 md:h-32 bg-primary rounded-full z-0 opacity-10" />
            </div>
          </div>
          
          <div className="lg:w-1/2 w-full">
            <h2 className="text-primary font-bold tracking-widest text-sm uppercase mb-4 text-center lg:text-left">Who We Are</h2>
            <h3 className="text-3xl md:text-5xl font-bold text-slate-900 mb-8 text-center lg:text-left">Building a Globally Recognized Supply Partner</h3>
            
            <div className="space-y-8">
              <div>
                <h4 className="text-xl font-bold text-slate-900 mb-3 flex items-center gap-3">
                  <span className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center text-sm">01</span>
                  Our Mission
                </h4>
                <p className="text-slate-600 leading-relaxed pl-11">
                  To become a trusted global partner in medical supply by delivering reliable, affordable, and high-quality pharmaceutical products and consumables to healthcare institutions.
                </p>
              </div>

              <div>
                <h4 className="text-xl font-bold text-slate-900 mb-3 flex items-center gap-3">
                  <span className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center text-sm">02</span>
                  Our Vision
                </h4>
                <p className="text-slate-600 leading-relaxed pl-11">
                  To build a globally recognized medical supply company that bridges the gap between international manufacturers and healthcare providers across Africa.
                </p>
              </div>

              <div className="pt-8 grid grid-cols-2 gap-6">
                <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
                  <div className="text-3xl font-bold text-primary mb-1">Global</div>
                  <div className="text-sm text-slate-500 font-medium">Sourcing Network</div>
                </div>
                <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
                  <div className="text-3xl font-bold text-accent mb-1">Quality</div>
                  <div className="text-sm text-slate-500 font-medium">Commitment</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
