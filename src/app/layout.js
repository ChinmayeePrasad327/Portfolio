import { Outfit, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import SmoothScroll from "@/components/SmoothScroll";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export const metadata = {
  title: "Chinmayee Pulupula | AI & ML Engineer | Full Stack Developer",
  description: "Portfolio of Venkata Radha Bala Chinmayee Pulupula, CSE (AI & ML) B.Tech student, showcasing ML pipelines, full-stack REST systems, and problem solving.",
  keywords: ["Chinmayee Pulupula", "AI Engineer", "ML developer", "Full Stack Developer", "MERN Stack", "Next.js Portfolio", "LeetCode Chinmayee_Pulupula"],
  authors: [{ name: "Venkata Radha Bala Chinmayee Pulupula" }],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${outfit.variable} ${jetbrainsMono.variable} antialiased`}>
      <head>
        {/* Prevent hydration flash for theme classes before JS evaluation */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                const theme = localStorage.getItem('theme') || 'dark';
                if (theme === 'dark') {
                  document.documentElement.classList.add('dark');
                  document.documentElement.style.colorScheme = 'dark';
                } else {
                  document.documentElement.classList.remove('dark');
                  document.documentElement.style.colorScheme = 'light';
                }
              } catch (_) {}
            `,
          }}
        />
      </head>
      <body className="font-sans min-h-screen bg-background text-foreground selection:bg-accent selection:text-accent-foreground">
        <ThemeProvider>
          <SmoothScroll>
            {children}
          </SmoothScroll>
        </ThemeProvider>
      </body>
    </html>
  );
}

