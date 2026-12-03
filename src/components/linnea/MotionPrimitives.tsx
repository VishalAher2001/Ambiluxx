import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export function useViewportSize() {
  const getSize = () => ({
    w: typeof document !== 'undefined' ? document.documentElement.clientWidth : 1600,
    h: typeof window !== 'undefined' ? window.innerHeight : 900,
  });

  const [size, setSize] = useState(getSize);

  useEffect(() => {
    let raf = 0;
    const onResize = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        setSize(getSize());
      });
    };
    window.addEventListener('resize', onResize, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return size;
}

export function useViewportScale() {
  const { w, h } = useViewportSize();
  const s = Math.max(0.55, Math.min(w / 1600, h / 900, 1.3));
  const desktop = w >= 768;
  const px = (n: number) => `${Math.round(n * s)}px`;
  return { w, h, s, desktop, px };
}

export function useReducedMotion() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  return reduced;
}

export function useInView(threshold = 0.06, rootMargin = '0px 0px -24px 0px') {
  const ref = useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          obs.disconnect();
        }
      },
      { threshold, rootMargin },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold, rootMargin]);

  return [ref, inView] as const;
}

export function useScrollProgress(mode: 'through' | 'pin' = 'through') {
  const ref = useRef<HTMLDivElement | null>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let raf = 0;
    const measure = () => {
      raf = 0;
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const raw =
        mode === 'pin'
          ? -rect.top / Math.max(1, rect.height - vh)
          : (vh - rect.top) / (vh + rect.height);
      const clamped = Math.min(Math.max(raw, 0), 1);
      setProgress((prev) => (Math.abs(prev - clamped) > 0.002 ? clamped : prev));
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
  }, [mode]);

  return [ref, progress] as const;
}

export function useSmoothValue(target: number, reduced: boolean) {
  const [value, setValue] = useState(target);
  const currentRef = useRef(target);
  const targetRef = useRef(target);
  targetRef.current = target;

  useEffect(() => {
    if (reduced) {
      currentRef.current = target;
      setValue(target);
      return;
    }
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(64, now - last);
      last = now;
      const alpha = 1 - Math.exp(-dt / 120);
      const next = currentRef.current + (targetRef.current - currentRef.current) * alpha;
      currentRef.current = Math.abs(targetRef.current - next) < 2e-4 ? targetRef.current : next;
      setValue(currentRef.current);
      if (currentRef.current !== targetRef.current) {
        raf = requestAnimationFrame(tick);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, reduced]);

  return value;
}

export function ScrollReadingBar() {
  const [pct, setPct] = useState(0);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setPct(max > 0 ? Math.min(Math.max(window.scrollY / max, 0), 1) : 0);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
    };
  }, [reduced]);

  if (reduced) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 right-0 top-0 z-50 h-[2.5px] bg-transparent"
    >
      <div
        className="h-full origin-left bg-[#B8653F]"
        style={{ transform: `scaleX(${pct})` }}
      />
    </div>
  );
}

export function SunApertureMark({ size = 14, className = '' }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <circle cx="12" cy="12" r="4" fill="currentColor" />
      <path
        d="M12 1.5V5.5M12 18.5V22.5M1.5 12H5.5M18.5 12H22.5M4.57 4.57L7.4 7.4M16.6 16.6L19.43 19.43M19.43 4.57L16.6 7.4M7.4 16.6L4.57 19.43"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function SectionKicker({
  num,
  text,
}: {
  num: string;
  text: string;
  s?: number;
}) {
  return (
    <span className="inline-flex items-center gap-2.5 font-inter-tight text-[11px] font-medium uppercase tracking-[0.13em] text-[#1F1B17]/70 sm:text-[13px]">
      <SunApertureMark size={14} className="text-[#B8653F]" />
      <span>
        ( {num} ) {text}
      </span>
    </span>
  );
}

export function BlurRiseReveal({
  children,
  delay = 0,
  className = '',
  style,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  style?: React.CSSProperties;
}) {
  const [ref, inView] = useInView(0.05);
  const reduced = useReducedMotion();
  const shown = inView || reduced;

  return (
    <div
      ref={ref}
      className={className}
      style={{
        ...style,
        opacity: shown ? 1 : 0,
        transform: shown ? 'none' : 'translateY(38px) scale(0.975)',
        filter: shown ? 'none' : 'blur(8px)',
        transition: reduced
          ? 'none'
          : `opacity 1000ms cubic-bezier(0.16,1,0.3,1) ${delay}ms, transform 1000ms cubic-bezier(0.16,1,0.3,1) ${delay}ms, filter 1000ms cubic-bezier(0.16,1,0.3,1) ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

export function ClipLineReveal({
  children,
  delay = 0,
  className = '',
  style,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  style?: React.CSSProperties;
}) {
  const [ref, inView] = useInView(0.05);
  const reduced = useReducedMotion();
  const shown = inView || reduced;

  return (
    <span
      ref={ref}
      className={`block overflow-hidden ${className}`}
      style={{ paddingBottom: '0.07em', marginBottom: '-0.07em', ...style }}
    >
      <span
        className="block"
        style={{
          transform: shown ? 'none' : 'translateY(108%)',
          transition: reduced
            ? 'none'
            : `transform 1150ms cubic-bezier(0.16,1,0.3,1) ${delay}ms`,
        }}
      >
        {children}
      </span>
    </span>
  );
}

export function ClipExpandMedia({
  src,
  alt,
  w,
  h,
  delay = 140,
  className = '',
}: {
  src: string;
  alt: string;
  w?: number | string;
  h?: number | string;
  delay?: number;
  className?: string;
}) {
  const [ref, inView] = useInView(0.05, '0px 0px -20px 0px');
  const reduced = useReducedMotion();
  const shown = inView || reduced;

  return (
    <span
      ref={ref}
      className={`relative inline-block shrink-0 overflow-hidden rounded-[4px] bg-[#E6DED3] align-middle ${className}`}
      style={{
        ...(w !== undefined ? { width: w } : {}),
        ...(h !== undefined ? { height: h } : {}),
      }}
    >
      <span
        className="block h-full w-full overflow-hidden"
        style={{
          clipPath: shown ? 'inset(0% 0% 0% 0%)' : 'inset(0% 50% 0% 50%)',
          opacity: shown ? 1 : 0.35,
          transition: reduced
            ? 'none'
            : `clip-path 1100ms cubic-bezier(0.76,0,0.24,1) ${delay}ms, opacity 600ms ease ${delay}ms`,
        }}
      >
        <img
          src={src}
          alt={alt}
          draggable={false}
          decoding="async"
          className="h-full w-full object-cover object-center"
          style={{
            transform: shown && !reduced ? 'scale(1)' : 'scale(1.28)',
            transition: reduced
              ? 'none'
              : `transform 2200ms cubic-bezier(0.16,1,0.3,1) ${delay}ms`,
          }}
        />
      </span>
    </span>
  );
}

export function ParallaxFrame({
  src,
  alt,
  aspectClass = 'aspect-[16/9]',
  className = '',
  eager = false,
}: {
  src: string;
  alt: string;
  aspectClass?: string;
  className?: string;
  eager?: boolean;
}) {
  const [ref, progress] = useScrollProgress('through');
  const [viewRef, inView] = useInView(0.05);
  const reduced = useReducedMotion();
  const shown = inView || reduced;

  return (
    <div
      ref={viewRef}
      className={`relative overflow-hidden rounded-[4px] bg-[#E6DED3] ${aspectClass} ${className}`}
      style={{
        clipPath: shown ? 'inset(0% 0% 0% 0%)' : 'inset(8% 0% 0% 0%)',
        opacity: shown ? 1 : 0.2,
        transition: reduced
          ? 'none'
          : 'clip-path 1100ms cubic-bezier(0.76,0,0.24,1), opacity 800ms ease',
      }}
    >
      <div
        ref={ref}
        className="absolute left-0 w-full"
        style={{
          top: '-8%',
          height: '116%',
          transform: `translateY(${reduced ? 0 : -((progress - 0.5) * 12)}%)`,
        }}
      >
        <img
          src={src}
          alt={alt}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          draggable={false}
          className="h-full w-full object-cover object-center transition-transform duration-[1600ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
          style={{ transform: shown ? 'scale(1)' : 'scale(1.08)' }}
        />
      </div>
    </div>
  );
}

export function ScrollWordHighlight({
  text,
  style,
  className = '',
}: {
  text: string;
  style?: React.CSSProperties;
  className?: string;
}) {
  const [ref, progress] = useScrollProgress('through');
  const reduced = useReducedMotion();
  const words = text.split(' ');
  const activeRatio = reduced ? 1 : Math.min(Math.max((progress - 0.14) / 0.45, 0), 1);

  return (
    <p ref={ref} className={`font-medium ${className}`} style={style}>
      {words.map((word, idx) => {
        const lit = idx / words.length < activeRatio;
        return (
          <span
            key={idx}
            style={{
              color: lit ? '#1F1B17' : 'rgba(31,27,23,0.18)',
              transition: 'color 400ms ease',
            }}
          >
            {word}{' '}
          </span>
        );
      })}
    </p>
  );
}

export function CountUp({
  value,
  className = '',
  style,
}: {
  value: string;
  className?: string;
  style?: React.CSSProperties;
}) {
  const [ref, inView] = useInView(0.2);
  const reduced = useReducedMotion();
  const match = value.match(/^([\d.]+)(.*)$/);
  const target = match ? parseFloat(match[1]) : 0;
  const suffix = match ? match[2] : '';
  const decimals = match && match[1].includes('.') ? match[1].split('.')[1].length : 0;
  const padZero = match && match[1].startsWith('0') && match[1].length >= 2 && !match[1].includes('.');
  const [display, setDisplay] = useState(reduced ? target : 0);

  useEffect(() => {
    if (!inView) return;
    if (reduced) {
      setDisplay(target);
      return;
    }
    let raf = 0;
    const start = performance.now();
    const step = (now: number) => {
      const t = Math.min((now - start) / 1400, 1);
      setDisplay(target * (1 - Math.pow(1 - t, 3)));
      if (t < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, target, reduced]);

  const formatted = padZero
    ? String(Math.round(display)).padStart(match![1].length, '0')
    : display.toFixed(decimals);

  return (
    <span ref={ref} className={`tabular-nums ${className}`} style={style}>
      {formatted}
      {suffix}
    </span>
  );
}

export function SlidingCurtainButton({
  label,
  to,
  href,
  onClick,
  tone = 'cream',
  type = 'button',
  disabled = false,
  className = '',
}: {
  label: string;
  to?: string;
  href?: string;
  onClick?: () => void;
  tone?: 'cream' | 'ink';
  s?: number;
  type?: 'button' | 'submit';
  disabled?: boolean;
  className?: string;
}) {
  const classes = `group relative inline-flex h-[42px] items-center justify-center overflow-hidden rounded-[3px] px-5 font-inter-tight text-[14.5px] font-semibold shadow-[0_8px_24px_-14px_rgba(60,40,20,0.45)] transition-[transform,box-shadow] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-[3px] hover:shadow-[0_18px_34px_-16px_rgba(184,101,63,0.7)] active:scale-[0.97] disabled:pointer-events-none disabled:opacity-60 sm:h-[44px] sm:px-6 sm:text-[15.5px] ${
    tone === 'ink'
      ? 'bg-[#1F1B17] text-[#F7F2EB]'
      : 'bg-[#F7F2EB] text-[#1F1B17] ring-1 ring-[#1F1B17]/10'
  } ${className}`;

  const inner = (
    <>
      <span className="absolute inset-0 origin-left scale-x-0 bg-[#B8653F] transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:scale-x-100" />
      <span
        className="relative block overflow-hidden"
        style={{ height: '1.25em', lineHeight: '1.25em' }}
      >
        <span className="block transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:-translate-y-full">
          {label}
        </span>
        <span className="absolute left-0 top-full block text-[#F7F2EB] transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:-translate-y-full">
          {label}
        </span>
      </span>
    </>
  );

  if (to) {
    return (
      <Link to={to} className={classes} onClick={onClick}>
        {inner}
      </Link>
    );
  }
  if (href) {
    return (
      <a href={href} className={classes} onClick={onClick}>
        {inner}
      </a>
    );
  }
  return (
    <button type={type} disabled={disabled} onClick={onClick} className={classes}>
      {inner}
    </button>
  );
}

export function ContinuousMarquee({
  children,
  seconds = 38,
  copies = 3,
  reverse = false,
}: {
  children: React.ReactNode;
  seconds?: number;
  copies?: number;
  reverse?: boolean;
}) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = trackRef.current;
    if (!el || reduced || !el.animate) return;
    const anim = el.animate(
      [
        { transform: `translateX(${reverse ? -100 / copies : 0}%)` },
        { transform: `translateX(${reverse ? 0 : -100 / copies}%)` },
      ],
      { duration: seconds * 1000, iterations: Infinity, easing: 'linear' },
    );
    const pause = () => anim.pause();
    const play = () => anim.play();
    el.addEventListener('mouseenter', pause);
    el.addEventListener('mouseleave', play);
    return () => {
      anim.cancel();
      el.removeEventListener('mouseenter', pause);
      el.removeEventListener('mouseleave', play);
    };
  }, [seconds, copies, reverse, reduced]);

  return (
    <div className="overflow-hidden">
      <div ref={trackRef} className="flex w-max">
        {Array.from({ length: copies }, (_, idx) => (
          <div key={idx} className="flex shrink-0" aria-hidden={idx > 0}>
            {children}
          </div>
        ))}
      </div>
    </div>
  );
}

export function ParallaxMediaCard({
  to,
  image,
  alt,
  kicker,
  title,
  badge,
  index,
  big = false,
}: {
  to: string;
  image: string;
  alt: string;
  kicker: string;
  title: string;
  badge: string;
  index: number;
  s?: number;
  big?: boolean;
}) {
  const [frameRef, progress] = useScrollProgress('through');
  const reduced = useReducedMotion();

  return (
    <Link to={to} className="group block">
      <div
        ref={frameRef}
        className="relative overflow-hidden rounded-[4px] bg-[#E6DED3]"
        style={{ aspectRatio: big ? '16 / 11' : '4 / 3.6' }}
      >
        <div
          className="absolute left-0 w-full"
          style={{
            top: '-9%',
            height: '118%',
            transform: `translateY(${reduced ? 0 : -((progress - 0.5) * 14)}%)`,
          }}
        >
          <img
            src={image}
            alt={alt}
            loading="lazy"
            decoding="async"
            draggable={false}
            className="h-full w-full object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
          />
        </div>
        <span className="absolute left-3 top-3 rounded-[3px] bg-[#F7F2EB]/92 px-2.5 py-1.5 text-[10px] font-medium uppercase tracking-[0.1em] text-[#1F1B17] backdrop-blur-md sm:text-[11px]">
          {badge}
        </span>
        {big && (
          <span className="font-archivo absolute right-4 top-3 text-lg font-bold tabular-nums text-[#F7F2EB] drop-shadow-[0_2px_12px_rgba(0,0,0,0.45)] sm:text-xl">
            {String(index + 1).padStart(2, '0')}
          </span>
        )}
      </div>

      <div className="mt-4 flex items-end justify-between gap-3 border-b border-[#1F1B17]/15 pb-4">
        <div className="min-w-0">
          <p className="text-[11px] uppercase tracking-[0.1em] text-[#1F1B17]/55 sm:text-xs">
            {kicker}
          </p>
          <h3
            className={`font-archivo mt-1.5 font-semibold leading-[1.08] tracking-[-0.03em] text-[#1F1B17] ${
              big ? 'text-2xl sm:text-3xl' : 'text-xl sm:text-2xl'
            }`}
          >
            {title}
          </h3>
        </div>
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#1F1B17] text-[#F7F2EB] transition-colors duration-300 group-hover:bg-[#B8653F] sm:h-12 sm:w-12">
          <ArrowRight
            size={16}
            className="transition-transform duration-300 group-hover:-rotate-45"
          />
        </span>
      </div>
    </Link>
  );
}

export function ClipSwapFrame({
  index,
  render,
  reduced = false,
}: {
  index: number;
  render: (idx: number) => React.ReactNode;
  reduced?: boolean;
}) {
  const [items, setItems] = useState([{ i: index, id: 0 }]);
  const seqRef = useRef(0);

  useEffect(() => {
    setItems((prev) => {
      if (prev[prev.length - 1].i === index) return prev;
      seqRef.current += 1;
      return [...prev.slice(-1), { i: index, id: seqRef.current }];
    });
  }, [index]);

  return (
    <>
      {items.map((item, pos) => (
        <ClipSwapChild key={item.id} animate={pos > 0} reduced={reduced}>
          {render(item.i)}
        </ClipSwapChild>
      ))}
    </>
  );
}

function ClipSwapChild({
  children,
  animate,
  reduced,
}: {
  children: React.ReactNode;
  animate: boolean;
  reduced: boolean;
}) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !animate || !el.animate) return;
    const anim = reduced
      ? el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 400, easing: 'ease', fill: 'both' })
      : el.animate(
          [
            { clipPath: 'inset(100% 0 0 0)', transform: 'scale(1.08)' },
            { clipPath: 'inset(0% 0 0 0)', transform: 'scale(1)' },
          ],
          { duration: 1000, easing: 'cubic-bezier(0.76,0,0.24,1)', fill: 'both' },
        );
    return () => anim.cancel();
  }, [animate, reduced]);

  return (
    <div ref={ref} className="absolute inset-0">
      {children}
    </div>
  );
}

export function RiseSwapText({
  k,
  children,
  style,
}: {
  k: string | number;
  children: React.ReactNode;
  style?: React.CSSProperties;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const firstRef = useRef(true);

  useEffect(() => {
    if (firstRef.current) {
      firstRef.current = false;
      return;
    }
    const el = ref.current;
    if (!el || !el.animate) return;
    el.animate(
      [
        { transform: 'translateY(60%)', opacity: 0, filter: 'blur(6px)' },
        { transform: 'none', opacity: 1, filter: 'none' },
      ],
      { duration: 700, easing: 'cubic-bezier(0.16,1,0.3,1)' },
    );
  }, [k]);

  return (
    <div className="overflow-hidden">
      <div ref={ref} style={style}>
        {children}
      </div>
    </div>
  );
}

export function TypewriterText({
  text,
  run,
  k,
  speed,
  delay = 0,
  reduced,
  caret = false,
}: {
  text: string;
  run: boolean;
  k: string | number;
  speed: number;
  delay?: number;
  reduced: boolean;
  caret?: boolean;
}) {
  const [count, setCount] = useState(reduced ? text.length : 0);

  useEffect(() => {
    if (reduced) {
      setCount(text.length);
      return;
    }
    if (!run) {
      setCount(0);
      return;
    }
    setCount(0);
    let i = 0;
    let intervalId = 0;
    const timeoutId = window.setTimeout(() => {
      intervalId = window.setInterval(() => {
        i += 1;
        setCount(i);
        if (i >= text.length) window.clearInterval(intervalId);
      }, speed);
    }, delay);

    return () => {
      window.clearTimeout(timeoutId);
      window.clearInterval(intervalId);
    };
  }, [k, run, text, speed, delay, reduced]);

  const typing = count < text.length;

  return (
    <span aria-label={text}>
      <span aria-hidden="true">{text.slice(0, count)}</span>
      {caret && run && (
        <span
          aria-hidden="true"
          className="ml-[0.04em] inline-block w-[0.06em] translate-y-[0.08em] bg-[#B8653F] align-baseline"
          style={{ height: '0.82em', opacity: typing ? 1 : 0, transition: 'opacity 300ms' }}
        />
      )}
    </span>
  );
}
