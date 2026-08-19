"use client";

import { useState } from "react";

export default function Contact() {
  const [showPopup, setShowPopup] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowPopup(true);
    setFormData({ name: "", email: "", phone: "", message: "" });
    setTimeout(() => setShowPopup(false), 3000);
  };

  return (
    <section id="contact" className="py-20 bg-dark relative">
      {/* Success Popup */}
      {showPopup && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-gradient-to-br from-dark to-primary-dark border border-secondary/30 rounded-3xl p-10 text-center max-w-sm mx-4 animate-bounce-in shadow-2xl shadow-secondary/20">
            <div className="text-6xl mb-4 animate-pop-count">✅</div>
            <h3 className="text-2xl font-extrabold text-white mb-2" style={{ fontFamily: "'Poppins', sans-serif" }}>
              Your Request is Successful!
            </h3>
            <p className="text-gray-400 mb-6">We&apos;ll get back to you soon. Thank you!</p>
            <button
              onClick={() => setShowPopup(false)}
              className="bg-secondary hover:bg-secondary-dark text-dark px-8 py-3 rounded-full font-bold transition-all hover:scale-105"
              style={{ fontFamily: "'Poppins', sans-serif" }}
            >
              OK
            </button>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <p className="text-secondary font-bold uppercase tracking-widest mb-2">
            Contact Us
          </p>
          <h2
            className="text-4xl sm:text-5xl font-extrabold text-white"
            style={{ fontFamily: "'Poppins', sans-serif" }}
          >
            Get in <span className="text-secondary">Touch</span>
          </h2>
          <p className="text-gray-400 mt-4 max-w-xl mx-auto">
            Have questions? Want to place a bulk order? We&apos;re here for you!
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          <div className="space-y-6">
            <a href="tel:03002698388" className="block bg-dark/50 border border-gray-700 rounded-2xl p-6 hover:border-secondary/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-secondary/5 animate-fade-in-up">
              <div className="flex items-start gap-4">
                <span className="text-3xl">📞</span>
                <div>
                  <h3 className="text-white font-bold text-lg mb-1" style={{ fontFamily: "'Poppins', sans-serif" }}>Phone</h3>
                  <p className="text-gray-400">0300-2698388</p>
                  <p className="text-secondary text-sm font-medium mt-1">Tap to call →</p>
                </div>
              </div>
            </a>

            <a href="mailto:babanoorfastfood@gmail.com" className="block bg-dark/50 border border-gray-700 rounded-2xl p-6 hover:border-secondary/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-secondary/5 animate-fade-in-up delay-100">
              <div className="flex items-start gap-4">
                <span className="text-3xl">✉️</span>
                <div>
                  <h3 className="text-white font-bold text-lg mb-1" style={{ fontFamily: "'Poppins', sans-serif" }}>Email</h3>
                  <p className="text-gray-400">babanoorfastfood@gmail.com</p>
                  <p className="text-secondary text-sm font-medium mt-1">Tap to email →</p>
                </div>
              </div>
            </a>

            <div className="bg-dark/50 border border-gray-700 rounded-2xl p-6 hover:border-secondary/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-secondary/5 animate-fade-in-up delay-200">
              <div className="flex items-start gap-4">
                <span className="text-3xl">📍</span>
                <div>
                  <h3 className="text-white font-bold text-lg mb-1" style={{ fontFamily: "'Poppins', sans-serif" }}>Our Location</h3>
                  <p className="text-gray-400">7G-Road, Khatri Mohallah, Khipro, Sindh, Pakistan</p>
                </div>
              </div>
            </div>

            <div className="bg-dark/50 border border-gray-700 rounded-2xl p-6 hover:border-secondary/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-secondary/5 animate-fade-in-up delay-300">
              <div className="flex items-start gap-4">
                <span className="text-3xl">⏰</span>
                <div>
                  <h3 className="text-white font-bold text-lg mb-1" style={{ fontFamily: "'Poppins', sans-serif" }}>Opening Hours</h3>
                  <p className="text-gray-400">Open Daily: 4 PM - 4 AM</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white/5 border border-gray-700 rounded-2xl p-8 animate-fade-in-right hover:border-secondary/20 transition-all duration-500">
            <h3 className="text-white font-bold text-2xl mb-6" style={{ fontFamily: "'Poppins', sans-serif" }}>Send us a Message</h3>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <input
                  type="text"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  className="w-full bg-white/10 border border-gray-600 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary/30 transition-all"
                />
                <input
                  type="email"
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                  className="w-full bg-white/10 border border-gray-600 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary/30 transition-all"
                />
              </div>
              <input
                type="tel"
                placeholder="Phone Number"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                required
                className="w-full bg-white/10 border border-gray-600 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary/30 transition-all"
              />
              <textarea
                rows={4}
                placeholder="Your Message..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full bg-white/10 border border-gray-600 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary/30 transition-all resize-none"
              />
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-primary to-primary-dark hover:from-primary-dark hover:to-primary text-white py-4 rounded-xl font-bold text-lg transition-all hover:scale-[1.02] hover:shadow-lg hover:shadow-primary/30 active:scale-[0.98]"
                style={{ fontFamily: "'Poppins', sans-serif" }}
              >
                Send Message 📩
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
