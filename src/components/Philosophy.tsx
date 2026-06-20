export default function Philosophy() {
  return (
    <section className="max-w-3xl mx-auto px-4 py-16">
      <div className="relative p-8 rounded-2xl bg-zinc-100 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800">
        {/* Quote mark */}
        <div className="absolute -top-3 left-6 text-5xl text-amber-500/30 font-serif">"</div>
        <blockquote className="text-lg leading-relaxed text-zinc-700 dark:text-zinc-300">
          I build small, focused tools I actually use every day. Not bloated platforms
          chasing features nobody asked for. Each tool solves a real problem. They're
          open source because the best tools are the ones anyone can use.
        </blockquote>
        <div className="mt-4 flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-amber-500 flex items-center justify-center">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1a1a1a" strokeWidth="2">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
          </div>
          <span className="text-sm text-zinc-500 dark:text-zinc-400">— Grant</span>
        </div>
      </div>
    </section>
  );
}
