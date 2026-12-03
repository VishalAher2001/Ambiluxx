import React, { useEffect, useRef, useState } from 'react';
import { spotlightSpaces } from '../../data/ambilux';
import {
  SlidingCurtainButton,
  TypewriterText,
  useReducedMotion,
  useSmoothValue,
} from './MotionPrimitives';

function buildWaveClipPath(progress: number) {
  const amp = 7 * Math.sin(Math.PI * progress);
  const pts: string[] = ['0% 100%'];
  for (let x = 0; x <= 100; x += 4) {
    const wave =
      0.6 * Math.sin(0.09 * x + 7 * progress) + 0.4 * Math.sin(0.23 * x - 11 * progress);
    const y = 100 - (112 * progress - 6) - wave * amp;
    pts.push(`${x}% ${Math.max(-10, Math.min(110, y)).toFixed(2)}%`);
  }
  pts.push('100% 100%');
  return `polygon(${pts.join(',')})`;
}

function getTransitionState(pos: number, count: number) {
  const clamped = Math.min(Math.max(pos, 0), count - 1);
  const from = Math.min(Math.floor(clamped), Math.max(0, count - 2));
  const p = Math.min(Math.max((clamped - from - 0.12) / 0.76, 0), 1);
  return { from, to: Math.min(from + 1, count - 1), p };
}

export function SpotlightLiquidShowcase() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const reduced = useReducedMotion();
  const [scrollRaw, setScrollRaw] = useState(0);
  const [manualIdx, setManualIdx] = useState<number | null>(null);

  useEffect(() => {
    let raf = 0;
    const measure = () => {
      raf = 0;
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = el.offsetHeight - window.innerHeight;
      setScrollRaw(total > 0 ? Math.min(Math.max(-rect.top / total, 0), 1) : 0);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const smoothScroll = useSmoothValue(scrollRaw, reduced);
  const targetPos = manualIdx !== null ? manualIdx : smoothScroll * (spotlightSpaces.length - 1);
  const pos = useSmoothValue(targetPos, reduced);

  const { from, to, p } = getTransitionState(pos, spotlightSpaces.length);
  const isWiping = p > 0 && to !== from;
  const currentIdx = p >= 0.5 ? to : from;
  const showCard = Math.min(Math.max(1 - Math.abs(pos - Math.round(pos)) * 2.2, 0), 1);
  const current = spotlightSpaces[currentIdx];
  const runType = showCard > 0.55;

  const jumpTo = (idx: number) => {
    setManualIdx(idx);
    const el = sectionRef.current;
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY;
      const travel = el.offsetHeight - window.innerHeight;
      window.scrollTo({
        top: top + (idx / (spotlightSpaces.length - 1)) * travel,
        behavior: reduced ? 'auto' : 'smooth',
      });
      window.setTimeout(() => setManualIdx(null), 900);
    }
  };

  return (
    <section
      ref={sectionRef}
      id="spotlight"
      aria-labelledby="spot-title"
      className="relative w-full bg-[#1F1B17] font-inter-tight text-[#1F1B17] antialiased"
      style={{ height: `${190 + 80 * spotlightSpaces.length}svh` }}
    >
      <div className="sticky top-0 h-[100svh] min-h-[540px] w-full overflow-hidden">
        {spotlightSpaces.map((item, idx) => {
          const isBase = idx === from;
          const isIncoming = isWiping && idx === to;
          return (
            <div
              key={item.id}
              className="absolute inset-0"
              style={{
                zIndex: isIncoming ? 2 : isBase ? 1 : 0,
                visibility: isBase || isIncoming ? 'visible' : 'hidden',
                clipPath: isIncoming ? buildWaveClipPath(p) : 'none',
                transform: isIncoming ? `scale(${1.08 - 0.08 * p})` : 'none',
              }}
            >
              <img
                src={item.img}
                alt={item.place}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
                style={{ objectPosition: item.pos }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1F1B17]/65 via-[#1F1B17]/20 to-[#1F1B17]/35" />
            </div>
          );
        })}

        {/* Section Header Indicator top-right */}
        <div className="absolute right-4 top-4 z-[4] flex items-center gap-2 rounded-[3px] bg-[#1F1B17]/70 px-3 py-1.5 text-[11px] tracking-[0.12em] text-[#F7F2EB] backdrop-blur-md sm:right-9 sm:top-9 sm:text-xs">
          <span className="h-2 w-2 rounded-full bg-[#B8653F]" />
          <span className="uppercase">( 03 ) Architectural Spotlight</span>
        </div>

        {/* Floating Cream Backdrop Card with Typewriter Effect */}
        <div
          className="absolute bottom-3 left-3 right-3 z-[4] overflow-hidden rounded-[4px] bg-[#F7F2EB]/95 p-5 shadow-[0_30px_80px_-40px_rgba(31,27,23,0.65)] backdrop-blur-xl sm:bottom-8 sm:left-9 sm:right-auto sm:w-[min(560px,calc(100vw-72px))] sm:p-8"
          style={{
            opacity: reduced ? 1 : Math.max(0.28, showCard),
            transform: reduced
              ? 'none'
              : `translateY(${(1 - showCard) * 40}px) scale(${0.96 + 0.04 * showCard})`,
          }}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-[10.5px] uppercase tracking-[0.14em] text-[#1F1B17]/60 sm:text-xs">
              <TypewriterText
                text={current.meta}
                run={runType}
                k={currentIdx}
                speed={14}
                reduced={reduced}
              />
            </p>
            <div className="font-archivo flex items-center gap-2 text-xs font-semibold tabular-nums sm:text-[13px]">
              {spotlightSpaces.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => jumpTo(idx)}
                  aria-label={`View spotlight ${item.place}`}
                  className="block h-[4px] rounded-full transition-all duration-500"
                  style={{
                    width: idx === currentIdx ? 22 : 10,
                    background: idx === currentIdx ? '#B8653F' : 'rgba(31,27,23,0.2)',
                  }}
                />
              ))}
              <span className="ml-1">
                {String(currentIdx + 1).padStart(2, '0')}
                <span className="text-[#1F1B17]/40">
                  {' '}
                  / {String(spotlightSpaces.length).padStart(2, '0')}
                </span>
              </span>
            </div>
          </div>

          <h2
            id="spot-title"
            className="font-archivo mt-2.5 overflow-hidden text-ellipsis whitespace-nowrap text-[24px] font-bold leading-[1.08] tracking-[-0.04em] text-[#1F1B17] sm:mt-3 sm:text-[38px]"
          >
            <TypewriterText
              text={current.place}
              run={runType}
              k={currentIdx}
              speed={36}
              delay={100}
              reduced={reduced}
              caret
            />
          </h2>

          <p className="mt-2.5 min-h-[4.1em] overflow-hidden text-[13.5px] leading-[1.55] text-[#1F1B17]/75 sm:mt-3 sm:min-h-[3.1em] sm:text-[15.5px]">
            <TypewriterText
              text={current.text}
              run={runType}
              k={currentIdx}
              speed={8}
              delay={400}
              reduced={reduced}
            />
          </p>

          <div className="mt-3.5 grid grid-cols-3 gap-2 border-t border-[#1F1B17]/15 pt-3 sm:mt-5 sm:pt-4">
            {current.facts.map((fact, idx) => (
              <div key={fact.k}>
                <p className="text-[10px] uppercase tracking-[0.12em] text-[#1F1B17]/50 sm:text-[11px]">
                  {fact.k}
                </p>
                <p className="font-archivo min-h-[1.2em] text-[14px] font-semibold tracking-[-0.02em] text-[#1F1B17] sm:text-[19px]">
                  <TypewriterText
                    text={fact.v}
                    run={runType}
                    k={currentIdx}
                    speed={34}
                    delay={900 + 130 * idx}
                    reduced={reduced}
                  />
                </p>
              </div>
            ))}
          </div>

          <div className="mt-4 flex items-center gap-3 sm:mt-5">
            <SlidingCurtainButton
              label={current.id === 'srv-casambi' ? 'Explore services' : 'View project case'}
              to={current.id === 'srv-casambi' ? '/services' : `/projects/${current.id}`}
              tone="ink"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
