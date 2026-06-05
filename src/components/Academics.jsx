"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Briefcase, Calendar, Award, BookOpen } from "lucide-react";

// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

export default function Academics() {
  const containerRef = useRef(null);

  const timelineItems = [
    {
      type: "work",
      title: "Intern, Infosys Springboard",
      institution: "Infosys",
      period: "Dec 2025 - March 2026",
      details: [
        "Developed an end-to-end Machine Learning pipeline for phishing URL classification, enhancing detection accuracy by 20%.",
        "Created a React dashboard for real-time URL scan results, improving user experience with interactive features.",
        "Implemented SQLite for user-specific scan history, optimizing data management and retrieval efficiency."
      ],
      tags: ["Machine Learning", "React Dashboard", "SQLite", "Pipeline Design"],
    },
    {
      type: "work",
      title: "Intern, Google AI - ML EduSkills",
      institution: "Google AI - ML EduSkills Program",
      period: "2025",
      details: [
        "Developed end-to-end ML workflows, including data preprocessing and model training, achieving a 20% increase in model accuracy on real-world datasets.",
        "Analyzed feature importance and performance trade-offs, optimizing supervised learning models for better efficiency and accuracy."
      ],
      tags: ["Google AI", "Model Training", "Data Preprocessing", "Feature Importance"],
    },
    {
      type: "education",
      title: "B.Tech in Computer Science Engineering (AI & ML)",
      institution: "Prasad V. Potluri Siddhartha Institute of Technology",
      period: "Sep 2023 - April 2027",
      gpa: "CGPA: 9.18 (Upto 3-2 Semester)",
      details: [
        "Undergoing comprehensive training in Artificial Intelligence, Machine Learning, Data Structures, Algorithms, DBMS, and Computer Networks.",
        "Maintaining academic excellence with a CGPA of 9.18 through 3-2 semesters."
      ],
      tags: ["AI & ML", "Algorithms & DSA", "Database Management", "Networks"],
    },
  ];

  useGSAP(() => {
    // 1. Line drawing scroll trigger animation
    gsap.fromTo(
      ".timeline-line-progress",
      { scaleY: 0 },
      {
        scaleY: 1,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 30%",
          end: "bottom 70%",
          scrub: true,
        },
      }
    );

    // 2. Animate timeline cards and nodes as they scroll in
    const cards = gsap.utils.toArray(".timeline-card");
    const dots = gsap.utils.toArray(".timeline-dot");

    cards.forEach((card, idx) => {
      const isLeft = idx % 2 === 0;
      gsap.fromTo(
        card,
        {
          opacity: 0,
          x: isLeft ? -50 : 50,
          scale: 0.95,
        },
        {
          opacity: 1,
          x: 0,
          scale: 1,
          duration: 0.7,
          ease: "power2.out",
          scrollTrigger: {
            trigger: card,
            start: "top 85%",
            end: "top 60%",
            toggleActions: "play none none reverse",
          },
        }
      );
    });

    dots.forEach((dot) => {
      gsap.fromTo(
        dot,
        {
          opacity: 0,
          scale: 0,
        },
        {
          opacity: 1,
          scale: 1,
          duration: 0.5,
          ease: "back.out(2)",
          scrollTrigger: {
            trigger: dot,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        }
      );
    });
  }, { scope: containerRef });

  return (
    <section ref={containerRef} className="w-full max-w-5xl mx-auto py-6 flex flex-col gap-12">
      {/* Section Header */}
      <div className="flex flex-col gap-2">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-card-border bg-card/40 text-xs font-semibold uppercase tracking-widest text-accent self-start">
          <Briefcase className="w-4 h-4 text-accent" />
          Professional Path
        </div>
        <h2 className="text-4xl font-extrabold tracking-tight">Experience & Education</h2>
        <p className="text-muted-text text-sm md:text-base max-w-lg">
          My timeline detailing machine learning internships, academic achievements, and university coursework.
        </p>
      </div>

      {/* Vertical Timeline container */}
      <div className="relative mt-8">
        {/* Background Grey Center/Left Line */}
        <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-1 bg-card-border -translate-x-1/2 rounded-full" />
        
        {/* Drawing Active Accent Line */}
        <div className="timeline-line-progress absolute left-8 md:left-1/2 top-0 bottom-0 w-1 bg-accent -translate-x-1/2 origin-top scale-y-0 rounded-full" />

        {/* Timeline Events */}
        <div className="flex flex-col gap-16">
          {timelineItems.map((item, idx) => {
            const isLeft = idx % 2 === 0;
            const isWork = item.type === "work";
            return (
              <div
                key={idx}
                className={`flex flex-col md:flex-row relative w-full ${
                  isLeft ? "md:justify-start" : "md:justify-end"
                }`}
              >
                {/* Center dot indicator */}
                <div className="timeline-dot absolute left-8 md:left-1/2 top-6 w-5 h-5 -translate-x-1/2 flex items-center justify-center rounded-full bg-background border-4 border-accent shadow-sm z-10" />

                {/* Event Card */}
                <div
                  className={`w-full md:w-[46%] pl-16 md:pl-0 timeline-card ${
                    isLeft ? "md:text-right" : "md:text-left"
                  }`}
                >
                  <div className="p-6 md:p-8 rounded-2xl border border-card-border bg-card shadow-card-sm hover:shadow-card-md hover:border-accent/30 transition-all duration-300 relative group overflow-hidden">
                    {/* Corner gradient glow on hover */}
                    <div className="absolute -inset-px bg-gradient-to-r from-accent/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl pointer-events-none" />

                    {/* Meta info row */}
                    <div className={`flex flex-wrap items-center gap-3 mb-4 text-xs font-semibold ${
                      isLeft ? "md:justify-end" : "md:justify-start"
                    }`}>
                      <span className="flex items-center gap-1 bg-accent/10 text-accent px-2.5 py-1 rounded-md">
                        <Calendar className="w-3.5 h-3.5" />
                        {item.period}
                      </span>
                      {item.gpa && (
                        <span className="flex items-center gap-1 bg-emerald-500/10 text-emerald-500 px-2.5 py-1 rounded-md">
                          <Award className="w-3.5 h-3.5" />
                          {item.gpa}
                        </span>
                      )}
                      <span className={`px-2.5 py-1 rounded-md uppercase tracking-wider text-[9px] ${
                        isWork 
                          ? "bg-purple-500/10 text-purple-500" 
                          : "bg-blue-500/10 text-blue-500"
                      }`}>
                        {isWork ? "Internship" : "Education"}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold tracking-tight text-foreground mb-1 group-hover:text-accent transition-colors">
                      {item.title}
                    </h3>
                    <h4 className="text-sm font-semibold text-muted-text mb-4">
                      {item.institution}
                    </h4>
                    
                    <ul className={`text-muted-text text-sm leading-relaxed mb-6 space-y-2 text-left list-none`}>
                      {item.details.map((detail, dIdx) => (
                        <li key={dIdx} className="flex gap-2 items-start">
                          <span className="text-accent mt-1 select-none">•</span>
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Highlights row */}
                    <div className={`flex flex-wrap gap-2 ${
                      isLeft ? "md:justify-end" : "md:justify-start"
                    }`}>
                      {item.tags.map((tag, hIdx) => (
                        <span
                          key={hIdx}
                          className="text-xs px-2.5 py-1 rounded-full border border-card-border bg-card-border/20 text-foreground/80 font-medium"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
