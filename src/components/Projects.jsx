"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ExternalLink, Sparkles, BookOpen, Music, Award, Laptop } from "lucide-react";

export default function Projects() {
  const containerRef = useRef(null);

  const projects = [
    {
      id: 1,
      title: "PersonaLens — PDF Intelligence System",
      category: "AI & RAG System (Jan 2026)",
      desc: "Persona-aware RAG system integrating FAISS dense vector search with a trained Cross-Encoder reranker for contextual PDF Q&A. Built FastAPI + Streamlit interface.",
      src: "/images/project_personalens.png",
      span: "md:col-span-2 md:row-span-2 h-[420px] md:h-[520px]",
      icon: BookOpen,
      link: "#",
      linkLabel: "Live Demo",
    },
    {
      id: 2,
      title: "EventSync — Event Management",
      category: "Full Stack System (Sep 2025)",
      desc: "Developed scalable REST APIs with Node.js and Express.js, enhancing backend performance through optimized MongoDB schema design.",
      src: "/images/project_eventsync.png",
      span: "md:col-span-1 md:row-span-1 h-[248px]",
      icon: Laptop,
      link: "https://github.com/ChinmayeePrasad327",
      linkLabel: "GitHub",
    },
    {
      id: 3,
      title: "Scholastic Achievements",
      category: "Scholarships & Hackathons",
      desc: "Reliance Scholar, Adobe Hackathon Qualifier, 400+ DSA on LeetCode (Rank 205/432), and Participant in Smart India Hackathon (SIH).",
      src: "/images/project_achievements.png",
      span: "md:col-span-1 md:row-span-2 h-[420px] md:h-[520px]",
      icon: Award,
      link: "#",
      linkLabel: "Credentials",
    },
    {
      id: 4,
      title: "READSCAPE — Bookstore",
      category: "E-Commerce Web Platform (Dec 2024)",
      desc: "Responsive Bookstore with user auth, wishlist, cart, dark mode, and client state persistence. Built with Bootstrap.",
      src: "/images/project_readscape.png",
      span: "md:col-span-1 md:row-span-1 h-[248px]",
      icon: Laptop,
      link: "https://github.com/ChinmayeePrasad327",
      linkLabel: "GitHub",
    },
    {
      id: 5,
      title: "Creative Arts & Activities",
      category: "Carnatic Music & Singing",
      desc: "State-level Singing Winner in Carnatic music. Active participant in state hackathons (Andhra Quantum Valley Hackathon).",
      src: "/images/project_singing.png",
      span: "md:col-span-2 md:row-span-1 h-[248px]",
      icon: Music,
      link: "#",
      linkLabel: "Activities",
    },
  ];

  useGSAP(() => {
    // Reveal grid cells staggering in
    gsap.fromTo(
      ".project-grid-item",
      { opacity: 0, scale: 0.95, y: 30 },
      { opacity: 1, scale: 1, y: 0, duration: 0.7, stagger: 0.1, ease: "power3.out" }
    );
  }, { scope: containerRef });

  // 3D Parallax Tilt mouse move event handler
  const handleMouseMove = (e, cardEl) => {
    const rect = cardEl.getBoundingClientRect();
    const x = e.clientX - rect.left; // relative mouse X
    const y = e.clientY - rect.top;  // relative mouse Y
    const xc = rect.width / 2;       // center X
    const yc = rect.height / 2;      // center Y
    const dx = x - xc;
    const dy = y - yc;

    // Apply rotation tilt degrees (max 10deg)
    const tiltX = -(dy / yc) * 10;
    const tiltY = (dx / xc) * 10;

    // Glare relative position percentage
    const px = (x / rect.width) * 100;
    const py = (y / rect.height) * 100;

    gsap.to(cardEl, {
      rotateX: tiltX,
      rotateY: tiltY,
      transformPerspective: 1000,
      ease: "power2.out",
      duration: 0.3,
    });

    // Translate inner elements slightly opposite to make double parallax layered look
    const innerEl = cardEl.querySelector(".tilt-inner");
    if (innerEl) {
      gsap.to(innerEl, {
        x: (dx / xc) * 10,
        y: (dy / yc) * 10,
        ease: "power2.out",
        duration: 0.3,
      });
    }

    // Dynamic light reflection glare
    const glareEl = cardEl.querySelector(".tilt-glare");
    if (glareEl) {
      gsap.to(glareEl, {
        background: `radial-gradient(circle 200px at ${px}% ${py}%, rgba(255, 255, 255, 0.15), transparent)`,
        duration: 0.1,
      });
    }
  };

  // Reset tilt on mouse leave
  const handleMouseLeave = (cardEl) => {
    gsap.to(cardEl, {
      rotateX: 0,
      rotateY: 0,
      ease: "power2.out",
      duration: 0.5,
    });

    const innerEl = cardEl.querySelector(".tilt-inner");
    if (innerEl) {
      gsap.to(innerEl, {
        x: 0,
        y: 0,
        ease: "power2.out",
        duration: 0.5,
      });
    }

    const glareEl = cardEl.querySelector(".tilt-glare");
    if (glareEl) {
      gsap.to(glareEl, {
        background: "transparent",
        duration: 0.4,
      });
    }
  };

  return (
    <section ref={containerRef} className="w-full max-w-5xl mx-auto py-6 flex flex-col gap-12">
      {/* Section Header */}
      <div className="flex flex-col gap-2">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-card-border bg-card/40 text-xs font-semibold uppercase tracking-widest text-accent self-start">
          <Laptop className="w-4 h-4 text-accent" />
          Engineering Portfolio
        </div>
        <h2 className="text-4xl font-extrabold tracking-tight">Projects & Achievements</h2>
        <p className="text-muted-text text-sm md:text-base max-w-lg">
          A Bento Grid layout displaying AI systems, web development accomplishments, awards, and artistic involvements.
        </p>
      </div>

      {/* Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-4">
        {projects.map((proj) => {
          const ActionIcon = proj.icon;
          return (
            <div
              key={proj.id}
              onMouseMove={(e) => handleMouseMove(e, e.currentTarget)}
              onMouseLeave={(e) => handleMouseLeave(e.currentTarget)}
              className={`project-grid-item ${proj.span} relative rounded-3xl border border-card-border bg-card shadow-card-sm overflow-hidden group cursor-pointer origin-center transform-gpu`}
              style={{ transformStyle: "preserve-3d" }}
            >
              {/* Image container with subtle parallax scaling */}
              <div className="absolute inset-0 w-full h-full -z-10 transition-transform duration-700 group-hover:scale-105">
                <img
                  src={proj.src}
                  alt={proj.title}
                  className="w-full h-full object-cover brightness-[0.75] contrast-[1.03] dark:brightness-[0.5] group-hover:brightness-90 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
              </div>

              {/* Inner Glare Effect */}
              <div className="tilt-glare absolute inset-0 pointer-events-none mix-blend-overlay z-10" />

              {/* Content card info overlay */}
              <div className="absolute inset-0 p-6 md:p-8 flex flex-col justify-between items-start z-20 pointer-events-none">
                {/* Top Row: Icon Actions */}
                <div className="flex justify-between items-center w-full opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="p-2.5 rounded-xl bg-black/45 backdrop-blur-md text-white border border-white/10 flex items-center justify-center">
                    <ActionIcon className="w-4 h-4" />
                  </span>
                  <a
                    href={proj.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-xl bg-black/45 backdrop-blur-md text-white border border-white/10 hover:text-accent hover:border-accent/40 transition-colors flex items-center justify-center pointer-events-auto"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>

                {/* Bottom Row: Text content (lifts up on hover with parallax) */}
                <div className="tilt-inner flex flex-col gap-1.5 text-white">
                  <span className="text-[10px] uppercase font-bold tracking-widest text-accent">
                    {proj.category}
                  </span>
                  <h3 className="text-lg md:text-xl font-bold tracking-tight leading-snug group-hover:text-accent transition-colors">
                    {proj.title}
                  </h3>
                  <p className="text-xs text-zinc-300 max-w-sm mt-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {proj.desc}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
