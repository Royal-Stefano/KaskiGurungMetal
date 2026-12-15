import { useEffect, useState } from 'react';

const WORD_TOP = 'KASKI'.split('');
const WORD_BOTTOM = 'GURUNG'.split('');

export function Preloader() {
  const [phase, setPhase] = useState<'build' | 'exit' | 'done'>('build');
  const [percent, setPercent] = useState(0);
  const [stepCount, setStepCount] = useState(0);

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (reducedMotion) {
      setPercent(100);
      setStepCount(18);
      setPhase('exit');
      const t = window.setTimeout(() => setPhase('done'), 250);
      return () => window.clearTimeout(t);
    }

    const totalBuildMs = 2600;
    const start = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const ratio = Math.min(1, elapsed / totalBuildMs);
      const eased = 1 - Math.pow(1 - ratio, 2.2);
      setPercent(Math.round(eased * 100));
      setStepCount(Math.min(18, Math.round(eased * 18)));

      if (ratio < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);

    const exitTimer = window.setTimeout(() => {
      setPhase('exit');
    }, 2900);

    const doneTimer = window.setTimeout(() => {
      setPhase('done');
    }, 4000);

    return () => {
      cancelAnimationFrame(frameId);
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
    };
  }, []);

  if (phase === 'done') return null;

  const isExiting = phase === 'exit';

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[200] flex touch-none flex-col justify-between overflow-hidden bg-[#14161A] text-[#F8F8F5] transition-transform duration-[1000ms] ease-[cubic-bezier(0.76,0,0.24,1)] ${
        isExiting ? '-translate-y-full' : 'translate-y-0'
      }`}
    >
      {/* 24px Blueprint Grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #a6aaa5 1px, transparent 1px), linear-gradient(to bottom, #a6aaa5 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
      />

      {/* 2px Amber Bottom Edge */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-[#FFB000]" />

      {/* Top-Right CAD Metadata Sheet */}
      <div
        className={`relative z-10 flex justify-end px-6 pt-7 transition-all duration-500 sm:px-12 ${
          isExiting ? '-translate-y-4 opacity-0' : 'translate-y-0 opacity-100'
        }`}
      >
        <div className="hidden text-right font-mono text-[11px] leading-relaxed tracking-[1.4px] text-[#a6aaa5] md:block">
          <div>DWG No. KG-2058</div>
          <div>SCALE 1:1 / UNITS mm</div>
          <div className="text-[#FFB000]">POKHARA, NEPAL</div>
        </div>
      </div>

      {/* Center CAD Lockup */}
      <div
        className={`relative z-10 mx-auto flex flex-col items-center px-6 transition-all duration-500 ${
          isExiting ? '-translate-y-8 opacity-0' : 'translate-y-0 opacity-100'
        }`}
      >
        <div className="flex flex-col items-center gap-6 md:flex-row md:items-center md:gap-9">
          {/* Left CAD Mark Box with Dimension Callouts */}
          <div className="relative flex items-center justify-center">
            {/* Top Dimension (19.63) */}
            <div
              style={{ '--d': '0.55s' } as React.CSSProperties}
              className="kg-dim-reveal absolute -top-6 inset-x-0 flex items-center justify-center gap-1.5 font-mono text-[10px] text-[#a6aaa5]"
            >
              <span className="h-px flex-1 bg-[#FFB000]/70" />
              <span>19.63</span>
              <span className="h-px flex-1 bg-[#FFB000]/70" />
            </div>

            {/* Left Vertical Dimension */}
            <div
              style={{ '--d': '0.6s' } as React.CSSProperties}
              className="kg-dim-reveal absolute -left-7 inset-y-0 hidden flex-col items-center justify-center gap-1 font-mono text-[10px] text-[#a6aaa5] sm:flex"
            >
              <span className="w-px flex-1 bg-[#FFB000]/70" />
              <span className="-rotate-90">19.63</span>
              <span className="w-px flex-1 bg-[#FFB000]/70" />
            </div>

            <div className="relative flex h-32 w-32 items-center justify-center sm:h-40 sm:w-40">
              <svg
                viewBox="0 0 100 100"
                className="absolute inset-0 h-full w-full"
              >
                <rect
                  x="2"
                  y="2"
                  width="96"
                  height="96"
                  fill="none"
                  stroke="#FFB000"
                  strokeWidth="2"
                  className="kg-draw-rect"
                />
              </svg>
              <img
                src="/images/logo-silver.png"
                alt=""
                style={{ '--d': '0.35s' } as React.CSSProperties}
                className="kg-dim-reveal h-28 w-28 object-contain sm:h-36 sm:w-36"
              />
            </div>
          </div>

          {/* Right Stepped Scanline Wordmark */}
          <div className="relative flex flex-col items-center md:items-start">
            {/* Top Word Dimension */}
            <div
              style={{ '--d': '1.25s' } as React.CSSProperties}
              className="kg-dim-reveal mb-2 flex w-full items-center gap-2 font-mono text-[10px] tracking-[1.2px] text-[#a6aaa5]"
            >
              <span className="h-px flex-1 bg-[#FFB000]/70" />
              <span>KASKI 64.20 mm</span>
              <span className="h-px flex-1 bg-[#FFB000]/70" />
            </div>

            {/* KASKI */}
            <div className="flex font-display text-[44px] font-semibold leading-[0.94] tracking-[-0.03em] sm:text-[64px] lg:text-[78px]">
              {WORD_TOP.map((char, idx) => {
                const delay = `${0.55 + idx * 0.08}s`;
                return (
                  <span
                    key={`top-${idx}`}
                    style={{ '--d': delay } as React.CSSProperties}
                    className="relative inline-block px-[0.02em]"
                  >
                    <span className="kg-letter-box pointer-events-none absolute inset-0 border border-dashed border-[#a6aaa5]/60" />
                    <span className="kg-letter-glyph inline-block">{char}</span>
                    <span className="kg-letter-scan pointer-events-none absolute inset-x-0 h-[1px] bg-[#FFB000] shadow-[0_0_10px_#FFB000]" />
                  </span>
                );
              })}
            </div>

            {/* GURUNG */}
            <div className="mt-1 flex font-display text-[44px] font-semibold leading-[0.94] tracking-[-0.03em] text-[#FFB000] sm:text-[64px] lg:text-[78px]">
              {WORD_BOTTOM.map((char, idx) => {
                const delay = `${0.95 + idx * 0.08}s`;
                return (
                  <span
                    key={`bot-${idx}`}
                    style={{ '--d': delay } as React.CSSProperties}
                    className="relative inline-block px-[0.02em]"
                  >
                    <span className="kg-letter-box pointer-events-none absolute inset-0 border border-dashed border-[#a6aaa5]/60" />
                    <span className="kg-letter-glyph inline-block">{char}</span>
                    <span className="kg-letter-scan pointer-events-none absolute inset-x-0 h-[1px] bg-[#FFB000] shadow-[0_0_10px_#FFB000]" />
                  </span>
                );
              })}
            </div>

            {/* Bottom Word Dimension */}
            <div
              style={{ '--d': '1.65s' } as React.CSSProperties}
              className="kg-dim-reveal mt-2 flex w-full items-center gap-2 font-mono text-[10px] tracking-[1.2px] text-[#a6aaa5]"
            >
              <span className="h-px flex-1 bg-[#FFB000]/70" />
              <span>GURUNG 72.80 mm</span>
              <span className="h-px flex-1 bg-[#FFB000]/70" />
            </div>
          </div>
        </div>

        {/* Overall Lockup Dimension */}
        <div
          style={{ '--d': '1.9s' } as React.CSSProperties}
          className="kg-dim-reveal mt-8 flex w-full max-w-xl items-center gap-3 font-mono text-[10px] tracking-[1.4px] text-[#a6aaa5]"
        >
          <span className="h-px flex-1 bg-[#a6aaa5]/40" />
          <span>OVERALL 173.47 mm • EST. 2058 B.S.</span>
          <span className="h-px flex-1 bg-[#a6aaa5]/40" />
        </div>
      </div>

      {/* Bottom Drafting Ruler & Percentage Counter */}
      <div
        className={`relative z-10 px-6 pb-10 transition-all duration-500 sm:px-12 ${
          isExiting ? '-translate-y-4 opacity-0' : 'translate-y-0 opacity-100'
        }`}
      >
        <div className="mb-2.5 flex items-center justify-between font-mono text-[11px] font-medium tracking-[1.4px]">
          <span className="text-[#a6aaa5]">
            {percent >= 100
              ? `READY  ·  ${stepCount} / 18`
              : `LOADING WORKSHOP  ·  ${String(stepCount).padStart(2, '0')} / 18`}
          </span>
          <span className="text-[#F8F8F5] tabular-nums">
            {String(percent).padStart(3, '0')}%
          </span>
        </div>

        <div className="kg-ruler relative h-[9px] w-full border-b border-[#a6aaa5]/30">
          <div
            className="absolute bottom-0 left-0 h-[2px] bg-[#FFB000] transition-all duration-150 ease-out"
            style={{ width: `${percent}%` }}
          />
        </div>
      </div>
    </div>
  );
}
