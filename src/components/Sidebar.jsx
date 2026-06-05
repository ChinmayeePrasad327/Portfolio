"use client";

import { useRef, useEffect } from "react";
import { useTheme } from "./ThemeProvider";
import { User, GraduationCap, Cpu, Palette, BarChart3, Mail, Sun, Moon } from "lucide-react";
import gsap from "gsap";

export default function Sidebar({ activeTab, setActiveTab }) {
  const { theme, toggleTheme, mounted } = useTheme();
  const toggleBtnRef = useRef(null);

  const menuItems = [
    { id: "intro", label: "Introduction", icon: User },
    { id: "academics", label: "Academics", icon: GraduationCap },
    { id: "skills", label: "Skills", icon: Cpu },
    { id: "artwork", label: "Artwork", icon: Palette },
    { id: "leetcode", label: "LeetCode Stats", icon: BarChart3 },
    { id: "contact", label: "Contact", icon: Mail },
  ];

  // Rotate toggle icon when theme changes or button is clicked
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

  return (
    <aside className="fixed left-0 top-0 z-30 h-screen w-64 border-r border-sidebar-border bg-sidebar px-4 py-8 flex flex-col justify-between select-none">
      {/* Brand logo / header */}
      <div className="flex flex-col gap-2 px-2">
        <h2 className="text-2xl font-bold tracking-tight bg-gradient-to-r from-accent to-purple-500 bg-clip-text text-transparent">
          A N T I G R A V I T Y
        </h2>
        <p className="text-xs text-muted-text uppercase font-semibold tracking-widest">
          Dashboard Portfolio
        </p>
      </div>

      {/* Navigation Links */}
      <nav className="flex flex-col gap-1.5 py-8">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`relative flex items-center gap-3.5 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-300 group ${
                isActive
                  ? "text-accent font-semibold"
                  : "text-muted-text hover:text-foreground hover:bg-card-border/5"
              }`}
            >
              {/* Active Tab Background Pill */}
              {isActive && (
                <span className="absolute inset-0 bg-accent/10 border-l-4 border-accent rounded-xl -z-10" />
              )}
              <Icon className={`w-5 h-5 transition-transform duration-300 group-hover:scale-110 ${
                isActive ? "text-accent" : "text-muted-text"
              }`} />
              {item.label}
            </button>
          );
        })}
      </nav>

      {/* Theme Toggle & Footer */}
      <div className="flex flex-col gap-6 px-2">
        <div className="flex items-center justify-between border-t border-sidebar-border pt-6">
          <span className="text-xs font-semibold text-muted-text uppercase tracking-widest">
            {theme === "dark" ? "Dark Mode" : "Light Mode"}
          </span>
          <button
            ref={toggleBtnRef}
            onClick={handleThemeToggle}
            aria-label="Toggle Theme"
            className="p-2.5 rounded-xl border border-sidebar-border bg-card hover:bg-card-border/10 cursor-pointer shadow-card-sm text-foreground flex items-center justify-center transition-colors"
          >
            {mounted && theme === "dark" ? (
              <Moon className="w-5 h-5 text-accent" />
            ) : (
              <Sun className="w-5 h-5 text-amber-500" />
            )}
          </button>
        </div>
        <p className="text-[10px] text-muted-text text-center font-mono opacity-80">
          © 2026 Antigravity
        </p>
      </div>
    </aside>
  );
}
