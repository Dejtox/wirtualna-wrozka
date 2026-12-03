"use client";

import { useEffect, useState } from "react";

export function CrystalBall({ asking = false }: { asking?: boolean }) {
  return (
    <div className={`ball ${asking ? "is-asking" : ""}`} aria-hidden="true">
      <svg viewBox="0 0 200 224" fill="none" stroke="currentColor" strokeLinecap="round">
        <defs>
          <clipPath id="ball-clip">
            <circle cx="100" cy="94" r="78" />
          </clipPath>
        </defs>
        <circle cx="100" cy="94" r="84" strokeWidth="0.6" strokeDasharray="1 6" />
        <circle cx="100" cy="94" r="78" strokeWidth="1.2" />
        <g className="ball__mist" clipPath="url(#ball-clip)" strokeWidth="1">
          <path d="M30 110 C55 92 75 120 100 104 C125 88 145 116 172 98" />
          <path d="M34 82 C60 66 80 92 104 78 C128 64 150 88 168 72" strokeDasharray="2 5" />
          <path d="M40 132 C64 120 86 142 110 128 C134 114 150 134 166 124" />
        </g>
        <path d="M62 50 a52 52 0 0 1 34 -14" strokeWidth="1.2" />
        <path d="M54 62 l2 -3" strokeWidth="1.2" />
        <path d="M58 168 H142 L150 186 H50 Z" strokeWidth="1.2" />
        <path d="M40 186 H160 M46 196 H154" strokeWidth="1.2" />
        <path d="M70 168 c4 -8 56 -8 60 0" strokeWidth="0.8" />
      </svg>
    </div>
  );
}

export function BallAnswer({ answer, fresh, label }: { answer: string; fresh: boolean; label: string }) {
  const [shown, setShown] = useState(!fresh);
  useEffect(() => {
    if (!fresh) return;
    const id = setTimeout(() => setShown(true), 2600);
    return () => clearTimeout(id);
  }, [fresh]);
  return (
    <div className="ball-stage">
      <CrystalBall asking={!shown} />
      <div aria-live="polite" style={{ minHeight: 120 }} className="stack center">
        {shown && (
          <>
            <p className="label label--accent">{label}</p>
            <p className="ball__answer">{answer}</p>
          </>
        )}
      </div>
    </div>
  );
}
