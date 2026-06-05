"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Cpu, Terminal, Layers, Database, Award, CheckCircle } from "lucide-react";

export default function Skills() {
  const containerRef = useRef(null);

  const skillGroups = [
    {
      title: "Core Languages",
      icon: Terminal,
      skills: [
        { name: "Java", desc: "Data Structures, Algorithms & OOPs" },
        { name: "Python", desc: "Machine Learning & RAG Pipelines" },
        { name: "Data Structures & Algorithms", desc: "Competitive Coding & Problem Solving" },
        { name: "OOPs & OS Principles", desc: "System Design Foundations" },
      ],
    },
    {
      title: "Frameworks & Libraries",
      icon: Layers,
      skills: [
        { name: "React.js", desc: "Interactive Scan Result Dashboards" },
        { name: "Node.js & Express.js", desc: "Scalable Backend REST APIs" },
        { name: "MERN Stack", desc: "End-to-End Web Applications" },
        { name: "Scikit-learn", desc: "Supervised ML Phishing URL Classifier" },
      ],
    },
    {
      title: "Databases & Infrastructure",
      icon: Database,
      skills: [
        { name: "MySQL & SQLite", desc: "Relational Queries & scan history logs" },
        { name: "MongoDB", desc: "Flexible Schema designs for Event Management" },
        { name: "Git & GitHub", desc: "Collaborative VCS & Code Integration" },
        { name: "Computer Networks", desc: "CCNA routing and switching principles" },
      ],
    },
  ];

  const certifications = [
    {
      name: "Design & Analysis of Algorithms",
      issuer: "IIT Madras",
      grade: "Elite Status",
    },
    {
      name: "Programming in Java",
      issuer: "IIT Kharagpur",
      grade: "Elite Status",
    },
    {
      name: "Introduction to R",
      issuer: "IIT Kanpur",
      grade: "Elite + Silver Medal",
    },
    {
      name: "CCNA Routing & Switching (Modules 1-3)",
      issuer: "Cisco Networking Academy",
      grade: "Completed Validation",
    },
    {
      name: "Java & Python Course Certificates",
      issuer: "IIT Bombay Spoken Tutorials",
      grade: "Professional Valued",
    },
  ];

  useGSAP(() => {
    // Stagger reveal skill group cards
    gsap.fromTo(
      ".skill-card",
      { opacity: 0, y: 30, scale: 0.95 },
      { opacity: 1, y: 0, scale: 1, duration: 0.6, stagger: 0.1, ease: "power2.out" }
    );

    // Stagger reveal certifications cards
    gsap.fromTo(
      ".cert-card",
      { opacity: 0, x: -20 },
      { opacity: 1, x: 0, duration: 0.5, delay: 0.3, stagger: 0.08, ease: "power2.out" }
    );
  }, { scope: containerRef });

  return (
    <section ref={containerRef} className="w-full max-w-5xl mx-auto py-6 flex flex-col gap-16">
      {/* Section Header */}
      <div className="flex flex-col gap-2">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-card-border bg-card/40 text-xs font-semibold uppercase tracking-widest text-accent self-start">
          <Cpu className="w-4 h-4 text-accent" />
          Technical Arsenal
        </div>
        <h2 className="text-4xl font-extrabold tracking-tight">Skills & Certifications</h2>
        <p className="text-muted-text text-sm md:text-base max-w-lg">
          Descriptive catalog of engineering proficiencies and verified institutional credentials.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Descriptive Skills Categories (Col Span 7) */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <h3 className="text-xl font-bold tracking-tight text-foreground flex items-center gap-2">
            <Terminal className="w-5 h-5 text-accent" /> Core Competencies
          </h3>
          
          <div className="flex flex-col gap-6">
            {skillGroups.map((group, gIdx) => {
              const Icon = group.icon;
              return (
                <div
                  key={gIdx}
                  className="skill-card p-6 rounded-2xl border border-card-border bg-card shadow-card-sm flex flex-col gap-4"
                >
                  <div className="flex items-center gap-2.5 text-accent">
                    <Icon className="w-5 h-5" />
                    <h4 className="font-bold text-base text-foreground">{group.title}</h4>
                  </div>
                  
                  <div className="flex flex-col gap-3">
                    {group.skills.map((skill, sIdx) => (
                      <div key={sIdx} className="flex gap-3 items-start border-l border-card-border pl-3 ml-1">
                        <div className="flex flex-col">
                          <span className="font-semibold text-sm text-foreground/90">{skill.name}</span>
                          <span className="text-xs text-muted-text mt-0.5">{skill.desc}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Certifications Showcase (Col Span 5) */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <h3 className="text-xl font-bold tracking-tight text-foreground flex items-center gap-2">
            <Award className="w-5 h-5 text-accent animate-pulse" /> Certifications
          </h3>

          <div className="flex flex-col gap-4">
            {certifications.map((cert, cIdx) => (
              <div
                key={cIdx}
                className="cert-card p-5 rounded-2xl border border-card-border bg-card shadow-card-sm hover:border-accent/30 transition-colors flex items-start gap-4"
              >
                <div className="p-2.5 rounded-xl bg-accent/15 text-accent flex items-center justify-center mt-0.5">
                  <CheckCircle className="w-5 h-5" />
                </div>
                <div className="flex flex-col">
                  <h4 className="font-bold text-sm text-foreground leading-snug">
                    {cert.name}
                  </h4>
                  <span className="text-xs font-semibold text-muted-text mt-1">
                    {cert.issuer}
                  </span>
                  <span className="text-[10px] uppercase font-bold tracking-wider text-accent mt-2 bg-accent/10 px-2 py-0.5 rounded self-start">
                    {cert.grade}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
