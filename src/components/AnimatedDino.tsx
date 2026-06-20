'use client';

import { useState } from 'react';

export default function AnimatedDino() {
  const [isWaving, setIsWaving] = useState(false);

  const handleClick = () => {
    setIsWaving(true);
    setTimeout(() => setIsWaving(false), 2000);
  };

  return (
    <button
      onClick={handleClick}
      className="relative cursor-pointer transition-transform duration-300 hover:scale-110 focus:outline-none focus:ring-4 focus:ring-amber-400/50 rounded-full"
      aria-label="Click the dino for a surprise"
    >
      {/* Glow effect */}
      <div className={`absolute inset-0 rounded-full blur-xl transition-opacity duration-500 ${isWaving ? 'opacity-60' : 'opacity-20'} bg-amber-500/30`} />

      {/* Dino SVG */}
      <div className={`relative ${isWaving ? 'animate-bounce' : 'animate-pulse'}`}>
        <svg
          width="120"
          height="120"
          viewBox="0 0 120 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="drop-shadow-lg"
        >
          {/* Body */}
          <ellipse cx="60" cy="70" rx="35" ry="40" fill="#F59E0B" />
          <ellipse cx="60" cy="70" rx="35" ry="40" fill="url(#bodyGrad)" />

          {/* Belly */}
          <ellipse cx="60" cy="78" rx="20" ry="25" fill="#FDE68A" opacity="0.5" />

          {/* Head */}
          <ellipse cx="60" cy="30" rx="28" ry="25" fill="#F59E0B" />
          <ellipse cx="60" cy="30" rx="28" ry="25" fill="url(#headGrad)" />

          {/* Snout */}
          <ellipse cx="60" cy="38" rx="18" ry="12" fill="#FDE68A" opacity="0.6" />

          {/* Eyes */}
          <ellipse cx="48" cy="28" rx="5" ry="6" fill="#1a1a1a" />
          <ellipse cx="72" cy="28" rx="5" ry="6" fill="#1a1a1a" />
          <ellipse cx="49" cy="27" rx="2" ry="2.5" fill="white" />
          <ellipse cx="73" cy="27" rx="2" ry="2.5" fill="white" />

          {/* Smile */}
          <path d="M48 42 C52 48 68 48 72 42" stroke="#92400E" strokeWidth="2.5" strokeLinecap="round" fill="none" />

          {/* Arms */}
          <g className={`${isWaving ? 'origin-[60px_50px]' : ''} ${isWaving ? 'animate-[wave_0.5s_ease-in-out_3]' : ''}`}>
            <ellipse cx="30" cy="55" rx="8" ry="6" fill="#F59E0B" />
            <ellipse cx="90" cy="55" rx="8" ry="6" fill="#F59E0B" />
          </g>

          {/* Legs */}
          <ellipse cx="45" cy="105" rx="12" ry="8" fill="#F59E0B" />
          <ellipse cx="75" cy="105" rx="12" ry="8" fill="#F59E0B" />

          {/* Tail */}
          <path d="M28 65 C15 60 5 50 8 40 C10 35 15 38 20 42" stroke="#F59E0B" strokeWidth="8" strokeLinecap="round" fill="none" />

          {/* Spots */}
          <circle cx="50" cy="55" r="3" fill="#D97706" opacity="0.5" />
          <circle cx="70" cy="60" r="2.5" fill="#D97706" opacity="0.5" />
          <circle cx="55" cy="48" r="2" fill="#D97706" opacity="0.5" />

          {/* Gradients */}
          <defs>
            <radialGradient id="bodyGrad" cx="50%" cy="30%">
              <stop offset="0%" stopColor="#FBBF24" stopOpacity="0.3" />
              <stop offset="100%" stopColor="transparent" />
            </radialGradient>
            <radialGradient id="headGrad" cx="50%" cy="30%">
              <stop offset="0%" stopColor="#FBBF24" stopOpacity="0.3" />
              <stop offset="100%" stopColor="transparent" />
            </radialGradient>
          </defs>
        </svg>
      </div>

      {/* Click hint */}
      <p className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[10px] text-amber-600/60 dark:text-amber-400/40 whitespace-nowrap opacity-0 hover:opacity-100 transition-opacity">
        click me!
      </p>
    </button>
  );
}
