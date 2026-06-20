export default function Philosophy() {
  return (
    <section className="max-w-3xl mx-auto px-6 py-12">
      <div className="card">
        <p className="text-[16px] leading-relaxed text-[var(--foreground)]">
          I build small, focused tools I actually use every day. Not bloated platforms
          chasing features nobody asked for. Each tool solves a real problem. They&apos;re
          open source because the best tools are the ones anyone can use.
        </p>
        <div className="flex items-center gap-2 mt-4">
          <div className="w-8 h-8 rounded-full bg-[var(--accent)] flex items-center justify-center">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
          </div>
          <span className="text-sm text-[var(--muted)]">— Grant</span>
        </div>
      </div>
    </section>
  );
}
