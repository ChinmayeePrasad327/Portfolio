"use client";

import Navbar from "@/components/Navbar";
import Introduction from "@/components/Introduction";
import Academics from "@/components/Academics";
import Skills from "@/components/Skills";
import LeetCodeStats from "@/components/LeetCodeStats";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      {/* Fixed Top Navbar */}
      <Navbar />

      {/* Main Long-Scroll Workspace Container */}
      <main className="flex-1 w-full pt-20 flex flex-col">
        {/* Sections grouped vertically with spacing gaps */}
        <div className="w-full flex flex-col px-6 md:px-12 lg:px-16 py-8 gap-20 md:gap-28 lg:gap-36 max-w-7xl mx-auto">
          {/* Section 1: Introduction */}
          <section id="home" className="w-full">
            <Introduction />
          </section>

          {/* Section 2: Experience & Education */}
          <section id="experience" className="w-full">
            <Academics />
          </section>

          {/* Section 3: Skills */}
          <section id="skills" className="w-full">
            <Skills />
          </section>

          {/* Section 4: LeetCode Stats */}
          <section id="leetcode" className="w-full">
            <LeetCodeStats />
          </section>

          {/* Section 5: Projects & Achievements */}
          <section id="projects" className="w-full">
            <Projects />
          </section>

          {/* Section 6: Contact */}
          <section id="contact" className="w-full pb-16">
            <Contact />
          </section>
        </div>
      </main>
    </div>
  );
}
