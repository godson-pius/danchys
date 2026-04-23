"use client";

import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    facility: "",
    service: "Pharmaceutical Supply",
    message: ""
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Format message for WhatsApp
    const whatsappMessage = `*New Inquiry from Danchys Global Website*%0A%0A` +
      `*Name:* ${formData.name}%0A` +
      `*Email:* ${formData.email}%0A` +
      `*Facility:* ${formData.facility}%0A` +
      `*Service Interested:* ${formData.service}%0A` +
      `*Message:* ${formData.message}`;

    const whatsappNumber = "2347030291664"; // Nigerian format
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

    // Redirect to WhatsApp
    window.open(whatsappUrl, "_blank");
  };

  return (
    <section id="contact" className="section-padding">
      <div className="container mx-auto">
        <div className="bg-white rounded-4xl shadow-2xl overflow-hidden border border-slate-100">
          <div className="flex flex-col lg:flex-row">
            <div className="lg:w-1/2 bg-primary p-8 md:p-12 lg:p-20 text-white relative overflow-hidden">
              {/* Decorative background element */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-32 -mt-32 blur-3xl" />

              <h2 className="text-white/60 font-bold tracking-widest text-sm uppercase mb-4 relative z-10">Get In Touch</h2>
              <h3 className="text-4xl md:text-5xl font-bold mb-8 relative z-10">Ready to Start Your Supply Partnership?</h3>
              <p className="text-white/80 text-lg mb-12 relative z-10">
                Whether you need a one-time order for hard-to-find medications or a long-term institutional supply contract, we're here to help.
              </p>

              <div className="space-y-8 relative z-10">
                <div className="flex items-start gap-6 group cursor-pointer">
                  <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center shrink-0 group-hover:bg-accent transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1.01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">Call Us</h4>
                    <p className="text-white/70">07030291664 / 08059964600</p>
                  </div>
                </div>

                <div className="flex items-start gap-6 group cursor-pointer">
                  <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center shrink-0 group-hover:bg-accent transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">Email Us</h4>
                    <p className="text-white/70">danchysglobal@gmail.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-6 group cursor-pointer">
                  <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center shrink-0 group-hover:bg-accent transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">Location</h4>
                    <p className="text-white/70">Lagos, Nigeria</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:w-1/2 p-8 md:p-12 lg:p-20 bg-white">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-slate-700">Full Name</label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="John Doe"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-slate-700">Email Address</label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="john@example.com"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">Facility / Company Name</label>
                  <input
                    type="text"
                    name="facility"
                    required
                    value={formData.facility}
                    onChange={handleChange}
                    placeholder="Your Hospital or Clinic"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">How can we help?</label>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                  >
                    <option>Pharmaceutical Supply</option>
                    <option>Medical Consumables</option>
                    <option>Global Sourcing</option>
                    <option>Institutional Supply</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">Message</label>
                  <textarea
                    name="message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Describe your request or list the medications you need..."
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                  ></textarea>
                </div>
                <button type="submit" className="w-full btn-primary py-4 text-lg flex items-center justify-center gap-2">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.588-5.946 0-6.556 5.332-11.888 11.888-11.888 3.176 0 6.161 1.237 8.404 3.484 2.247 2.247 3.484 5.232 3.484 8.404 0 6.556-5.332 11.888-11.888 11.888-2.003 0-3.963-.505-5.698-1.464l-6.305 1.687zm6.305-4.103c1.611.956 3.204 1.439 4.792 1.439 5.433 0 9.851-4.418 9.851-9.851 0-2.632-1.024-5.106-2.883-6.965-1.86-1.86-4.333-2.883-6.967-2.883-5.432 0-9.851 4.418-9.851 9.851 0 1.761.469 3.473 1.358 4.954l-1.02 3.722 3.75-1.002zm11.758-6.195c-.097-.162-.357-.259-.745-.454-.388-.194-2.296-1.133-2.651-1.263-.356-.129-.615-.194-.874.194-.259.388-.996 1.254-1.222 1.513-.226.259-.453.291-.841.097-.388-.194-1.64-.604-3.122-1.926-1.153-1.028-1.931-2.298-2.158-2.686-.226-.388-.024-.598.17-.792.175-.175.388-.454.582-.68.194-.227.259-.388.388-.647.129-.259.065-.485-.032-.68-.097-.194-.874-2.105-1.201-2.883-.318-.758-.642-.656-.874-.668-.226-.012-.485-.015-.745-.015s-.68.097-1.035.485c-.357.388-1.359 1.326-1.359 3.235s1.391 3.754 1.585 4.013c.194.259 2.739 4.183 6.634 5.864.927.4 1.649.639 2.213.818.932.295 1.78.254 2.451.154.748-.111 2.296-.938 2.62-1.844.323-.906.323-1.683.226-1.844z" />
                  </svg>
                  Submit Request
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
