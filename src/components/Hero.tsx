export default function Hero() {
  return (
    <section className="relative flex flex-col items-center justify-center py-20 text-center px-6 overflow-hidden">
      {/* Dino logo */}
      <div className="relative z-10 mb-8">
        <img
          src="/dino-logo.png"
          alt="Dinos-Essentials"
          className="w-20 h-20 rounded-xl"
        />
      </div>

      {/* Tagline */}
      <h1 className="relative z-10 text-[42px] sm:text-[48px] md:text-[56px] font-bold tracking-tight mb-4">
        <span className="text-[var(--accent)]">Dinos</span>
        <span className="text-[var(--accent-dark)]">-Essentials</span>
      </h1>

      <p className="relative z-10 text-[16px] text-[var(--muted)] max-w-2xl">
        Small tools, real use — no bloat, no fluff.
      </p>
    </section>
  );
}
