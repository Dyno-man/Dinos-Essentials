import { GitPullRequest, X, Rss } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-zinc-200 dark:border-zinc-800 mt-auto">
      <div className="max-w-5xl mx-auto px-4 py-12 flex flex-col sm:flex-row items-center justify-between gap-6">
        {/* Left — personal links */}
        <div className="flex items-center gap-4">
          <a
            href="https://github.com/grant"
            target="_blank"
            rel="noopener noreferrer"
            className="text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-200 transition-colors"
            aria-label="GitHub"
          >
            <GitPullRequest className="w-5 h-5" />
          </a>
          <a
            href="https://x.com/grant"
            target="_blank"
            rel="noopener noreferrer"
            className="text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-200 transition-colors"
            aria-label="X / Twitter"
          >
            <X className="w-5 h-5" />
          </a>
          <a
            href="/rss.xml"
            className="text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-200 transition-colors"
            aria-label="RSS"
          >
            <Rss className="w-5 h-5" />
          </a>
        </div>

        {/* Right — sign-off */}
        <p className="text-sm text-zinc-400 dark:text-zinc-500">
          Built by <span className="text-amber-600 dark:text-amber-400">Grant</span> — with love and a dino mascot
        </p>
      </div>
    </footer>
  );
}
