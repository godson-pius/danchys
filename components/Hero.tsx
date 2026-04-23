import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative min-h-[600px] md:h-screen md:min-h-[700px] flex items-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/medical_supply_hero_1776813833638.png"
          alt="Danchys Global Medical Supply"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-linear-to-r from-white via-white/90 md:via-white/80 to-transparent z-10" />
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-20 pt-20 md:pt-0">
        <div className="max-w-2xl">
          <div className="inline-block py-1 px-3 rounded-full bg-primary-light text-primary text-xs md:text-sm font-semibold mb-6">
            Trusted Medical Sourcing & Supply
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold text-slate-900 leading-[1.2] md:leading-[1.1] mb-6">
            Delivering Health, <span className="text-primary">Connecting</span> Supply Chains.
          </h1>
          <p className="text-base md:text-xl text-slate-600 mb-10 leading-relaxed max-w-lg">
            Danchys Global is a fast-growing medical sourcing and supply company committed to providing hospitals and clinics with reliable access to high-quality pharmaceutical products.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a href="#contact" className="btn-primary text-center">
              Request a Quotation
            </a>
            <a href="#services" className="btn-secondary text-center">
              Explore Our Services
            </a>
          </div>

          <div className="mt-12 md:mt-16 flex flex-wrap items-center gap-4 md:gap-8 grayscale opacity-60">
            {/* Sourcing Partners placeholder indicators */}
            <span className="font-bold text-slate-400 text-sm md:text-base uppercase tracking-wider">India</span>
            <span className="font-bold text-slate-400 text-sm md:text-base uppercase tracking-wider">Turkey</span>
            <span className="font-bold text-slate-400 text-sm md:text-base uppercase tracking-wider">China</span>
            <span className="font-bold text-slate-400 text-sm md:text-base uppercase tracking-wider">Nigeria</span>
          </div>
        </div>
      </div>
    </section>
  );
}
