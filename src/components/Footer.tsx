import { GitPullRequest, X, Rss } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="landing-footer border-t border-[var(--border)]">
      <div className="landing-footer-inner max-w-[1180px] mx-auto px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-6">
        {/* Left — personal links */}
        <div className="landing-footer-links flex items-center gap-6">
          <a
            href="https://github.com/grant"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--muted)] hover:text-[var(--accent-dark)] dark:hover:text-[#5eead4] transition-colors no-underline inline-flex items-center gap-1.5 text-[14px] font-semibold"
            aria-label="GitHub"
          >
            <GitPullRequest className="w-5 h-5" />
            <span>GitHub</span>
          </a>
          <a
            href="https://x.com/grant"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--muted)] hover:text-[var(--accent-dark)] dark:hover:text-[#5eead4] transition-colors no-underline inline-flex items-center gap-1.5 text-[14px] font-semibold"
            aria-label="X / Twitter"
          >
            <X className="w-5 h-5" />
            <span>X</span>
          </a>
          <a
            href="/rss.xml"
            className="text-[var(--muted)] hover:text-[var(--accent-dark)] dark:hover:text-[#5eead4] transition-colors no-underline inline-flex items-center gap-1.5 text-[14px] font-semibold"
            aria-label="RSS"
          >
            <Rss className="w-5 h-5" />
            <span>RSS</span>
          </a>
        </div>

        {/* Right — sign-off */}
        <p className="landing-footer-signoff text-sm text-[var(--muted)]">
          Built by Grant — with love and a dino mascot
        </p>
      </div>
    </footer>
  );
}
