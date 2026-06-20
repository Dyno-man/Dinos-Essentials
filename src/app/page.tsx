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
    <div className="min-h-screen flex flex-col bg-white dark:bg-black text-zinc-900 dark:text-zinc-100 font-sans">
      {/* Navigation bar */}
      <nav className="sticky top-0 z-50 backdrop-blur-sm bg-white/80 dark:bg-black/80 border-b border-zinc-200 dark:border-zinc-800">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
          <a href="/" className="flex items-center gap-2 text-lg font-bold">
            <span className="text-amber-500">🦕</span>
            <span>
              <span className="text-amber-500">Dinos</span>
              <span className="text-amber-600 dark:text-amber-300">-Essentials</span>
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
        <div className="max-w-5xl mx-auto w-full px-4">
          <div className="border-t border-zinc-200 dark:border-zinc-800" />
        </div>

        {/* Philosophy */}
        <Philosophy />

        {/* Divider */}
        <div className="max-w-5xl mx-auto w-full px-4">
          <div className="border-t border-zinc-200 dark:border-zinc-800" />
        </div>

        {/* Tools section */}
        <section className="max-w-5xl mx-auto px-4 py-16 w-full">
          {/* Section header */}
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-3">
              <span className="text-amber-500">Tools</span>
            </h2>
            <p className="text-zinc-500 dark:text-zinc-400 text-lg">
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

          {/* Coming soon divider */}
          <div className="mt-8 flex items-center gap-4">
            <div className="flex-1 border-t border-dashed border-zinc-300 dark:border-zinc-700" />
            <span className="text-sm text-zinc-400 dark:text-zinc-500 font-medium uppercase tracking-wider">
              More coming soon
            </span>
            <div className="flex-1 border-t border-dashed border-zinc-300 dark:border-zinc-700" />
          </div>

          {/* Coming soon cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
            <div className="group relative flex flex-col justify-between p-6 rounded-2xl bg-zinc-50 dark:bg-zinc-900/30 border border-zinc-200 dark:border-zinc-800 border-dashed">
              <div className="flex items-center gap-2 mb-3">
                <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-zinc-200 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400">
                  Coming soon
                </span>
              </div>
              <h3 className="text-xl font-semibold text-zinc-400 dark:text-zinc-500 mb-2">
                🦕 Tool 3
              </h3>
              <p className="text-zinc-400 dark:text-zinc-500 text-sm leading-relaxed">
                Something exciting is in the works.
              </p>
            </div>
            <div className="group relative flex flex-col justify-between p-6 rounded-2xl bg-zinc-50 dark:bg-zinc-900/30 border border-zinc-200 dark:border-zinc-800 border-dashed">
              <div className="flex items-center gap-2 mb-3">
                <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-zinc-200 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400">
                  Coming soon
                </span>
              </div>
              <h3 className="text-xl font-semibold text-zinc-400 dark:text-zinc-500 mb-2">
                🦕 Tool 4
              </h3>
              <p className="text-zinc-400 dark:text-zinc-500 text-sm leading-relaxed">
                Another one is on the way.
              </p>
            </div>
          </div>
        </section>

        {/* Divider */}
        <div className="max-w-5xl mx-auto w-full px-4">
          <div className="border-t border-zinc-200 dark:border-zinc-800" />
        </div>

        {/* CTA section */}
        <section className="max-w-5xl mx-auto px-4 py-16 w-full text-center">
          <div className="p-8 rounded-2xl bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900/50">
            <h2 className="text-2xl font-bold text-amber-900 dark:text-amber-100 mb-3">
              Interested in the tools?
            </h2>
            <p className="text-amber-700 dark:text-amber-300/80 mb-6">
              Check out the source code on GitHub.
            </p>
            <a
              href="https://github.com/grant"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-amber-500 hover:bg-amber-600 text-white font-medium transition-colors"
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
