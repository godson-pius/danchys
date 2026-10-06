import Link from "next/link";

export default function Footer() {
  const navLinks = [
    { name: "Home", href: "#" },
    { name: "About", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Nigeria Market Entry", href: "#nigeria-market-entry" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <footer className="bg-slate-950 text-white pt-16 pb-12 border-t border-slate-900">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-white/10">
          {/* Brand & Tagline */}
          <div className="lg:col-span-5 space-y-4">
            <Link href="#" className="inline-flex items-center gap-3">
              <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-md shadow-primary/20">
                <span className="text-white font-black text-xl">D</span>
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-xl tracking-tight leading-none text-white">
                  DANCHYS
                </span>
                <span className="text-[10px] font-semibold tracking-[0.22em] uppercase text-primary">
                  Global
                </span>
              </div>
            </Link>

            <p className="text-base text-slate-300 font-medium max-w-sm">
              &ldquo;Connecting Global Healthcare Solutions to Africa.&rdquo;
            </p>

            <p className="text-xs text-slate-400 max-w-sm leading-relaxed">
              Lagos-based pharmaceutical and medical supply partner facilitating market entry, strategic distribution, and reliable healthcare access across Nigeria.
            </p>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-3">
            <h4 className="text-xs uppercase font-bold tracking-widest text-slate-400 mb-4">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-sm">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-slate-300 hover:text-white transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="text-xs uppercase font-bold tracking-widest text-slate-400 mb-4">
              Contact Information
            </h4>
            <div className="text-sm text-slate-300 space-y-2">
              <p>
                <span className="text-slate-500 block text-xs">Email</span>
                <a
                  href="mailto:danchysglobal@gmail.com"
                  className="hover:text-primary transition-colors text-white font-medium"
                >
                  danchysglobal@gmail.com
                </a>
              </p>
              <p>
                <span className="text-slate-500 block text-xs">Telephone</span>
                <a
                  href="tel:+2347030291664"
                  className="hover:text-primary transition-colors text-white font-medium block"
                >
                  +234 703 029 1664
                </a>
                <a
                  href="tel:+2348059964600"
                  className="hover:text-primary transition-colors text-slate-300 block"
                >
                  +234 805 996 4600
                </a>
              </p>
              <p>
                <span className="text-slate-500 block text-xs">Operations</span>
                <span className="text-slate-300">Lagos, Nigeria</span>
              </p>
            </div>

            {/* Social Links */}
            <div className="pt-2 flex items-center gap-4">
              <a
                href="https://facebook.com/danchysglobal"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-white transition-colors text-xs inline-flex items-center gap-1"
                aria-label="Danchys Global on Facebook"
              >
                Facebook
              </a>
              <span className="text-slate-700">•</span>
              <a
                href="https://instagram.com/danchysglobal"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-white transition-colors text-xs inline-flex items-center gap-1"
                aria-label="Danchys Global on Instagram"
              >
                Instagram
              </a>
            </div>
          </div>
        </div>

        {/* Bottom copyright line */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© 2026 Danchys Global. All rights reserved.</p>
          <p className="text-slate-600">
            Healthcare Market Entry & Distribution in Nigeria
          </p>
        </div>
      </div>
    </footer>
  );
}
