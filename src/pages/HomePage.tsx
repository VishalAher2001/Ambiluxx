import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Compass,
  Layers,
  ShieldCheck,
  Sparkles,
  Wrench,
} from 'lucide-react';
import {
  clientsList,
  companyInfo,
  editorialCopy,
  executedProjects,
  marqueeItems,
  productCategories,
  servicesData,
} from '../data/ambilux';
import {
  BlurRiseReveal,
  ClipExpandMedia,
  ClipLineReveal,
  ContinuousMarquee,
  CountUp,
  ParallaxMediaCard,
  ScrollWordHighlight,
  SectionKicker,
  SlidingCurtainButton,
  SunApertureMark,
  useReducedMotion,
} from '../components/linnea/MotionPrimitives';
import { WebGLLiquidHero } from '../components/linnea/WebGLLiquidHero';
import { SpotlightLiquidShowcase } from '../components/linnea/SpotlightLiquidShowcase';
import { EnquiryForm } from '../components/linnea/EnquiryForm';
import { LinneaFooter } from '../components/linnea/LinneaFooter';

const aboutStats = [
  { value: '05', label: 'Architectural lighting categories' },
  { value: '100+', label: 'Acoustic felt colours' },
  { value: '16', label: 'Enterprise & global clients' },
  { value: '04', label: 'End-to-end service pillars' },
];

const featuredProjectTabs = executedProjects.slice(0, 5);

const serviceIcons: Record<string, React.ReactNode> = {
  'customized-lighting': <Sparkles className="h-5 w-5" />,
  'testing-validation': <ShieldCheck className="h-5 w-5" />,
  'light-planning': <Compass className="h-5 w-5" />,
  'installation-support': <Wrench className="h-5 w-5" />,
};

function TabProgressBar() {
  const barRef = useRef<HTMLSpanElement | null>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = barRef.current;
    if (!el || reduced || !el.animate) return;
    const anim = el.animate(
      [{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }],
      { duration: 6000, easing: 'linear', fill: 'forwards' },
    );
    return () => anim.cancel();
  }, [reduced]);

  return (
    <span
      ref={barRef}
      className="absolute inset-0 block origin-left bg-[#B8653F]"
      style={{ transform: reduced ? 'scaleX(1)' : 'scaleX(0)' }}
    />
  );
}

function ExpandingSeriesRow({
  cat,
  flip,
}: {
  cat: (typeof productCategories)[number];
  flip: boolean;
}) {
  const imgSrc =
    cat.homeImage?.image ?? cat.mainImage?.image ?? cat.subcategories?.[0]?.image ?? '';
  const imgAlt =
    cat.homeImage?.alt ?? cat.mainImage?.alt ?? cat.subcategories?.[0]?.name ?? cat.title;

  const numEl = (
    <span
      className={`font-archivo shrink-0 text-[54px] font-bold leading-none tracking-[-0.05em] text-[#1F1B17]/20 transition-colors duration-500 group-hover:text-[#B8653F] lg:w-[140px] lg:text-[92px] xl:text-[106px] ${
        flip ? 'lg:text-right' : 'lg:text-left'
      }`}
    >
      {cat.number}
    </span>
  );

  const imgEl = (
    <span className="relative block h-[120px] w-[180px] shrink-0 overflow-hidden rounded-[3px] bg-[#E6DED3] transition-[width] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] sm:h-[140px] sm:w-[220px] lg:h-[156px] lg:w-[250px] lg:group-hover:w-[360px]">
      <img
        src={imgSrc}
        alt={imgAlt}
        loading="lazy"
        decoding="async"
        draggable={false}
        className="h-full w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
      />
    </span>
  );

  const textEl = (
    <span
      className={`flex max-w-[500px] flex-col ${
        flip ? 'md:items-end md:text-right' : 'items-start text-left'
      }`}
    >
      <span className="font-archivo flex items-center gap-3 text-3xl font-semibold leading-[1.04] tracking-[-0.04em] text-[#1F1B17] lg:text-[46px] xl:text-[54px]">
        {flip && (
          <ArrowRight
            size={20}
            className="hidden -scale-x-100 text-[#B8653F] opacity-0 transition-all duration-500 group-hover:opacity-100 md:inline-block"
          />
        )}
        <span>{cat.title}</span>
        {!flip && (
          <ArrowRight
            size={20}
            className="text-[#B8653F] opacity-0 transition-all duration-500 group-hover:-rotate-45 group-hover:opacity-100"
          />
        )}
      </span>
      <span className="mt-2.5 text-sm leading-relaxed text-[#1F1B17]/65 sm:text-[15.5px]">
        {cat.description}
      </span>
    </span>
  );

  return (
    <BlurRiseReveal>
      <Link
        to={`/products#${cat.id}`}
        className={`group flex flex-col gap-5 border-b border-[#1F1B17]/15 px-2 py-7 transition-colors duration-500 hover:bg-[#FBF8F3] md:flex-row md:items-center md:gap-8 md:px-4 lg:gap-11 ${
          flip ? 'md:justify-end' : 'md:justify-start'
        }`}
      >
        {flip ? (
          <>
            <div className="order-2 md:order-1">{textEl}</div>
            <div className="order-1 flex items-center justify-between gap-4 md:order-2">
              {imgEl}
              <div className="md:hidden">{numEl}</div>
            </div>
            <div className="hidden md:order-3 md:block">{numEl}</div>
          </>
        ) : (
          <>
            <div className="flex items-center justify-between gap-4">
              {numEl}
              <div className="md:hidden">{imgEl}</div>
            </div>
            <div className="hidden md:block">{imgEl}</div>
            {textEl}
          </>
        )}
      </Link>
    </BlurRiseReveal>
  );
}

export function HomePage() {
  const [activeTab, setActiveTab] = useState(0);
  const [pausedTab, setPausedTab] = useState(false);
  const quoteRef = useRef<HTMLDivElement | null>(null);
  const prevTabRef = useRef(0);

  useEffect(() => {
    if (pausedTab) return;
    const timer = window.setInterval(() => {
      setActiveTab((prev) => (prev + 1) % featuredProjectTabs.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [pausedTab]);

  useEffect(() => {
    if (prevTabRef.current === activeTab) return;
    prevTabRef.current = activeTab;
    const el = quoteRef.current;
    if (!el || !el.animate) return;
    el.animate(
      [
        { opacity: 0, transform: 'translateY(18px)', filter: 'blur(6px)' },
        { opacity: 1, transform: 'none', filter: 'none' },
      ],
      { duration: 700, easing: 'cubic-bezier(0.16,1,0.3,1)' },
    );
  }, [activeTab]);

  const currentProject = featuredProjectTabs[activeTab];
  const featuredCategories = productCategories.filter((c) =>
    ['commercial', 'decorative', 'outdoor'].includes(c.id),
  );

  return (
    <main className="min-h-screen bg-[#FBF8F3] font-inter-tight text-[#1F1B17]">
      {/* (00) Scroll-Driven WebGL Liquid Shader Hero */}
      <WebGLLiquidHero />

      {/* (01) About AMBILUX — Inline Expanding Image Between CUSTOMISED and LIGHTING */}
      <section
        id="about"
        aria-labelledby="about-title"
        className="relative w-full overflow-hidden bg-[#FBF8F3] text-[#1F1B17]"
      >
        <h2 id="about-title" className="sr-only">
          About {companyInfo.brandName} by {companyInfo.legalName}
        </h2>

        <div className="mx-auto flex max-w-[1600px] flex-col justify-center px-4 py-16 sm:px-9 sm:py-24 lg:min-h-[100svh] lg:py-28">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <BlurRiseReveal>
              <SectionKicker num="01" text="About Ambient Works" />
            </BlurRiseReveal>
            <BlurRiseReveal delay={80}>
              <span className="text-[11px] uppercase tracking-[0.12em] text-[#1F1B17]/55 sm:text-[13px]">
                Led by {companyInfo.leader} · Mumbai
              </span>
            </BlurRiseReveal>
          </div>

          {/* Inline Image Centerpiece across ALL device widths */}
          <div
            aria-hidden="true"
            className="font-archivo mt-8 font-bold uppercase sm:mt-10"
            style={{
              fontSize: 'clamp(1.18rem, 5.15vw, 5.35rem)',
              lineHeight: 0.94,
              letterSpacing: '-0.04em',
            }}
          >
            <div className="flex items-center justify-center gap-[clamp(6px,1.4vw,22px)]">
              <ClipLineReveal>CUSTOMISED</ClipLineReveal>
              <ClipExpandMedia
                src="/assets/images/service_lighting_craft_1794914230598.webp"
                alt="Bespoke architectural lighting craft between Customised and Lighting"
                className="h-[clamp(28px,5.6vw,92px)] w-[clamp(56px,14.5vw,240px)] shadow-[0_12px_28px_-14px_rgba(31,27,23,0.4)]"
                delay={140}
              />
              <ClipLineReveal delay={80}>LIGHTING</ClipLineReveal>
            </div>
            <div className="mt-1.5 flex items-center justify-center gap-[clamp(8px,1.8vw,28px)] sm:mt-2">
              <ClipLineReveal delay={150} className="text-[#1F1B17]/30">
                CONCEPT TO
              </ClipLineReveal>
              <ClipLineReveal delay={230}>COMPLETION</ClipLineReveal>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 border-t border-[#1F1B17]/12 pt-8 md:mt-16 md:grid-cols-12 md:gap-12 md:pt-10">
            <BlurRiseReveal className="md:col-span-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#1F1B17]/60">
                  Who we are
                </p>
                <p className="mt-4 max-w-xs text-[15px] leading-[1.55] text-[#1F1B17]/65 sm:text-base">
                  {editorialCopy.experientialHeading}
                </p>
                <div className="mt-6">
                  <SlidingCurtainButton label="Our story" to="/about" tone="ink" />
                </div>
              </div>
            </BlurRiseReveal>

            <div className="md:col-span-8">
              <ScrollWordHighlight
                text={editorialCopy.manifesto}
                className="text-[22px] leading-[1.24] tracking-[-0.025em] sm:text-[32px] lg:text-[40px] lg:leading-[1.18]"
              />
            </div>
          </div>

          <div className="mt-12 grid grid-cols-2 gap-x-4 gap-y-6 sm:gap-x-6 lg:mt-20 lg:grid-cols-4">
            {aboutStats.map((stat, idx) => (
              <BlurRiseReveal key={stat.label} delay={80 * idx}>
                <div className="border-t border-[#1F1B17] pt-3 sm:pt-4">
                  <CountUp
                    value={stat.value}
                    className="font-archivo block text-[36px] font-bold leading-none tracking-[-0.04em] sm:text-[52px] lg:text-[64px]"
                  />
                  <span className="mt-2 block text-[13px] text-[#1F1B17]/60 sm:text-[15px]">
                    {stat.label}
                  </span>
                </div>
              </BlurRiseReveal>
            ))}
          </div>
        </div>
      </section>

      {/* (02) Collections Marquee & Parallax Media Grid */}
      <section
        id="collections"
        aria-labelledby="collections-title"
        className="relative w-full overflow-hidden bg-[#EFE9DF] text-[#1F1B17]"
      >
        <div className="mx-auto max-w-[1600px] px-4 py-16 sm:px-9 sm:py-24 lg:py-28">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <BlurRiseReveal>
                <SectionKicker num="02" text="Architectural Lighting Systems" />
              </BlurRiseReveal>
              <h2
                id="collections-title"
                className="font-archivo mt-4 font-bold text-[#1F1B17]"
                style={{
                  fontSize: 'clamp(2.2rem, 5.2vw, 4.9rem)',
                  lineHeight: 0.96,
                  letterSpacing: '-0.04em',
                }}
              >
                <ClipLineReveal>Fixtures crafted for</ClipLineReveal>
                <ClipLineReveal delay={80} className="text-[#1F1B17]/35">
                  every spatial layer.
                </ClipLineReveal>
              </h2>
            </div>

            <BlurRiseReveal delay={140}>
              <SlidingCurtainButton label="View All Products" to="/products" tone="ink" />
            </BlurRiseReveal>
          </div>

          <div className="my-9 border-y border-[#1F1B17]/15 py-3.5 sm:my-14 sm:py-4.5">
            <ContinuousMarquee seconds={42} copies={3}>
              <div className="flex items-center gap-5 pr-5 sm:gap-7 sm:pr-7">
                {marqueeItems.map((label) => (
                  <React.Fragment key={label}>
                    <span className="font-archivo whitespace-nowrap text-[15px] font-semibold uppercase tracking-[-0.02em] text-[#1F1B17]/80 sm:text-[21px]">
                      {label}
                    </span>
                    <SunApertureMark size={15} className="text-[#B8653F]" />
                  </React.Fragment>
                ))}
              </div>
            </ContinuousMarquee>
          </div>

          <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-12">
            {featuredCategories.map((cat, idx) => {
              const big = idx === 0;
              const colCls = big
                ? 'sm:col-span-2 lg:col-span-6'
                : 'lg:col-span-3';
              const imgSrc =
                cat.homeImage?.image ?? cat.mainImage?.image ?? cat.subcategories?.[0]?.image ?? '';
              const imgAlt = cat.homeImage?.alt ?? cat.title;

              return (
                <BlurRiseReveal key={cat.id} delay={90 * idx} className={colCls}>
                  <ParallaxMediaCard
                    to={`/products#${cat.id}`}
                    image={imgSrc}
                    alt={imgAlt}
                    badge={`${cat.number} · Series`}
                    kicker={cat.queryCategory}
                    title={cat.title}
                    index={idx}
                    big={big}
                  />
                </BlurRiseReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* (03) Scroll-Pinned Liquid Wave Polygon Wipe & Typewriter Card Spotlight */}
      <SpotlightLiquidShowcase />

      {/* (04) Five Lighting Series — Interactive Expanding Rows */}
      <section
        id="styles"
        aria-labelledby="styles-title"
        className="relative w-full overflow-hidden bg-[#F3EEE6] text-[#1F1B17]"
      >
        <div className="mx-auto max-w-[1600px] px-4 py-16 sm:px-9 sm:py-24 lg:py-28">
          <div className="mb-10 flex flex-col justify-between gap-6 md:mb-14 md:flex-row md:items-end">
            <div>
              <BlurRiseReveal>
                <SectionKicker num="04" text="Product Series" />
              </BlurRiseReveal>
              <h2
                id="styles-title"
                className="font-archivo mt-4 font-bold"
                style={{
                  fontSize: 'clamp(2.2rem, 5.4vw, 5.5rem)',
                  lineHeight: 0.95,
                  letterSpacing: '-0.04em',
                }}
              >
                <ClipLineReveal>Five series.</ClipLineReveal>
                <ClipLineReveal delay={90} className="text-[#1F1B17]/35">
                  One lighting vision.
                </ClipLineReveal>
              </h2>
            </div>

            <BlurRiseReveal delay={150}>
              <p className="max-w-sm text-[15px] leading-relaxed text-[#1F1B17]/70 md:text-right sm:text-[16.5px]">
                {editorialCopy.experientialBody[0]}
              </p>
            </BlurRiseReveal>
          </div>

          <div className="border-t border-[#1F1B17]/15">
            {productCategories.map((cat, idx) => (
              <ExpandingSeriesRow key={cat.id} cat={cat} flip={idx % 2 === 1} />
            ))}
          </div>
        </div>
      </section>

      {/* (05) Services Offered — Sticky Stacked Cards */}
      <section
        id="services"
        aria-labelledby="services-title"
        className="relative w-full bg-[#EFE9DF] text-[#1F1B17]"
        style={{ overflow: 'clip' }}
      >
        <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-10 px-4 py-16 sm:px-9 sm:py-24 lg:grid-cols-12 lg:gap-14 lg:py-28">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <BlurRiseReveal>
                <SectionKicker num="05" text="Services Offered" />
              </BlurRiseReveal>
              <h2
                id="services-title"
                className="font-archivo mt-5 font-bold"
                style={{
                  fontSize: 'clamp(2.3rem, 5vw, 5rem)',
                  lineHeight: 0.94,
                  letterSpacing: '-0.045em',
                }}
              >
                <ClipLineReveal>Concept to</ClipLineReveal>
                <ClipLineReveal delay={70}>precision.</ClipLineReveal>
                <ClipLineReveal delay={140} className="text-[#1F1B17]/30">
                  Seamless
                </ClipLineReveal>
                <ClipLineReveal delay={210} className="text-[#1F1B17]/30">
                  execution.
                </ClipLineReveal>
              </h2>
              <BlurRiseReveal delay={150}>
                <p className="mt-6 max-w-md text-[15.5px] leading-[1.55] text-[#1F1B17]/70 sm:text-[17px]">
                  {editorialCopy.experientialBody[1]}
                </p>
              </BlurRiseReveal>
              <BlurRiseReveal delay={230}>
                <div className="mt-7">
                  <SlidingCurtainButton label="Explore Services" to="/services" tone="ink" />
                </div>
              </BlurRiseReveal>
            </div>
          </div>

          <div className="flex flex-col gap-6 lg:col-span-7 lg:gap-7">
            {servicesData.map((srv, idx) => (
              <div
                key={srv.id}
                className="lg:sticky"
                style={{ top: `${104 + 24 * idx}px` }}
              >
                <div className="group grid grid-cols-1 overflow-hidden rounded-[4px] bg-[#FBF8F3] shadow-[0_-18px_40px_-30px_rgba(60,40,20,0.35)] sm:grid-cols-[1.15fr_0.85fr] lg:h-[400px]">
                  <div className="order-2 flex flex-col justify-between p-6 sm:order-1 sm:p-8">
                    <div className="flex items-start justify-between">
                      <span className="font-archivo text-4xl font-bold leading-none tracking-[-0.05em] tabular-nums text-[#B8653F] sm:text-5xl">
                        {srv.number}
                      </span>
                      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#EFE9DF] text-[#1F1B17] transition-colors duration-500 group-hover:bg-[#B8653F] group-hover:text-[#F7F2EB] sm:h-12 sm:w-12">
                        {serviceIcons[srv.id] ?? <Layers className="h-5 w-5" />}
                      </span>
                    </div>

                    <div className="mt-6">
                      <h3 className="font-archivo text-2xl font-semibold leading-[1.06] tracking-[-0.035em] text-[#1F1B17] sm:text-[32px]">
                        {srv.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#1F1B17]/65 sm:text-[15.5px]">
                        {srv.description}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {srv.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-[3px] border border-[#1F1B17]/15 px-2.5 py-1 text-[10.5px] uppercase tracking-[0.1em] text-[#1F1B17]/60"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="relative order-1 aspect-[16/10] overflow-hidden bg-[#E6DED3] sm:order-2 sm:aspect-auto">
                    <img
                      src={srv.homeImage}
                      alt={srv.homeImageAlt}
                      loading="lazy"
                      decoding="async"
                      draggable={false}
                      className="h-full w-full object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
                    />
                  </div>
                </div>
              </div>
            ))}
            <div className="hidden h-16 lg:block" />
          </div>
        </div>
      </section>

      {/* (06) Executed Projects Auto-Advancing Tabs & Esteemed Clients */}
      <section
        id="stories"
        aria-labelledby="projects-showcase-title"
        className="relative w-full bg-[#FBF8F3] text-[#1F1B17]"
        onMouseEnter={() => setPausedTab(true)}
        onMouseLeave={() => setPausedTab(false)}
      >
        <div className="mx-auto max-w-[1600px] px-4 py-16 sm:px-9 sm:py-24 lg:py-28">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <BlurRiseReveal>
                <SectionKicker num="06" text="Executed Projects & Clients" />
              </BlurRiseReveal>
              <h2
                id="projects-showcase-title"
                className="font-archivo mt-4 font-bold"
                style={{
                  fontSize: 'clamp(2.1rem, 4.6vw, 4.4rem)',
                  lineHeight: 0.96,
                  letterSpacing: '-0.04em',
                }}
              >
                <ClipLineReveal>Spaces shaped by</ClipLineReveal>
                <ClipLineReveal delay={80} className="text-[#1F1B17]/35">
                  architectural light.
                </ClipLineReveal>
              </h2>
            </div>

            <BlurRiseReveal delay={140}>
              <SlidingCurtainButton label="All Executed Projects" to="/projects" tone="ink" />
            </BlurRiseReveal>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 border-t border-[#1F1B17]/15 pt-8 sm:mt-12 lg:grid-cols-12 lg:gap-10 lg:pt-10">
            <div className="lg:col-span-5">
              <Link
                to={`/projects/${currentProject.slug}`}
                className="group relative block aspect-[4/3] overflow-hidden rounded-[4px] bg-[#E6DED3]"
              >
                <img
                  src={currentProject.homeImage ?? currentProject.heroImage}
                  alt={currentProject.homeAlt ?? currentProject.heroAlt}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]"
                />
              </Link>
            </div>

            <div className="flex flex-col justify-between lg:col-span-7">
              <div ref={quoteRef} aria-live="polite" className="space-y-4">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#B8653F]">
                  {currentProject.catalogueSection} · {currentProject.seriesUsed.join(' & ')}
                </p>
                <h3 className="font-archivo text-2xl font-semibold leading-[1.1] tracking-[-0.03em] text-[#1F1B17] sm:text-3xl lg:text-[38px]">
                  “{currentProject.summary}”
                </h3>
                <ul className="space-y-1.5 text-sm leading-relaxed text-[#1F1B17]/70">
                  {currentProject.details.map((d) => (
                    <li key={d}>— {d}</li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#1F1B17]/12 pt-5">
                <div>
                  <p className="font-archivo text-lg font-semibold text-[#1F1B17]">
                    {currentProject.title}
                  </p>
                  <p className="text-xs text-[#1F1B17]/55">
                    {currentProject.seriesUsed.join(' · ')}
                  </p>
                </div>
                <SlidingCurtainButton
                  label="Case study"
                  to={`/projects/${currentProject.slug}`}
                  tone="cream"
                />
              </div>
            </div>
          </div>

          <div
            role="tablist"
            aria-label="Featured executed projects"
            className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5 lg:mt-10"
          >
            {featuredProjectTabs.map((proj, idx) => {
              const active = idx === activeTab;
              return (
                <button
                  key={proj.slug}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onMouseEnter={() => setActiveTab(idx)}
                  onFocus={() => setActiveTab(idx)}
                  onClick={() => setActiveTab(idx)}
                  className="group block w-full text-left"
                >
                  <span className="mb-2.5 flex items-center justify-between border-t border-[#1F1B17]/20 pt-2 text-xs">
                    <span
                      className={`font-archivo font-semibold tabular-nums ${
                        active ? 'text-[#B8653F]' : 'text-[#1F1B17]/45'
                      }`}
                    >
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="relative block h-[2px] w-[48%] overflow-hidden bg-[#1F1B17]/10">
                      {active && <TabProgressBar />}
                    </span>
                  </span>

                  <span className="relative block aspect-[1/0.9] overflow-hidden rounded-[3px] bg-[#E6DED3]">
                    <img
                      src={proj.homeImage ?? proj.heroImage}
                      alt={proj.title}
                      loading="lazy"
                      decoding="async"
                      draggable={false}
                      className="h-full w-full object-cover transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
                      style={{
                        filter: active ? 'none' : 'grayscale(0.75)',
                        opacity: active ? 1 : 0.7,
                        transform: active ? 'scale(1.04)' : 'scale(1)',
                      }}
                    />
                  </span>
                  <span
                    className={`mt-2 block truncate text-xs font-medium transition-colors duration-300 ${
                      active ? 'text-[#1F1B17]' : 'text-[#1F1B17]/55'
                    }`}
                  >
                    {proj.title}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Esteemed Clients Logo Wall */}
          <div className="mt-16 lg:mt-24">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-[#1F1B17]/12 pb-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#B8653F]">
                  Esteemed Clients
                </p>
                <h3 className="font-archivo mt-1 text-2xl font-bold tracking-[-0.03em] text-[#1F1B17] sm:text-3xl">
                  Trusted across enterprise workspaces & institutions
                </h3>
              </div>
              <Link
                to="/clients"
                className="group inline-flex items-center gap-2 text-sm font-medium text-[#1F1B17] transition-colors hover:text-[#B8653F]"
              >
                <span>View all 16 clients</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:-rotate-45" />
              </Link>
            </div>

            <div className="grid grid-cols-2 border-l border-t border-[#1F1B17]/12 sm:grid-cols-4 lg:grid-cols-8">
              {clientsList.map((client) => (
                <div
                  key={client.id}
                  className="flex h-24 items-center justify-center border-b border-r border-[#1F1B17]/12 bg-[#FFFDF9] p-4 transition-colors duration-300 hover:bg-[#EFE9DF]"
                >
                  <img
                    src={client.logo}
                    alt={client.name}
                    loading="lazy"
                    decoding="async"
                    className="max-h-9 w-auto max-w-[85%] object-contain opacity-85 transition-opacity duration-300 hover:opacity-100"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* (07) Consultation & Enquiry Band */}
      <section
        id="contact"
        aria-labelledby="home-enquiry-title"
        className="relative w-full border-t border-[#1F1B17]/10 bg-[#F3EEE6] text-[#1F1B17]"
      >
        <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-10 px-4 py-16 sm:px-9 sm:py-24 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-6 lg:col-span-5">
            <BlurRiseReveal>
              <SectionKicker num="07" text="Plan Your Lighting" />
            </BlurRiseReveal>
            <h2
              id="home-enquiry-title"
              className="font-archivo font-bold"
              style={{
                fontSize: 'clamp(2.1rem, 3.8vw, 3.5rem)',
                lineHeight: 0.98,
                letterSpacing: '-0.04em',
              }}
            >
              <ClipLineReveal>Discuss a bespoke</ClipLineReveal>
              <ClipLineReveal delay={80} className="text-[#B8653F]">
                lighting brief.
              </ClipLineReveal>
            </h2>
            <BlurRiseReveal delay={120}>
              <p className="text-[15.5px] leading-relaxed text-[#1F1B17]/75">
                Speak with our team in Malad West, Mumbai for customized fixtures, light planning support, Casambi tunable dimming setups, or luminaire samples.
              </p>
            </BlurRiseReveal>
            <BlurRiseReveal delay={180}>
              <div className="overflow-hidden rounded-[4px] bg-[#E6DED3]">
                <img
                  src="/assets/unique/contact-studio.webp"
                  alt="AMBILUX architectural lighting consultation table"
                  loading="lazy"
                  decoding="async"
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
            </BlurRiseReveal>
          </div>

          <div className="rounded-[4px] bg-[#FBF8F3] p-5 shadow-sm ring-1 ring-[#1F1B17]/8 sm:p-10 lg:col-span-7">
            <EnquiryForm compact />
          </div>
        </div>
      </section>

      <LinneaFooter />
    </main>
  );
}
