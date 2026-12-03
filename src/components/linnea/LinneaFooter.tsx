import React, { useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { companyInfo } from '../../data/ambilux';
import {
  BlurRiseReveal,
  ClipLineReveal,
  SlidingCurtainButton,
  useInView,
  useReducedMotion,
} from './MotionPrimitives';

function WordmarkBanner() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [fontSize, setFontSize] = useState(96);
  const [inViewRef, inView] = useInView(0.1);
  const reduced = useReducedMotion();
  const word = 'AMBILUX WORKS';

  useLayoutEffect(() => {
    const updateSize = () => {
      const el = containerRef.current;
      if (el) setFontSize(Math.max(24, el.clientWidth / (0.68 * word.length)));
    };
    updateSize();
    window.addEventListener('resize', updateSize, { passive: true });
    return () => window.removeEventListener('resize', updateSize);
  }, []);

  return (
    <div ref={containerRef} className="overflow-hidden">
      <div
        ref={inViewRef}
        aria-label="AMBILUX WORKS"
        className="font-archivo flex select-none justify-between font-bold"
        style={{
          fontSize,
          lineHeight: 0.84,
          letterSpacing: '-0.05em',
          paddingTop: 0.06 * fontSize,
        }}
      >
        {word.split('').map((char, idx) => (
          <span
            key={idx}
            aria-hidden="true"
            className={char === ' ' ? 'w-[0.22em]' : ''}
            style={{
              display: 'inline-block',
              transform: inView || reduced ? 'none' : 'translateY(100%)',
              transition: reduced
                ? 'none'
                : `transform 1100ms cubic-bezier(0.16,1,0.3,1) ${45 * idx}ms`,
              color: idx < 7 ? '#1F1B17' : '#B8653F',
            }}
          >
            {char === ' ' ? '\u00A0' : char}
          </span>
        ))}
      </div>
    </div>
  );
}

function ContactRow({
  icon,
  label,
  value,
  href,
  external = false,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  href?: string;
  external?: boolean;
}) {
  const inner = (
    <>
      <span className="flex shrink-0 items-center gap-2.5 text-[13px] text-[#1F1B17]/60 sm:text-[14.5px]">
        {icon}
        <span>{label}</span>
      </span>
      <span className="flex min-w-0 items-center gap-2 text-right text-[14px] font-medium tracking-[-0.01em] text-[#1F1B17] sm:text-[17px]">
        <span className="truncate">{value}</span>
        {href && (
          <ArrowRight
            size={15}
            className="shrink-0 transition-transform duration-300 group-hover:-rotate-45 group-hover:text-[#B8653F]"
          />
        )}
      </span>
    </>
  );

  const cls = `group flex items-center justify-between gap-4 rounded-[4px] bg-[#FFFDF9] px-4 py-4 transition-colors duration-500 sm:px-6 ${
    href ? 'hover:bg-[#F7F2EB]' : ''
  }`;

  if (href) {
    return (
      <a
        href={href}
        target={external ? '_blank' : undefined}
        rel={external ? 'noreferrer' : undefined}
        className={cls}
      >
        {inner}
      </a>
    );
  }

  return <div className={cls}>{inner}</div>;
}

export function LinneaFooter() {
  return (
    <footer
      id="footer-contact"
      className="relative flex w-full flex-col justify-between overflow-hidden bg-[#EFE9DF] font-inter-tight text-[#1F1B17] antialiased"
    >
      <div className="mx-auto grid w-full max-w-[1600px] grid-cols-1 gap-10 px-5 py-14 sm:px-9 sm:py-20 lg:grid-cols-12 lg:gap-12">
        {/* Left Lead Column */}
        <div className="flex flex-col justify-between lg:col-span-6">
          <div>
            <div className="flex items-center gap-3">
              <img
                src={companyInfo.logoDark}
                alt="AMBILUX"
                className="h-9 w-auto object-contain"
              />
              <span className="font-archivo text-xs font-semibold uppercase tracking-[0.14em] text-[#1F1B17]/60">
                {companyInfo.legalName} · {companyInfo.leader}
              </span>
            </div>

            <h2 className="font-archivo mt-5 max-w-xl text-[clamp(2rem,4vw,3.5rem)] font-bold leading-[0.96] tracking-[-0.04em] text-[#1F1B17]">
              <ClipLineReveal>Let us illuminate your</ClipLineReveal>
              <ClipLineReveal delay={80} className="text-[#B8653F]">
                world with magic.
              </ClipLineReveal>
            </h2>

            <BlurRiseReveal delay={120}>
              <p className="mt-4 max-w-md text-[15px] leading-[1.55] text-[#1F1B17]/70 sm:text-base">
                {companyInfo.address}
              </p>
            </BlurRiseReveal>

            <BlurRiseReveal delay={180}>
              <div className="mt-6 flex flex-wrap gap-3">
                <SlidingCurtainButton label="Send an enquiry" to="/contact" tone="ink" />
                <SlidingCurtainButton
                  label="Open Studio Map"
                  href={companyInfo.mapUrl}
                  tone="cream"
                />
              </div>
            </BlurRiseReveal>
          </div>
        </div>

        {/* Right Contact Cards + Directory Grid */}
        <div className="flex flex-col justify-between gap-8 lg:col-span-6">
          <div className="flex flex-col gap-2.5">
            <ContactRow
              icon={<Mail size={17} className="text-[#B8653F]" />}
              label="Email"
              value={companyInfo.email}
              href={companyInfo.emailHref}
            />
            <ContactRow
              icon={<Phone size={17} className="text-[#B8653F]" />}
              label="Studio Desk"
              value={companyInfo.phone}
              href={companyInfo.phoneHref}
            />
            <ContactRow
              icon={<MapPin size={17} className="text-[#B8653F]" />}
              label="Location"
              value={companyInfo.shortAddress}
              href={companyInfo.mapUrl}
              external
            />
            <ContactRow
              icon={<ShieldCheck size={17} className="text-[#B8653F]" />}
              label="GSTIN"
              value={companyInfo.gstNo}
            />
          </div>

          <div className="grid grid-cols-2 gap-6 border-t border-[#1F1B17]/15 pt-6 sm:grid-cols-3">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1F1B17]/50">
                Navigation
              </p>
              <ul className="mt-3 space-y-2 text-sm font-medium">
                <li>
                  <Link to="/about" className="transition-colors hover:text-[#B8653F]">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link to="/services" className="transition-colors hover:text-[#B8653F]">
                    Services
                  </Link>
                </li>
                <li>
                  <Link to="/projects" className="transition-colors hover:text-[#B8653F]">
                    Executed Projects
                  </Link>
                </li>
                <li>
                  <Link to="/clients" className="transition-colors hover:text-[#B8653F]">
                    Esteemed Clients
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1F1B17]/50">
                Product Series
              </p>
              <ul className="mt-3 space-y-2 text-sm font-medium">
                <li>
                  <Link to="/products#commercial" className="transition-colors hover:text-[#B8653F]">
                    Commercial
                  </Link>
                </li>
                <li>
                  <Link to="/products#decorative" className="transition-colors hover:text-[#B8653F]">
                    Decorative
                  </Link>
                </li>
                <li>
                  <Link to="/products#geometrical" className="transition-colors hover:text-[#B8653F]">
                    Geometrical
                  </Link>
                </li>
                <li>
                  <Link to="/products#acoustic" className="transition-colors hover:text-[#B8653F]">
                    Acoustic & Outdoor
                  </Link>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1F1B17]/50">
                Control
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#1F1B17]/65">
                Fixtures powered by Casambi technology (Bluetooth) — tunable and dimming control.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto w-full max-w-[1600px] border-t border-[#1F1B17]/12 px-5 pt-4 sm:px-9">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 text-xs text-[#1F1B17]/55">
          <span>
            © {new Date().getFullYear()} {companyInfo.brandName} — {companyInfo.legalName}. All rights reserved.
          </span>
          <span>{companyInfo.website}</span>
        </div>
        <WordmarkBanner />
      </div>
    </footer>
  );
}
