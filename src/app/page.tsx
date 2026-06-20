import type { Metadata } from "next";
import Hero from "@/components/Hero";
import Philosophy from "@/components/Philosophy";
import ToolCard from "@/components/ToolCard";
import Footer from "@/components/Footer";
import ThemeToggle from "@/components/ThemeToggle";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Dinos-Essentials — Small tools, real use",
  description:
    "Dinos-Essentials is a collection of small, focused tools I actually use every day — no bloat, no fluff. Discover SpeedReader, Receipt Finance Tracker, and more.",
  keywords: [
    "dino",
    "tools",
    "open source",
    "productivity",
    "speed reader",
    "finance tracker",
    "RSS",
    "Grant",
  ],
  authors: [{ name: "Grant" }],
  manifest: "/manifest.json",
  icons: {
    icon: [
      { url: "/favicon.ico", type: "image/x-icon" },
      { url: "/dino-logo.png", type: "image/png" },
    ],
    apple: [
      { url: "/dino-logo.png", type: "image/png" },
    ],
  },
  openGraph: {
    title: "Dinos-Essentials — Small tools, real use",
    description:
      "Dinos-Essentials is a collection of small, focused tools I actually use every day — no bloat, no fluff.",
    type: "website",
    url: "https://dinosessentials.xyz",
    siteName: "Dinos-Essentials",
    images: [
      {
        url: "/dino-logo.png",
        width: 120,
        height: 120,
        alt: "Dinos-Essentials dino mascot",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "Dinos-Essentials — Small tools, real use",
    description:
      "Small tools, real use — no bloat, no fluff. Discover SpeedReader, Receipt Finance Tracker, and more.",
    images: ["/dino-logo.png"],
  },
};

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--background)] text-[var(--foreground)] font-sans">
      {/* Navigation bar */}
      <nav className="sticky top-0 z-50 border-b border-[var(--border)] bg-[var(--panel)]">
        <div className="max-w-[1180px] mx-auto px-6 py-3 flex items-center justify-between">
          <a href="/" className="flex items-center gap-2.5 font-bold text-[15px] no-underline text-[var(--foreground)]">
            <div className="w-[34px] h-[34px] rounded-[8px] bg-[var(--accent)] flex items-center justify-center overflow-hidden">
              <img src="/dino-logo.png" alt="" className="w-5 h-5" />
            </div>
            <span>
              <span className="text-[var(--accent)]">Dinos</span>
              <span className="text-[var(--accent-dark)]">-Essentials</span>
            </span>
          </a>
          <div className="flex items-center gap-2">
            <ThemeToggle />
          </div>
        </div>
      </nav>

      {/* Main content */}
      <main className="flex-1 flex flex-col">
        {/* Hero */}
        <Hero />

        {/* Divider */}
        <div className="max-w-[1180px] mx-auto w-full px-6">
          <div className="border-t border-[var(--border)]" />
        </div>

        {/* Philosophy */}
        <Philosophy />

        {/* Divider */}
        <div className="max-w-[1180px] mx-auto w-full px-6">
          <div className="border-t border-[var(--border)]" />
        </div>

        {/* Tools section */}
        <section className="max-w-[1180px] mx-auto px-6 py-12 w-full">
          {/* Section header */}
          <div className="text-center mb-10">
            <h2 className="text-[28px] font-bold text-[var(--foreground)] mb-3">
              Tools
            </h2>
            <p className="text-[var(--muted)] text-[16px]">
              Everything I build, all in one place.
            </p>
          </div>

          {/* Tool cards grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <ToolCard
              tool={{
                name: "SpeedReader",
                description: "Read 2-3x faster with RSVP technology — no bloat, no sign-up.",
                url: "https://speed-reader.dinosessentials.xyz",
                healthCheckUrl: "https://speed-reader.dinosessentials.xyz",
                category: "productivity",
                status: "unknown",
              }}
            />
            <ToolCard
              tool={{
                name: "Receipt Finance Tracker",
                description:
                  "Self-hosted receipt ingestion and spending analytics — upload photos, track every dollar.",
                url: "https://finance.dinosessentials.xyz",
                healthCheckUrl: "https://finance.dinosessentials.xyz",
                category: "finance",
                status: "unknown",
              }}
            />
          </div>
        </section>

        {/* Divider */}
        <div className="max-w-[1180px] mx-auto w-full px-6">
          <div className="border-t border-[var(--border)]" />
        </div>

        {/* CTA section */}
        <section className="max-w-[1180px] mx-auto px-6 py-12 w-full text-center">
          <div className="p-8 rounded-[12px] bg-[var(--panel)] border border-[var(--border)] shadow-[var(--shadow)]">
            <h2 className="text-[28px] font-bold text-[var(--foreground)] mb-3">
              Interested in the tools?
            </h2>
            <p className="text-[var(--muted)] mb-6">
              Check out the source code on GitHub.
            </p>
            <a
              href="https://github.com/grant"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-[10px] bg-[var(--accent)] hover:bg-[var(--accent-dark)] text-white font-bold transition-colors"
            >
              <span>View on GitHub</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </section>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
