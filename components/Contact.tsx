"use client";

import { useState } from "react";

interface FormState {
  fullName: string;
  company: string;
  email: string;
  phone: string;
  country: string;
  interest: string;
  message: string;
  deliveryMethod: "whatsapp" | "email";
}

interface FormErrors {
  fullName?: string;
  company?: string;
  email?: string;
  phone?: string;
  country?: string;
  message?: string;
}

export default function Contact() {
  const [formData, setFormData] = useState<FormState>({
    fullName: "",
    company: "",
    email: "",
    phone: "",
    country: "",
    interest: "Market Entry",
    message: "",
    deliveryMethod: "whatsapp"
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [lastSubmissionChannel, setLastSubmissionChannel] = useState<string>("");

  const interestOptions = [
    "Market Entry",
    "Distribution",
    "Regulatory Support",
    "Healthcare Partnerships",
    "Business Development",
    "Market Intelligence",
    "Other"
  ];

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));

    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({
        ...prev,
        [name]: undefined
      }));
    }
  };

  const validate = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = "Please enter your full name.";
    }

    if (!formData.company.trim()) {
      newErrors.company = "Please enter your company or healthcare facility name.";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!formData.country.trim()) {
      newErrors.country = "Please enter your country.";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Please enter details about your enquiry.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) {
      return;
    }

    const recipientEmail = "danchysglobal@gmail.com";
    const whatsappNumber = "2347030291664";

    const inquirySummary =
      `*New Healthcare Business Enquiry - Danchys Global*\n\n` +
      `*Full Name:* ${formData.fullName}\n` +
      `*Company:* ${formData.company}\n` +
      `*Email:* ${formData.email}\n` +
      `*Phone Number:* ${formData.phone || "Not provided"}\n` +
      `*Country:* ${formData.country}\n` +
      `*Interest:* ${formData.interest}\n\n` +
      `*Message:*\n${formData.message}`;

    if (formData.deliveryMethod === "whatsapp") {
      const encodedMsg = encodeURIComponent(inquirySummary);
      const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMsg}`;
      window.open(whatsappUrl, "_blank", "noopener,noreferrer");
      setLastSubmissionChannel("WhatsApp");
    } else {
      const subject = encodeURIComponent(`Enquiry: ${formData.interest} - ${formData.company}`);
      const body = encodeURIComponent(
        `Full Name: ${formData.fullName}\n` +
        `Company: ${formData.company}\n` +
        `Email: ${formData.email}\n` +
        `Phone Number: ${formData.phone || "N/A"}\n` +
        `Country: ${formData.country}\n` +
        `Interested in: ${formData.interest}\n\n` +
        `Message:\n${formData.message}`
      );
      const mailtoUrl = `mailto:${recipientEmail}?subject=${subject}&body=${body}`;
      window.location.href = mailtoUrl;
      setLastSubmissionChannel("Email");
    }

    setSubmitted(true);
  };

  const handleReset = () => {
    setFormData({
      fullName: "",
      company: "",
      email: "",
      phone: "",
      country: "",
      interest: "Market Entry",
      message: "",
      deliveryMethod: "whatsapp"
    });
    setErrors({});
    setSubmitted(false);
  };

  return (
    <section id="contact" className="section-padding bg-white">
      <div className="container mx-auto">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <p className="text-primary font-bold tracking-widest text-xs uppercase mb-3">
            Contact & Enquiries
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 tracking-tight mb-5">
            Start a Confidential Conversation
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Whether you are evaluating entry into the Nigerian market, seeking dependable local distribution, or sourcing essential medications, our Lagos team is ready to assist.
          </p>
        </div>

        <div className="bg-white rounded-3xl shadow-xl border border-slate-200/80 overflow-hidden max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Contact Information Sidebar */}
            <div className="lg:col-span-5 bg-slate-900 text-white p-8 sm:p-12 flex flex-col justify-between">
              <div>
                <span className="text-xs uppercase font-bold tracking-widest text-blue-300 mb-3 block">
                  Direct Channel
                </span>
                <h3 className="text-2xl sm:text-3xl font-bold mb-4 tracking-tight">
                  Danchys Global Link
                </h3>
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-10">
                  We review incoming enquiries daily and connect you directly with our market entry and pharmaceutical distribution coordinators.
                </p>

                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0 text-primary">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div>
                      <span className="block text-xs uppercase tracking-wider text-slate-400 font-semibold">Email</span>
                      <a
                        href="mailto:danchysglobal@gmail.com"
                        className="text-white hover:text-blue-300 text-sm font-medium transition-colors"
                      >
                        danchysglobal@gmail.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0 text-primary">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1.01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                    </div>
                    <div>
                      <span className="block text-xs uppercase tracking-wider text-slate-400 font-semibold">Phone & WhatsApp</span>
                      <a
                        href="tel:+2347030291664"
                        className="text-white hover:text-blue-300 text-sm font-medium block transition-colors"
                      >
                        +234 703 029 1664
                      </a>
                      <a
                        href="tel:+2348059964600"
                        className="text-slate-300 hover:text-blue-300 text-sm font-medium block transition-colors"
                      >
                        +234 805 996 4600
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0 text-primary">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </div>
                    <div>
                      <span className="block text-xs uppercase tracking-wider text-slate-400 font-semibold">Headquarters</span>
                      <p className="text-white text-sm font-medium">
                        Lagos, Nigeria
                      </p>
                      <p className="text-xs text-slate-400 mt-0.5">
                        Close proximity to Idumota pharmaceutical commercial hub
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-12 pt-6 border-t border-white/10 text-xs text-slate-400">
                Operating Hours: Mon – Fri, 08:00 – 18:00 (WAT)
              </div>
            </div>

            {/* Form Area */}
            <div className="lg:col-span-7 p-8 sm:p-12">
              {submitted ? (
                <div className="h-full flex flex-col justify-center items-center text-center py-10">
                  <div className="w-16 h-16 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center mb-6">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-3 tracking-tight">
                    Enquiry Form Completed
                  </h3>
                  <p className="text-slate-600 text-sm sm:text-base max-w-md mb-6 leading-relaxed">
                    Your enquiry has been prepared and routed to our team via <strong>{lastSubmissionChannel}</strong>. If your messaging or mail app didn&apos;t open automatically, you can email us directly at{" "}
                    <a href="mailto:danchysglobal@gmail.com" className="text-primary font-semibold underline">
                      danchysglobal@gmail.com
                    </a>.
                  </p>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="btn-secondary py-2.5 px-6 text-sm"
                  >
                    Send Another Enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  {/* Row 1: Name and Company */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="fullName"
                        className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2"
                      >
                        Full Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="fullName"
                        type="text"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleChange}
                        placeholder="Dr. Samuel Adewale"
                        className={`w-full px-4 py-3 rounded-xl border text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all ${
                          errors.fullName ? "border-red-500 bg-red-50/30" : "border-slate-200 focus:border-primary"
                        }`}
                        aria-invalid={!!errors.fullName}
                        aria-describedby={errors.fullName ? "fullName-error" : undefined}
                      />
                      {errors.fullName && (
                        <p id="fullName-error" className="text-xs text-red-600 mt-1.5">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="company"
                        className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2"
                      >
                        Company / Organization <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="company"
                        type="text"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        placeholder="PharmaCorp International"
                        className={`w-full px-4 py-3 rounded-xl border text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all ${
                          errors.company ? "border-red-500 bg-red-50/30" : "border-slate-200 focus:border-primary"
                        }`}
                        aria-invalid={!!errors.company}
                        aria-describedby={errors.company ? "company-error" : undefined}
                      />
                      {errors.company && (
                        <p id="company-error" className="text-xs text-red-600 mt-1.5">
                          {errors.company}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Row 2: Email and Phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2"
                      >
                        Email Address <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="email"
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="samuel@pharmacorp.com"
                        className={`w-full px-4 py-3 rounded-xl border text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all ${
                          errors.email ? "border-red-500 bg-red-50/30" : "border-slate-200 focus:border-primary"
                        }`}
                        aria-invalid={!!errors.email}
                        aria-describedby={errors.email ? "email-error" : undefined}
                      />
                      {errors.email && (
                        <p id="email-error" className="text-xs text-red-600 mt-1.5">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2"
                      >
                        Phone Number
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+234 ... or international"
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                      />
                    </div>
                  </div>

                  {/* Row 3: Country and Interest Dropdown */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="country"
                        className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2"
                      >
                        Country <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="country"
                        type="text"
                        name="country"
                        value={formData.country}
                        onChange={handleChange}
                        placeholder="e.g. Nigeria, India, UK, USA"
                        className={`w-full px-4 py-3 rounded-xl border text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all ${
                          errors.country ? "border-red-500 bg-red-50/30" : "border-slate-200 focus:border-primary"
                        }`}
                        aria-invalid={!!errors.country}
                        aria-describedby={errors.country ? "country-error" : undefined}
                      />
                      {errors.country && (
                        <p id="country-error" className="text-xs text-red-600 mt-1.5">
                          {errors.country}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="interest"
                        className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2"
                      >
                        What are you interested in? <span className="text-red-500">*</span>
                      </label>
                      <select
                        id="interest"
                        name="interest"
                        value={formData.interest}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                      >
                        {interestOptions.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Row 4: Message */}
                  <div>
                    <label
                      htmlFor="message"
                      className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2"
                    >
                      Message <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Please specify your product portfolio, target goals, or supply needs..."
                      className={`w-full px-4 py-3 rounded-xl border text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all ${
                        errors.message ? "border-red-500 bg-red-50/30" : "border-slate-200 focus:border-primary"
                      }`}
                      aria-invalid={!!errors.message}
                      aria-describedby={errors.message ? "message-error" : undefined}
                    />
                    {errors.message && (
                      <p id="message-error" className="text-xs text-red-600 mt-1.5">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  {/* Delivery preference */}
                  <div className="pt-2">
                    <span className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">
                      Preferred Transmission Route
                    </span>
                    <div className="flex flex-wrap gap-4 text-sm text-slate-700">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="deliveryMethod"
                          value="whatsapp"
                          checked={formData.deliveryMethod === "whatsapp"}
                          onChange={() => setFormData((prev) => ({ ...prev, deliveryMethod: "whatsapp" }))}
                          className="accent-primary"
                        />
                        <span>WhatsApp Direct (+234 703 029 1664)</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="deliveryMethod"
                          value="email"
                          checked={formData.deliveryMethod === "email"}
                          onChange={() => setFormData((prev) => ({ ...prev, deliveryMethod: "email" }))}
                          className="accent-primary"
                        />
                        <span>Email Client (mailto: danchysglobal@gmail.com)</span>
                      </label>
                    </div>
                  </div>

                  {/* Submit CTA */}
                  <div className="pt-3">
                    <button
                      type="submit"
                      className="w-full btn-primary py-3.5 text-base shadow-md"
                    >
                      Send Enquiry
                    </button>
                    <p className="text-center text-xs text-slate-400 mt-3">
                      Client-side formatted dispatch. No spam, NDA respected upon request.
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
