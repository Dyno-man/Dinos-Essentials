import AnimatedDino from './AnimatedDino';

export default function Hero() {
  return (
    <section className="relative flex flex-col items-center justify-center min-h-[60vh] text-center px-4 overflow-hidden">
      {/* Background dino silhouette */}
      <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] pointer-events-none">
        <svg width="600" height="600" viewBox="0 0 600 600" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M300 50 C250 50 200 80 180 120 C160 160 150 200 140 250 C130 300 120 350 110 400 C100 450 90 480 100 500 C110 520 140 530 180 520 C200 515 220 500 240 480 L300 400 L360 480 C380 500 400 515 420 520 C460 530 490 520 500 500 C510 480 500 450 490 400 C480 350 470 300 460 250 C450 200 440 160 420 120 C400 80 350 50 300 50Z" fill="currentColor" />
        </svg>
      </div>

      {/* Animated dino mascot */}
      <div className="relative z-10 mb-8">
        <AnimatedDino />
      </div>

      {/* Tagline */}
      <h1 className="relative z-10 text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight mb-4">
        <span className="text-amber-500 dark:text-amber-400">Dinos</span>
        <span className="text-amber-600 dark:text-amber-300">-Essentials</span>
      </h1>

      <p className="relative z-10 text-lg sm:text-xl text-zinc-600 dark:text-zinc-400 max-w-2xl">
        Small tools, real use — no bloat, no fluff.
      </p>
    </section>
  );
}
