import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { companyInfo } from '../../data/ambilux';

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Products', to: '/products' },
  { label: 'Projects', to: '/projects' },
  { label: 'Clients', to: '/clients' },
  { label: 'Contact', to: '/contact' },
];

export function LinneaHeader({
  floating = false,
  ready = true,
}: {
  floating?: boolean;
  ready?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const { pathname } = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (floating) return;
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [floating]);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  return (
    <header
      className={`${
        floating
          ? 'absolute left-0 right-0 top-0 z-30'
          : `fixed left-0 right-0 top-0 z-40 transition-colors duration-300 ${
              scrolled ? 'border-b border-[#1F1B17]/8 bg-[#FBF8F3]/90 backdrop-blur-lg' : ''
            }`
      } flex items-center justify-between px-4 py-3.5 sm:px-8 sm:py-4`}
      style={{
        opacity: ready ? 1 : 0,
        transform: ready ? 'none' : 'translateY(-16px)',
        transition:
          'opacity 900ms cubic-bezier(0.16,1,0.3,1) 150ms, transform 900ms cubic-bezier(0.16,1,0.3,1) 150ms, background-color 300ms ease',
      }}
    >
      <Link
        to="/"
        aria-label={companyInfo.brandName}
        className="group flex items-center gap-2.5 text-[#1F1B17] sm:gap-3"
      >
        <img
          src={companyInfo.logoDark}
          alt="AMBILUX logo"
          className="h-8 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.03] sm:h-9"
        />
        <span className="font-inter-tight leading-tight">
          <span className="font-archivo block text-[15px] font-bold tracking-[-0.02em] text-[#1F1B17] sm:text-[17px]">
            {companyInfo.brandName}
          </span>
          <span className="block text-[11px] text-[#1F1B17]/60 sm:text-xs">
            Mumbai · {companyInfo.legalName}
          </span>
        </span>
      </Link>

      <div ref={wrapRef} className="relative flex items-center gap-3">
        {!floating && (
          <nav
            aria-label="Primary sections"
            className="hidden items-center gap-1 rounded-full bg-white/85 px-2 py-1 ring-1 ring-[#1F1B17]/8 backdrop-blur-md lg:flex"
          >
            {navLinks.slice(1, 6).map((item) => {
              const active =
                pathname === item.to || (item.to !== '/' && pathname.startsWith(item.to));
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`rounded-full px-3.5 py-1.5 font-inter-tight text-[13.5px] font-medium transition-colors duration-300 ${
                    active
                      ? 'bg-[#1F1B17] text-[#F7F2EB]'
                      : 'text-[#1F1B17]/75 hover:bg-[#1F1B17]/5 hover:text-[#1F1B17]'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        )}

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="ambilux-menu-drawer"
          className="group flex h-10 items-center gap-2.5 rounded-full bg-white px-4 font-inter-tight text-sm font-medium text-[#1F1B17] shadow-[0_10px_30px_-14px_rgba(60,40,20,0.4)] backdrop-blur-md transition-colors duration-300 hover:bg-[#B8653F] hover:text-[#F7F2EB] sm:h-[42px] sm:gap-3 sm:px-[18px] sm:text-[15px]"
        >
          <span>Menu</span>
          <ChevronDown
            size={15}
            className="transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
            style={{ transform: open ? 'rotate(180deg)' : 'none' }}
          />
        </button>

        <div
          id="ambilux-menu-drawer"
          className="absolute right-0 top-[50px] w-[min(86vw,310px)] origin-top-right overflow-hidden rounded-[22px] border border-white/75 bg-[#F7F2EB]/96 p-3 shadow-[0_30px_80px_-30px_rgba(60,40,20,0.5)] backdrop-blur-xl sm:top-[52px]"
          style={{
            opacity: open ? 1 : 0,
            transform: open ? 'none' : 'translateY(-8px) scale(0.96)',
            pointerEvents: open ? 'auto' : 'none',
            transition:
              'opacity 380ms cubic-bezier(0.16,1,0.3,1), transform 520ms cubic-bezier(0.16,1,0.3,1)',
          }}
        >
          <nav aria-label="Main Navigation">
            {navLinks.map((item, idx) => {
              const isActive =
                pathname === item.to || (item.to !== '/' && pathname.startsWith(item.to));
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setOpen(false)}
                  className={`font-archivo group flex items-center justify-between rounded-[14px] px-3.5 py-2.5 text-[20px] font-semibold tracking-[-0.03em] transition-colors duration-300 sm:text-[22px] ${
                    isActive
                      ? 'bg-[#1F1B17]/6 text-[#B8653F]'
                      : 'text-[#1F1B17] hover:bg-[#1F1B17]/[0.05]'
                  }`}
                  style={{
                    opacity: open ? 1 : 0,
                    transform: open ? 'none' : 'translateY(10px)',
                    transition: `opacity 500ms ease ${open ? 60 + 45 * idx : 0}ms, transform 600ms cubic-bezier(0.16,1,0.3,1) ${open ? 60 + 45 * idx : 0}ms, background-color 300ms`,
                  }}
                >
                  <span>{item.label}</span>
                  <ArrowRight
                    size={15}
                    className={`text-[#B8653F] transition-all duration-300 ${
                      isActive
                        ? '-rotate-45 opacity-100'
                        : 'opacity-0 group-hover:-rotate-45 group-hover:opacity-100'
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          <Link
            to="/contact"
            onClick={() => setOpen(false)}
            className="mt-2 flex items-center justify-between rounded-[14px] bg-[#B8653F] px-4 py-3.5 font-inter-tight text-[14.5px] font-medium text-[#F7F2EB] transition-transform duration-300 hover:-translate-y-0.5 sm:text-[15px]"
          >
            <span>Discuss a lighting brief</span>
            <ArrowRight size={15} />
          </Link>

          <p className="px-3.5 pt-3 pb-1 font-inter-tight text-[11.5px] text-[#1F1B17]/60">
            {companyInfo.email} · {companyInfo.phone}
          </p>
        </div>
      </div>
    </header>
  );
}
