import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-white pt-20 pb-10">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">D</span>
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-xl tracking-tight leading-none text-white">DANCHYS</span>
                <span className="text-[10px] font-medium tracking-[0.2em] uppercase text-primary">Global</span>
              </div>
            </Link>
            <p className="text-slate-400 leading-relaxed">
              Fast-growing medical sourcing and supply company committed to providing healthcare institutions with reliable access to high-quality products.
            </p>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-4 text-slate-400">
              <li><Link href="#services" className="hover:text-primary transition-colors">Services</Link></li>
              <li><Link href="#about" className="hover:text-primary transition-colors">About Us</Link></li>
              <li><Link href="#process" className="hover:text-primary transition-colors">Our Process</Link></li>
              <li><Link href="#contact" className="hover:text-primary transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6">Services</h4>
            <ul className="space-y-4 text-slate-400">
              <li>Pharmaceutical Supply</li>
              <li>Medical Consumables</li>
              <li>Global Sourcing</li>
              <li>Institutional Contracts</li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6">Newsletter</h4>
            <p className="text-slate-400 mb-4 text-sm">Stay updated with the latest in medical supply chains.</p>
            <div className="flex gap-2">
              <input type="email" placeholder="Email" className="bg-white/10 border-none rounded-lg px-4 py-2 text-sm grow focus:ring-1 focus:ring-primary outline-none" />
              <button className="bg-primary px-4 py-2 rounded-lg text-sm font-bold hover:bg-blue-600 transition-colors">Go</button>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500">
          <p>© {new Date().getFullYear()} Danchys Global. All rights reserved.</p>
          <div className="flex gap-8">
            <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
