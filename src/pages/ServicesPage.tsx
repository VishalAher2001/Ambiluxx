import React, { useState } from 'react';
import { Compass, Layers, ShieldCheck, SlidersHorizontal, Sparkles, Sun, Wrench } from 'lucide-react';
import { editorialCopy, servicesData } from '../data/ambilux';
import {
  BlurRiseReveal,
  ClipExpandMedia,
  ClipLineReveal,
  ParallaxFrame,
  ScrollReadingBar,
  SectionKicker,
  SlidingCurtainButton,
} from '../components/linnea/MotionPrimitives';
import { LinneaHeader } from '../components/linnea/LinneaHeader';
import { LinneaFooter } from '../components/linnea/LinneaFooter';

const serviceIcons: Record<string, React.ReactNode> = {
  'customized-lighting': <Sparkles className="h-5 w-5" />,
  'testing-validation': <ShieldCheck className="h-5 w-5" />,
  'light-planning': <Compass className="h-5 w-5" />,
  'installation-support': <Wrench className="h-5 w-5" />,
};

export function ServicesPage() {
  const [dimming, setDimming] = useState(85);
  const [kelvin, setKelvin] = useState(3000);
  const [activePhase, setActivePhase] = useState(0);

  const warmthTint = Math.max(0, (4000 - kelvin) / 1300);
  const coolTint = Math.max(0, (kelvin - 4000) / 1000);
  const overlayOpacity = 1 - dimming / 100;

  return (
    <div className="min-h-screen bg-[#FBF8F3] font-inter-tight text-[#1F1B17]">
      <ScrollReadingBar />
      <LinneaHeader />

      <main>
        <section className="mx-auto max-w-[1600px] px-4 pt-28 pb-12 sm:px-9 sm:pt-36 sm:pb-16">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="space-y-4 lg:col-span-8">
              <BlurRiseReveal>
                <SectionKicker num="02" text="Services Offered" />
              </BlurRiseReveal>
              <h1
                className="font-archivo font-bold text-[#1F1B17]"
                style={{
                  fontSize: 'clamp(2.1rem, 5.2vw, 4.9rem)',
                  lineHeight: 0.96,
                  letterSpacing: '-0.04em',
                }}
              >
                <ClipLineReveal>From architectural visualization</ClipLineReveal>
                <span className="mt-1 flex flex-wrap items-center gap-3 text-[#1F1B17]/35">
                  <ClipLineReveal delay={80}>to site</ClipLineReveal>
                  <ClipExpandMedia
                    src="/assets/unique/srv-customized.webp"
                    alt="Custom lighting installation"
                    className="h-[clamp(30px,5.2vw,76px)] w-[clamp(68px,13vw,180px)]"
                    delay={140}
                  />
                  <ClipLineReveal delay={120} className="text-[#1F1B17]">
                    commissioning.
                  </ClipLineReveal>
                </span>
              </h1>
            </div>

            <div className="lg:col-span-4">
              <BlurRiseReveal delay={140}>
                <p className="text-[15.5px] leading-relaxed text-[#1F1B17]/70">
                  {editorialCopy.experientialHeading}
                </p>
              </BlurRiseReveal>
            </div>
          </div>

          <div className="mt-10 sm:mt-12">
            <ParallaxFrame
              src="/assets/services/lounge-halo.webp"
              alt="Architectural lounge with dual halo suspended rings and vertical linear illumination"
              aspectClass="aspect-[16/10] sm:aspect-[16/8.5]"
              eager
            />
          </div>

          {/* Interactive 4-Pillar Phase Selector Bar */}
          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {servicesData.map((srv, idx) => {
              const active = idx === activePhase;
              return (
                <button
                  key={srv.id}
                  type="button"
                  onClick={() => {
                    setActivePhase(idx);
                    const el = document.getElementById(srv.id);
                    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
                  }}
                  className={`group rounded-[4px] border p-4 text-left transition-all duration-400 ${
                    active
                      ? 'border-[#B8653F] bg-[#EFE9DF]'
                      : 'border-[#1F1B17]/12 bg-[#FFFDF9] hover:border-[#1F1B17]/35'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-archivo text-lg font-bold tabular-nums text-[#B8653F]">
                      {srv.number}
                    </span>
                    <span className="text-[#1F1B17]/60 transition-colors group-hover:text-[#B8653F]">
                      {serviceIcons[srv.id] ?? <Layers className="h-4 w-4" />}
                    </span>
                  </div>
                  <p className="font-archivo mt-2 text-sm font-semibold text-[#1F1B17] sm:text-base">
                    {srv.title}
                  </p>
                </button>
              );
            })}
          </div>
        </section>

        {/* Detailed Service Disciplines with Parallax Images */}
        <section className="border-t border-[#1F1B17]/12 bg-[#EFE9DF]">
          <div className="mx-auto max-w-[1600px] divide-y divide-[#1F1B17]/15 px-4 sm:px-9">
            {servicesData.map((srv, idx) => {
              const even = idx % 2 === 0;
              return (
                <article
                  key={srv.id}
                  id={srv.id}
                  className="grid scroll-mt-24 grid-cols-1 items-center gap-8 py-14 sm:gap-10 md:py-20 lg:grid-cols-12"
                >
                  <div className={`lg:col-span-6 ${even ? 'lg:order-1' : 'lg:order-2'}`}>
                    <ParallaxFrame
                      src={srv.image}
                      alt={srv.imageAlt}
                      aspectClass="aspect-[4/3]"
                    />
                  </div>

                  <div
                    className={`space-y-5 lg:col-span-6 ${
                      even ? 'lg:order-2 lg:pl-12' : 'lg:order-1 lg:pr-12'
                    }`}
                  >
                    <BlurRiseReveal delay={60}>
                      <div className="flex items-center gap-3">
                        <span className="font-archivo text-4xl font-bold tabular-nums text-[#B8653F]">
                          {srv.number}
                        </span>
                        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FBF8F3] text-[#1F1B17]">
                          {serviceIcons[srv.id]}
                        </span>
                      </div>
                    </BlurRiseReveal>
                    <h2
                      className="font-archivo font-bold text-[#1F1B17]"
                      style={{
                        fontSize: 'clamp(1.85rem, 3.2vw, 2.8rem)',
                        lineHeight: 1.04,
                        letterSpacing: '-0.03em',
                      }}
                    >
                      <ClipLineReveal delay={80}>{srv.title}</ClipLineReveal>
                    </h2>
                    <BlurRiseReveal delay={120}>
                      <p className="text-base leading-relaxed text-[#1F1B17]/80 md:text-lg">
                        {srv.description}
                      </p>
                    </BlurRiseReveal>
                    <BlurRiseReveal delay={160}>
                      <p className="text-[15px] leading-relaxed text-[#1F1B17]/65">{srv.detail}</p>
                    </BlurRiseReveal>
                    <BlurRiseReveal delay={200}>
                      <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                        <div className="flex flex-wrap gap-2">
                          {srv.tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-[3px] border border-[#1F1B17]/15 bg-[#FBF8F3] px-3 py-1 text-[11px] font-medium uppercase tracking-[0.1em] text-[#1F1B17]/70"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                        <SlidingCurtainButton
                          label="Enquire"
                          to={`/contact?subject=${encodeURIComponent(srv.title)}`}
                          tone="ink"
                        />
                      </div>
                    </BlurRiseReveal>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Interactive Casambi Control Band */}
        <section className="bg-[#1F1B17] text-[#F7F2EB]">
          <div className="mx-auto grid max-w-[1600px] grid-cols-1 items-center gap-10 px-4 py-16 sm:px-9 sm:py-24 lg:grid-cols-12 lg:gap-12">
            <div className="space-y-6 lg:col-span-6">
              <BlurRiseReveal>
                <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#B8653F]">
                  <SlidersHorizontal className="h-3.5 w-3.5" />
                  <span>Intelligent Lighting Control</span>
                </p>
              </BlurRiseReveal>
              <h2
                className="font-archivo font-bold text-[#F7F2EB]"
                style={{
                  fontSize: 'clamp(1.9rem, 3.6vw, 3.1rem)',
                  lineHeight: 1.04,
                  letterSpacing: '-0.03em',
                }}
              >
                <ClipLineReveal>Tunable & dimming fixtures</ClipLineReveal>
                <ClipLineReveal delay={80} className="text-[#F7F2EB]/45">
                  powered by Casambi.
                </ClipLineReveal>
              </h2>
              <BlurRiseReveal delay={120}>
                <p className="text-base leading-relaxed text-[#F7F2EB]/80">
                  {editorialCopy.casambiNote}
                </p>
              </BlurRiseReveal>

              {/* Interactive Optical Preview Sliders */}
              <BlurRiseReveal delay={150}>
                <div className="space-y-4 rounded-[4px] border border-white/15 bg-white/5 p-5 backdrop-blur-md">
                  <div className="flex items-center justify-between text-xs uppercase tracking-[0.12em]">
                    <span className="flex items-center gap-1.5 text-[#F7F2EB]/75">
                      <Sun className="h-3.5 w-3.5 text-[#B8653F]" />
                      Dimming Level
                    </span>
                    <span className="font-archivo font-semibold tabular-nums text-[#F7F2EB]">
                      {dimming}%
                    </span>
                  </div>
                  <input
                    type="range"
                    min={20}
                    max={100}
                    value={dimming}
                    onChange={(e) => setDimming(Number(e.target.value))}
                    aria-label="Casambi dimming level"
                    className="w-full accent-[#B8653F]"
                  />

                  <div className="flex items-center justify-between pt-2 text-xs uppercase tracking-[0.12em]">
                    <span className="text-[#F7F2EB]/75">Color Temperature</span>
                    <span className="font-archivo font-semibold tabular-nums text-[#F7F2EB]">
                      {kelvin}K
                    </span>
                  </div>
                  <input
                    type="range"
                    min={2700}
                    max={5000}
                    step={100}
                    value={kelvin}
                    onChange={(e) => setKelvin(Number(e.target.value))}
                    aria-label="Casambi color temperature"
                    className="w-full accent-[#B8653F]"
                  />
                </div>
              </BlurRiseReveal>

              <BlurRiseReveal delay={180}>
                <SlidingCurtainButton
                  label="Browse lighting systems"
                  to="/products"
                  tone="cream"
                />
              </BlurRiseReveal>
            </div>

            <div className="lg:col-span-6">
              <BlurRiseReveal delay={100}>
                <div className="relative overflow-hidden rounded-[4px] border border-white/15 bg-[#2A241E]">
                  <img
                    src="/assets/unique/srv-casambi-dark.webp"
                    alt="Tunable architectural hexagonal ceiling cluster controlled seamlessly via Casambi"
                    loading="lazy"
                    decoding="async"
                    className="aspect-[16/10] w-full object-cover transition-[filter] duration-300"
                    style={{
                      filter: `brightness(${0.38 + (dimming / 100) * 0.68}) sepia(${warmthTint * 0.25}) hue-rotate(${coolTint * -8}deg)`,
                    }}
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                    style={{
                      backgroundColor: '#0D0B09',
                      opacity: overlayOpacity * 0.58,
                    }}
                  />
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-[3px] bg-[#1F1B17]/80 px-3.5 py-2 text-xs text-[#F7F2EB] backdrop-blur-md">
                    <span className="uppercase tracking-[0.1em] text-[#F7F2EB]/70">
                      Casambi Scene Preview
                    </span>
                    <span className="font-archivo font-semibold tabular-nums">
                      {dimming}% · {kelvin}K
                    </span>
                  </div>
                </div>
              </BlurRiseReveal>
            </div>
          </div>
        </section>
      </main>

      <LinneaFooter />
    </div>
  );
}
