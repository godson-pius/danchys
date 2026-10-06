"use client";

import { useState } from "react";
import Link from "next/link";

interface ServiceItem {
  id: string;
  title: string;
  description: string;
  details: string[];
  icon: (className?: string) => React.ReactNode;
}

export default function Services() {
  const [selectedService, setSelectedService] = useState<string | null>(null);

  const services: ServiceItem[] = [
    {
      id: "market-entry",
      title: "Market Entry",
      description: "Helping international healthcare companies understand and enter African markets.",
      details: [
        "In-depth market readiness and feasibility assessments for Nigeria and West Africa.",
        "Guidance on local commercial structures, import frameworks, and channel strategy.",
        "Direct connection to qualified healthcare buyers, clinics, and hospital networks."
      ],
      icon: (cls = "h-6 w-6") => (
        <svg xmlns="http://www.w3.org/2000/svg" className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
        </svg>
      )
    },
    {
      id: "regulatory-compliance",
      title: "Regulatory & Compliance Support",
      description: "Supporting businesses in navigating local regulatory and compliance requirements.",
      details: [
        "Liaison support for NAFDAC and relevant local regulatory procedures.",
        "Documentation alignment, product registration advice, and import permit coordination.",
        "Ensuring post-market surveillance adherence and local pharmacovigilance standards."
      ],
      icon: (cls = "h-6 w-6") => (
        <svg xmlns="http://www.w3.org/2000/svg" className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      )
    },
    {
      id: "distribution-access",
      title: "Distribution & Market Access",
      description: "Connecting healthcare products with appropriate distribution and market-access channels.",
      details: [
        "Targeted placement across private hospitals, community pharmacy chains, and fertility clinics.",
        "Access to wholesale ecosystems including Idumota's high-volume commercial channels.",
        "Cold chain and integrity-focused handling for sensitive medications and consumables."
      ],
      icon: (cls = "h-6 w-6") => (
        <svg xmlns="http://www.w3.org/2000/svg" className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
        </svg>
      )
    },
    {
      id: "healthcare-partnerships",
      title: "Healthcare Partnerships",
      description: "Building connections between international companies, healthcare institutions, distributors, and local stakeholders.",
      details: [
        "Facilitating trusted institutional supply relationships with specialist hospitals and diagnostics.",
        "Establishing reliable local distributor alliances for sustainable regional representation.",
        "Structuring long-term, mutually transparent stakeholder collaborations."
      ],
      icon: (cls = "h-6 w-6") => (
        <svg xmlns="http://www.w3.org/2000/svg" className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      )
    },
    {
      id: "business-development",
      title: "Business Development",
      description: "Identifying commercial opportunities, partnerships, and growth strategies.",
      details: [
        "Therapeutic area assessment: chronic diseases, specialty fertility, oncology, and acute consumables.",
        "Formulating commercial pricing strategies adapted to local purchasing realities.",
        "Generating qualified institutional pipeline and sustainable tender opportunities."
      ],
      icon: (cls = "h-6 w-6") => (
        <svg xmlns="http://www.w3.org/2000/svg" className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
        </svg>
      )
    },
    {
      id: "market-intelligence",
      title: "Market Intelligence",
      description: "Providing practical insights into healthcare markets, customer needs, competitors, and opportunities.",
      details: [
        "Ground-level visibility into pharmacy buying trends, supply bottlenecks, and margin dynamics.",
        "Competitor positioning, pricing surveys, and brand perception in Nigerian urban centres.",
        "Actionable field intelligence derived from daily trading and clinical engagement."
      ],
      icon: (cls = "h-6 w-6") => (
        <svg xmlns="http://www.w3.org/2000/svg" className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      )
    }
  ];

  return (
    <section id="services" className="section-padding bg-slate-50 border-y border-slate-200/60">
      <div className="container mx-auto">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <p className="text-primary font-bold tracking-widest text-xs uppercase mb-3">
            What We Do
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 tracking-tight mb-5">
            Comprehensive Healthcare Market Solutions
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            From preliminary market evaluation to on-the-ground distribution, we provide international manufacturers with practical capabilities to succeed in Nigeria and beyond.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service) => {
            const isExpanded = selectedService === service.id;
            return (
              <div
                key={service.id}
                className="bg-white rounded-2xl p-7 border border-slate-200/80 shadow-xs hover:shadow-md hover:border-primary/40 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-primary-light text-primary flex items-center justify-center mb-6">
                    {service.icon("h-6 w-6")}
                  </div>

                  <h3 className="text-xl font-bold text-slate-900 mb-3 tracking-tight">
                    {service.title}
                  </h3>

                  <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-4">
                    {service.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => setSelectedService(isExpanded ? null : service.id)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-blue-700 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-md py-1"
                    aria-expanded={isExpanded}
                    aria-controls={`service-details-${service.id}`}
                  >
                    <span>{isExpanded ? "Show Less" : "Learn More"}</span>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className={`h-4 w-4 transition-transform ${isExpanded ? "rotate-180" : ""}`}
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>

                  {isExpanded && (
                    <div
                      id={`service-details-${service.id}`}
                      className="mt-4 pt-4 border-t border-dashed border-slate-200 animate-fadeIn"
                    >
                      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                        Operational Scope
                      </h4>
                      <ul className="space-y-2 mb-4">
                        {service.details.map((detail, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-600">
                            <span className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 shrink-0" />
                            <span>{detail}</span>
                          </li>
                        ))}
                      </ul>
                      <Link
                        href="#contact"
                        className="inline-flex items-center text-xs font-bold uppercase tracking-wide text-primary hover:underline"
                      >
                        Enquire about {service.title} &rarr;
                      </Link>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-14 text-center">
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 bg-white px-6 py-4 rounded-2xl border border-slate-200/80 shadow-xs">
            <span className="text-slate-600 text-sm font-medium">
              Need a customized market entry or supply arrangement?
            </span>
            <Link
              href="#contact"
              className="btn-primary py-2 px-5 text-sm"
            >
              Consult with Our Team
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
