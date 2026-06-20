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
    ? 'online'
    : status === 'offline'
    ? 'offline'
    : 'checking';

  const statusText = status === 'online'
    ? 'Online'
    : status === 'offline'
    ? 'Offline'
    : 'Checking...';

  const categoryTag: Record<string, string> = {
    productivity: 'tag-productivity',
    finance: 'tag-finance',
  };

  const categoryTagClass = categoryTag[tool.category] || '';

  return (
    <div
      className="card"
    >
      {/* Status and category */}
      <div className="flex items-center gap-2">
        <span
          className={`tag ${categoryTagClass}`}
        >
          {tool.category}
        </span>
        <span
          className={`status-badge-status ${statusColor}`}
        >
          <span className={`status-dot ${statusColor}`} />
          {statusText}
        </span>
      </div>

      {/* Tool name */}
      <h3 className="landing-tool-card-name">
        {tool.name}
      </h3>

      {/* Description */}
      <p className="landing-tool-card-description">
        {tool.description}
      </p>

      {/* Visit link */}
      <a
        href={tool.url}
        target="_blank"
        rel="noopener noreferrer"
        className="landing-tool-card-cta"
      >
        <span>Visit</span>
        <ArrowRight className="w-4 h-4" />
      </a>
    </div>
  );
}
