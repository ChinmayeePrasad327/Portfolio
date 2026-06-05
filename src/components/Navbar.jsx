"use client";

import { useEffect, useState, useRef } from "react";
import { useTheme } from "./ThemeProvider";
import { Sun, Moon, Sparkles, Menu, X } from "lucide-react";
import gsap from "gsap";

export default function Navbar() {
  const { theme, toggleTheme, mounted } = useTheme();
  const [activeSection, setActiveSection] = useState("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const toggleBtnRef = useRef(null);

  const navLinks = [
    { id: "home", label: "Home" },
    { id: "experience", label: "Experience & Education" },
    { id: "skills", label: "Skills" },
    { id: "leetcode", label: "LeetCode Stats" },
    { id: "projects", label: "Projects & Achievements" },
    { id: "contact", label: "Contact" },
  ];

  // 1. Scroll Spy Hook to highlight active section
  useEffect(() => {
    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observerOptions = {
      root: null,
      rootMargin: "-40% 0px -50% 0px", // triggers when section center is near viewport middle
      threshold: 0.1,
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    navLinks.forEach((link) => {
      const el = document.getElementById(link.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // 2. Rotate theme toggler icon on click
  const handleThemeToggle = () => {
    if (toggleBtnRef.current) {
      gsap.to(toggleBtnRef.current, {
        rotation: theme === "dark" ? "+=180" : "-=180",
        duration: 0.5,
        ease: "back.out(1.5)",
      });
    }
    toggleTheme();
  };

  // 3. Smooth scroll helper for fallback
  const handleScrollTo = (e, id) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 h-20 bg-background/70 backdrop-blur-md border-b border-card-border z-40 px-6 md:px-12 lg:px-16 flex items-center justify-between transition-colors select-none">
      {/* Name / Logo */}
      <a
        href="#home"
        onClick={(e) => handleScrollTo(e, "home")}
        className="flex items-center gap-2 group cursor-pointer"
      >
        <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-accent to-purple-500 bg-clip-text text-transparent group-hover:scale-105 transition-transform duration-300">
          CHINMAYEE PULUPULA
        </span>
      </a>

      {/* Desktop Navigation Links */}
      <nav className="hidden lg:flex items-center gap-1">
        {navLinks.map((link) => {
          const isActive = activeSection === link.id;
          return (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => handleScrollTo(e, link.id)}
              className={`relative px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                isActive ? "text-accent font-semibold" : "text-muted-text hover:text-foreground"
              }`}
            >
              {isActive && (
                <span className="absolute inset-0 bg-accent/8 border-b-2 border-accent rounded-xl -z-10" />
              )}
              {link.label}
            </a>
          );
        })}
      </nav>

      {/* Actions: Theme Toggle & Mobile Menu Trigger */}
      <div className="flex items-center gap-4">
        {/* Theme Switcher Button */}
        <button
          ref={toggleBtnRef}
          onClick={handleThemeToggle}
          aria-label="Toggle Theme"
          className="p-2.5 rounded-xl border border-card-border bg-card hover:bg-card-border/10 cursor-pointer shadow-card-sm text-foreground flex items-center justify-center transition-colors"
        >
          {mounted && theme === "dark" ? (
            <Moon className="w-5 h-5 text-accent" />
          ) : (
            <Sun className="w-5 h-5 text-amber-500" />
          )}
        </button>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2.5 rounded-xl border border-card-border bg-card hover:bg-card-border/10 cursor-pointer text-foreground flex items-center justify-center"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer Overlay */}
      {mobileMenuOpen && (
        <div className="lg:hidden absolute top-20 left-0 right-0 border-b border-card-border bg-background/95 backdrop-blur-lg flex flex-col p-6 gap-3 animate-fade-in shadow-card-lg">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => handleScrollTo(e, link.id)}
                className={`px-4 py-3 rounded-xl text-base font-semibold transition-all ${
                  isActive ? "bg-accent/15 text-accent" : "text-muted-text hover:text-foreground"
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </div>
      )}
    </header>
  );
}
