"use client";

import { useState, useRef } from "react";
import gsap from "gsap";
import { Mail, Copy, Check, Send, Sparkles } from "lucide-react";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  const emailAddress = "pvrbchinmayee@gmail.com";

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(emailAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    
    setLoading(true);
    // Simulate API form submission delay
    setTimeout(() => {
      setLoading(false);
      setFormSubmitted(true);
      setFormData({ name: "", email: "", message: "" });
      setTimeout(() => setFormSubmitted(false), 5000);
    }, 1500);
  };

  // GSAP Magnetic effect handler
  const handleMouseMove = (e, element) => {
    const rect = element.getBoundingClientRect();
    const xc = rect.left + rect.width / 2;
    const yc = rect.top + rect.height / 2;
    const dx = e.clientX - xc;
    const dy = e.clientY - yc;

    // Pull item 35% towards the cursor coordinate
    gsap.to(element, {
      x: dx * 0.35,
      y: dy * 0.35,
      duration: 0.3,
      ease: "power2.out",
    });
  };

  // Reset magnetic item on mouse leave
  const handleMouseLeave = (element) => {
    gsap.to(element, {
      x: 0,
      y: 0,
      duration: 0.6,
      ease: "elastic.out(1.1, 0.4)",
    });
  };

  return (
    <section className="w-full max-w-5xl mx-auto py-6 flex flex-col gap-12">
      {/* Section Header */}
      <div className="flex flex-col gap-2">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-card-border bg-card/40 text-xs font-semibold uppercase tracking-widest text-accent self-start">
          <Mail className="w-4 h-4 text-accent" />
          Reach Out
        </div>
        <h2 className="text-4xl font-extrabold tracking-tight">Contact Operational Base</h2>
        <p className="text-muted-text text-sm md:text-base max-w-lg">
          Submit a feedback message or connect through my social nodes.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-4 items-start">
        {/* Left Column: Social nodes & Copy email */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="p-6 md:p-8 rounded-2xl border border-card-border bg-card shadow-card-sm flex flex-col gap-6">
            <h3 className="text-lg font-bold text-foreground">Operational Nodes</h3>
            <p className="text-sm text-muted-text leading-relaxed">
              If you have inquiries about Machine Learning projects, full-stack opportunities, or problem-solving, feel free to copy my direct email or click a link.
            </p>

            {/* Copy Email Button Wrapper */}
            <div className="flex flex-col gap-2">
              <span className="text-[10px] uppercase font-bold tracking-widest text-muted-text">
                Direct Email
              </span>
              <div className="flex items-center justify-between gap-3 p-3 rounded-xl border border-card-border bg-card-border/10 font-mono text-sm overflow-hidden">
                <span className="text-foreground/80 truncate">{emailAddress}</span>
                <button
                  onClick={handleCopyEmail}
                  className="p-2 rounded-lg bg-card border border-card-border text-muted-text hover:text-accent hover:border-accent/40 active:scale-95 transition-all flex items-center justify-center cursor-pointer"
                  title="Copy to clipboard"
                >
                  {copied ? (
                    <Check className="w-4.5 h-4.5 text-emerald-500" />
                  ) : (
                    <Copy className="w-4.5 h-4.5" />
                  )}
                </button>
              </div>
              {copied && (
                <span className="text-xs font-semibold text-emerald-500 animate-fade-in flex items-center gap-1.5 mt-1">
                  <Sparkles className="w-3.5 h-3.5" />
                  Copied email successfully!
                </span>
              )}
            </div>

            {/* Social Rows with Magnetic GSAP Effect */}
            <div className="flex flex-col gap-3.5 mt-2">
              <span className="text-[10px] uppercase font-bold tracking-widest text-muted-text">
                Social Networks & Nodes
              </span>
              <div className="flex gap-4">
                {/* GitHub */}
                <a
                  href="https://github.com/ChinmayeePrasad327"
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseMove={(e) => handleMouseMove(e, e.currentTarget)}
                  onMouseLeave={(e) => handleMouseLeave(e.currentTarget)}
                  className="w-12 h-12 rounded-full border border-card-border bg-card hover:bg-zinc-800 hover:text-white dark:hover:bg-white dark:hover:text-black flex items-center justify-center shadow-card-sm text-foreground transition-colors cursor-pointer"
                  title="GitHub Profile"
                >
                  <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 pointer-events-none">
                    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                    <path d="M9 18c-4.51 2-5-2-7-2" />
                  </svg>
                </a>

                {/* LinkedIn */}
                <a
                  href="https://linkedin.com/in/chinmayee-prasad"
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseMove={(e) => handleMouseMove(e, e.currentTarget)}
                  onMouseLeave={(e) => handleMouseLeave(e.currentTarget)}
                  className="w-12 h-12 rounded-full border border-card-border bg-card hover:bg-blue-600 hover:text-white flex items-center justify-center shadow-card-sm text-foreground transition-colors cursor-pointer"
                  title="LinkedIn Profile"
                >
                  <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 pointer-events-none">
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                    <rect width="4" height="12" x="2" y="9" />
                    <circle cx="4" cy="4" r="2" />
                  </svg>
                </a>

                {/* LeetCode */}
                <a
                  href="https://leetcode.com/u/Chinmayee_Pulupula/"
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseMove={(e) => handleMouseMove(e, e.currentTarget)}
                  onMouseLeave={(e) => handleMouseLeave(e.currentTarget)}
                  className="w-12 h-12 rounded-full border border-card-border bg-card hover:bg-amber-500 hover:text-black flex items-center justify-center shadow-card-sm text-foreground transition-colors cursor-pointer"
                  title="LeetCode Profile"
                >
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" className="w-5 h-5 pointer-events-none">
                    <path d="M13.483 0a1.374 1.374 0 0 0-.961.414l-9.777 9.778a1.375 1.375 0 0 0 0 1.945l1.944 1.944a1.375 1.375 0 0 0 1.945 0L16.41 4.304a1.376 1.376 0 0 0 0-1.945l-1.966-1.966A1.371 1.371 0 0 0 13.483 0zm-7.447 17.024a1.375 1.375 0 0 0-.961.414l-4.66 4.66a1.375 1.375 0 0 0 0 1.945l1.944 1.944a1.375 1.375 0 0 0 1.945 0l4.66-4.66a1.375 1.375 0 0 0 0-1.945l-1.966-1.966a1.373 1.373 0 0 0-.906-.452zM22.055 9.07c-.36 0-.72.137-.96.414l-9.778 9.778a1.375 1.375 0 0 0 0 1.945l1.944 1.944a1.375 1.375 0 0 0 1.945 0l9.778-9.778a1.375 1.375 0 0 0 0-1.945l-1.966-1.966a1.372 1.372 0 0 0-.967-.414z" />
                  </svg>
                </a>

                {/* Email Direct link */}
                <a
                  href={`mailto:${emailAddress}`}
                  onMouseMove={(e) => handleMouseMove(e, e.currentTarget)}
                  onMouseLeave={(e) => handleMouseLeave(e.currentTarget)}
                  className="w-12 h-12 rounded-full border border-card-border bg-card hover:bg-accent hover:text-accent-foreground flex items-center justify-center shadow-card-sm text-foreground transition-colors cursor-pointer"
                  title="Compose Email"
                >
                  <Mail className="w-5 h-5 pointer-events-none" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: SLEEK feedback message form */}
        <div className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            className="p-6 md:p-8 rounded-2xl border border-card-border bg-card shadow-card-sm flex flex-col gap-5 relative overflow-hidden"
          >
            <h3 className="text-lg font-bold text-foreground">Transmission Form</h3>
            
            {/* Input Name */}
            <div className="flex flex-col gap-2">
              <label htmlFor="name" className="text-xs font-semibold text-muted-text uppercase">
                Your Name
              </label>
              <input
                id="name"
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                required
                placeholder="Agent Name"
                className="w-full px-4 py-3 rounded-xl border border-card-border bg-background focus:outline-none focus:border-accent/60 text-sm font-medium transition-colors"
              />
            </div>

            {/* Input Email */}
            <div className="flex flex-col gap-2">
              <label htmlFor="email" className="text-xs font-semibold text-muted-text uppercase">
                Email Address
              </label>
              <input
                id="email"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                required
                placeholder="agent@agency.com"
                className="w-full px-4 py-3 rounded-xl border border-card-border bg-background focus:outline-none focus:border-accent/60 text-sm font-medium transition-colors"
              />
            </div>

            {/* Input Message */}
            <div className="flex flex-col gap-2">
              <label htmlFor="message" className="text-xs font-semibold text-muted-text uppercase">
                Transmission Data
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                required
                rows="4"
                placeholder="Type your message here..."
                className="w-full px-4 py-3 rounded-xl border border-card-border bg-background focus:outline-none focus:border-accent/60 text-sm font-medium resize-none transition-colors"
              />
            </div>

            {/* Submit button */}
            <button
              type="submit"
              disabled={loading}
              className="flex items-center justify-center gap-2 mt-2 bg-accent hover:bg-accent/90 text-accent-foreground font-semibold px-6 py-3.5 rounded-xl cursor-pointer transition-all duration-300 disabled:opacity-75 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <div className="w-5 h-5 border-2 border-accent-foreground border-t-transparent rounded-full animate-spin" />
                  Transmitting...
                </>
              ) : (
                <>
                  <Send className="w-4.5 h-4.5" />
                  Send Transmission
                </>
              )}
            </button>

            {/* Submission feedback alerts */}
            {formSubmitted && (
              <div className="absolute inset-0 bg-card flex flex-col items-center justify-center text-center p-8 z-30 animate-fade-in">
                <div className="p-4 rounded-full bg-emerald-500/10 text-emerald-500 mb-4 animate-bounce">
                  <Check className="w-10 h-10" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-2">Transmission Transmitted!</h3>
                <p className="text-sm text-muted-text max-w-sm">
                  Your message has bypassed local firewalls and reached my primary terminal. I will respond to your node shortly.
                </p>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
