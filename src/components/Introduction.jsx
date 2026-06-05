"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ArrowRight, Sparkles } from "lucide-react";

export default function Introduction() {
  const containerRef = useRef(null);

  useGSAP(() => {
    // Stagger reveal hero typography on load
    const tl = gsap.timeline();
    tl.fromTo(
      ".hero-eyebrow",
      { opacity: 0, y: 30, filter: "blur(10px)" },
      { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.6, ease: "power3.out" }
    )
      .fromTo(
        ".hero-title",
        { opacity: 0, y: 40, filter: "blur(10px)" },
        { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.8, ease: "power4.out" },
        "-=0.4"
      )
      .fromTo(
        ".hero-subtitle",
        { opacity: 0, y: 30, filter: "blur(5px)" },
        { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.6, ease: "power3.out" },
        "-=0.5"
      )
      .fromTo(
        ".hero-desc",
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" },
        "-=0.4"
      )
      .fromTo(
        ".hero-btn",
        { opacity: 0, scale: 0.85 },
        { opacity: 1, scale: 1, duration: 0.5, stagger: 0.15, ease: "back.out(1.5)" },
        "-=0.3"
      );
  }, { scope: containerRef });

  const handleScrollToContact = () => {
    const el = document.getElementById("contact");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const handleScrollToProjects = () => {
    const el = document.getElementById("projects");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      ref={containerRef}
      className="relative flex-1 flex flex-col justify-center items-start overflow-hidden rounded-3xl min-h-[70vh] p-8 md:p-16 lg:p-20 shadow-card-lg border border-card-border bg-card/60 backdrop-blur-md"
    >
      {/* Background HTML5 Video Loop */}
      <div className="absolute inset-0 -z-10 w-full h-full overflow-hidden rounded-3xl">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="object-cover w-full h-full brightness-[0.35] contrast-[1.05]"
        >
          <source
            src="https://assets.mixkit.co/videos/preview/mixkit-abstract-digital-connection-background-40087-large.mp4"
            type="video/mp4"
          />
          Your browser does not support HTML5 video loops.
        </video>
        {/* Visual vignette and mesh gradient filters overlay */}
        <div className="absolute inset-0 bg-gradient-to-tr from-background via-transparent to-background/20" />
      </div>

      {/* Hero Content */}
      <div className="max-w-3xl flex flex-col gap-6 text-white z-10">
        <div className="hero-eyebrow inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm text-xs font-semibold uppercase tracking-widest text-accent self-start">
          <Sparkles className="w-4.5 h-4.5 text-accent animate-pulse" />
          CSE (AI & ML) Student & Developer
        </div>

        <h1 className="hero-title text-4xl md:text-6xl font-extrabold tracking-tight leading-none bg-gradient-to-r from-white via-zinc-200 to-white bg-clip-text text-transparent">
          Venkata Radha Bala <span className="bg-gradient-to-r from-accent to-purple-400 bg-clip-text text-transparent">Chinmayee Pulupula</span>
        </h1>

        <p className="hero-subtitle text-lg md:text-xl font-medium text-zinc-300 leading-relaxed max-w-2xl">
          Final year Computer Science Engineering student with a passion for designing end-to-end Machine Learning pipelines and full-stack MERN dashboard architectures.
        </p>

        <p className="hero-desc text-sm md:text-base text-zinc-400 leading-relaxed max-w-xl">
          Experienced in phishing classification modeling, RAG architectures with dense vector retrieval, and scalable REST API development. <strong>I am a passionate AI enthusiast actively looking for internships and full-time developer opportunities to construct ML-driven and full-stack solutions.</strong>
        </p>

        <div className="flex flex-wrap gap-4 mt-4">
          <button
            onClick={handleScrollToProjects}
            className="hero-btn group relative flex items-center gap-2 bg-accent hover:bg-accent/90 text-white font-semibold px-6 py-3.5 rounded-xl transition-all duration-300 shadow-md cursor-pointer"
          >
            Explore Projects
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </button>
          <button
            onClick={handleScrollToContact}
            className="hero-btn flex items-center justify-center font-semibold px-6 py-3.5 rounded-xl border border-white/20 bg-white/5 backdrop-blur-sm hover:bg-white/10 transition-all cursor-pointer"
          >
            Get In Touch
          </button>
        </div>
      </div>
    </section>
  );
}
