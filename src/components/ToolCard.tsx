'use client';

import { ArrowRight } from 'lucide-react';
import { useState, useEffect } from 'react';

interface Tool {
  name: string;
  description: string;
  url: string;
  healthCheckUrl: string;
  category: string;
  status: string;
}

export default function ToolCard({ tool }: { tool: Tool }) {
  const [status, setStatus] = useState(tool.status);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (status !== 'unknown') {
      setLoading(false);
      return;
    }
    setLoading(true);
    const controller = new AbortController();
    fetch(tool.healthCheckUrl, { signal: controller.signal })
      .then((res) => {
        if (res.ok) {
          setStatus('online');
        } else {
          setStatus('offline');
        }
      })
      .catch(() => {
        setStatus('offline');
      })
      .finally(() => {
        setLoading(false);
      });
    return () => controller.abort();
  }, [tool.healthCheckUrl, status]);

  const statusColor = status === 'online'
    ? 'bg-emerald-500'
    : status === 'offline'
    ? 'bg-red-500'
    : 'bg-zinc-400 dark:bg-zinc-500';

  const statusText = status === 'online'
    ? 'Online'
    : status === 'offline'
    ? 'Offline'
    : 'Checking...';

  const categoryColors: Record<string, string> = {
    productivity: 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300',
    finance: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-300',
    default: 'bg-zinc-100 text-zinc-800 dark:bg-zinc-800 dark:text-zinc-300',
  };

  const categoryColor = categoryColors[tool.category] || categoryColors.default;

  return (
    <div
      className="group relative flex flex-col justify-between p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:border-amber-400/50 dark:hover:border-amber-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-amber-500/10 hover:-translate-y-1"
    >
      {/* Status indicator */}
      <div className="flex items-center gap-2 mb-3">
        <span
          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${categoryColor}`}
        >
          {tool.category}
        </span>
        <div className="flex items-center gap-1.5">
          <span
            className={`w-2.5 h-2.5 rounded-full ${statusColor} ${status === 'online' ? 'animate-pulse' : ''}`}
          />
          <span
            className={`text-xs ${loading ? 'text-zinc-400' : status === 'online' ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-500'}`}
          >
            {statusText}
          </span>
        </div>
      </div>

      {/* Tool name */}
      <h3 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100 mb-2">
        🦕 {tool.name}
      </h3>

      {/* Description */}
      <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed mb-4 flex-1">
        {tool.description}
      </p>

      {/* Visit link */}
      <a
        href={tool.url}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 text-sm font-medium text-amber-600 dark:text-amber-400 hover:text-amber-700 dark:hover:text-amber-300 group-hover:gap-3 transition-all"
      >
        <span>Visit</span>
        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
      </a>

      {/* Hover glow effect */}
      <div className="absolute inset-0 rounded-2xl bg-amber-500/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
    </div>
  );
}
