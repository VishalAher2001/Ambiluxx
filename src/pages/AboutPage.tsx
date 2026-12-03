import React from 'react';
import { companyInfo, editorialCopy, marqueeItems } from '../data/ambilux';
import {
  BlurRiseReveal,
  ClipExpandMedia,
  ClipLineReveal,
  ContinuousMarquee,
  CountUp,
  ParallaxFrame,
  ScrollReadingBar,
  ScrollWordHighlight,
  SectionKicker,
  SlidingCurtainButton,
  SunApertureMark,
} from '../components/linnea/MotionPrimitives';
import { LinneaHeader } from '../components/linnea/LinneaHeader';
import { LinneaFooter } from '../components/linnea/LinneaFooter';

const aboutHighlights = [
  { value: '05', label: 'Lighting categories' },
  { value: '100+', label: 'Acoustic felt finishes' },
  { value: '16', label: 'Enterprise partners' },
  { value: '04', label: 'Execution services' },
];

export function AboutPage() {
  return (
    <div className="min-h-screen bg-[#FBF8F3] font-inter-tight text-[#1F1B17]">
      <ScrollReadingBar />
      <LinneaHeader />

      <main>
        <section className="mx-auto max-w-[1600px] px-4 pt-28 pb-16 sm:px-9 sm:pt-36 sm:pb-24">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <BlurRiseReveal>
              <SectionKicker num="01" text={`About Us · ${companyInfo.legalName}`} />
            </BlurRiseReveal>
            <BlurRiseReveal delay={80}>
              <span className="text-[11px] uppercase tracking-[0.12em] text-[#1F1B17]/55 sm:text-xs">
                Mumbai Studio · {companyInfo.leader}
              </span>
            </BlurRiseReveal>
          </div>

          <div
            aria-hidden="true"
            className="font-archivo mt-8 font-bold uppercase"
            style={{
              fontSize: 'clamp(1.3rem, 5.2vw, 5.3rem)',
              lineHeight: 0.94,
              letterSpacing: '-0.04em',
            }}
          >
            <div className="flex items-center justify-start gap-[clamp(8px,1.5vw,24px)]">
              <ClipLineReveal>AMBIENT</ClipLineReveal>
              <ClipExpandMedia
                src="/assets/images/geometrical_lighting_atrium_1794914230864.webp"
                alt="Architectural lighting atrium"
                className="h-[clamp(28px,5.6vw,90px)] w-[clamp(64px,16vw,240px)]"
                delay={140}
              />
              <ClipLineReveal delay={80}>WORKS</ClipLineReveal>
            </div>
            <ClipLineReveal delay={160} className="mt-1.5 text-[#1F1B17]/30">
              LUMINOUS ARCHITECTURE
            </ClipLineReveal>
          </div>

          <h1 className="sr-only">
            About {companyInfo.brandName} — {companyInfo.legalName}
          </h1>

          <div className="mt-10 sm:mt-14">
            <ParallaxFrame
              src="/assets/images/geometrical_lighting_atrium_1794914230864.webp"
              alt="Architectural atrium corridor illuminated by bespoke circular and linear ceiling fixtures"
              aspectClass="aspect-[16/10] sm:aspect-[16/8.5]"
              eager
            />
          </div>

          <div className="mt-12 border-t border-[#1F1B17]/15 pt-10 sm:mt-16 sm:pt-12">
            <ScrollWordHighlight
              text={editorialCopy.manifesto}
              className="text-[22px] leading-[1.24] tracking-[-0.025em] sm:text-[32px] lg:text-[40px] lg:leading-[1.18]"
            />
          </div>

          <div className="mt-12 grid grid-cols-2 gap-x-4 gap-y-6 sm:gap-x-6 lg:mt-16 lg:grid-cols-4">
            {aboutHighlights.map((item, idx) => (
              <BlurRiseReveal key={item.label} delay={75 * idx}>
                <div className="border-t border-[#1F1B17] pt-3 sm:pt-4">
                  <CountUp
                    value={item.value}
                    className="font-archivo block text-[36px] font-bold leading-none tracking-[-0.04em] sm:text-[50px]"
                  />
                  <span className="mt-2 block text-[13px] text-[#1F1B17]/60 sm:text-[15px]">
                    {item.label}
                  </span>
                </div>
              </BlurRiseReveal>
            ))}
          </div>
        </section>

        {/* Continuous Discipline Marquee Strip */}
        <section className="border-y border-[#1F1B17]/12 bg-[#F3EEE6] py-4">
          <ContinuousMarquee seconds={40} copies={3}>
            <div className="flex items-center gap-6 pr-6">
              {marqueeItems.map((item) => (
                <React.Fragment key={item}>
                  <span className="font-archivo whitespace-nowrap text-sm font-semibold uppercase tracking-[0.04em] text-[#1F1B17]/75 sm:text-base">
                    {item}
                  </span>
                  <SunApertureMark size={13} className="text-[#B8653F]" />
                </React.Fragment>
              ))}
            </div>
          </ContinuousMarquee>
        </section>

        {/* Leadership & Craft Split */}
        <section className="border-b border-[#1F1B17]/12 bg-[#EFE9DF]">
          <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-10 px-4 py-16 sm:px-9 sm:py-24 lg:grid-cols-12 lg:items-start lg:gap-14">
            <div className="space-y-6 lg:col-span-5">
              <BlurRiseReveal>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#B8653F]">
                  Leadership & Craft · {companyInfo.leader}
                </p>
              </BlurRiseReveal>
              <h2
                className="font-archivo font-bold text-[#1F1B17]"
                style={{
                  fontSize: 'clamp(1.85rem, 3.2vw, 2.9rem)',
                  lineHeight: 1.04,
                  letterSpacing: '-0.03em',
                }}
              >
                <ClipLineReveal>A customer-centric approach</ClipLineReveal>
                <ClipLineReveal delay={70} className="text-[#1F1B17]/40">
                  to luminous architecture
                </ClipLineReveal>
              </h2>
              <ParallaxFrame
                src="/assets/services/brass-spotlight.webp"
                alt="Warm brass pendant architectural spotlight"
                aspectClass="aspect-[4/4.5]"
              />
            </div>

            <div className="space-y-7 text-base leading-[1.7] text-[#1F1B17]/80 md:text-lg lg:col-span-7 lg:pl-6">
              {editorialCopy.legacyParagraphs.map((para, i) => (
                <BlurRiseReveal key={i} delay={70 * i}>
                  <p>{para}</p>
                </BlurRiseReveal>
              ))}

              <div className="grid grid-cols-1 gap-6 border-t border-[#1F1B17]/15 pt-8 md:grid-cols-2">
                <BlurRiseReveal delay={120}>
                  <div className="group h-full rounded-[4px] border border-[#1F1B17]/10 bg-[#FBF8F3] p-6 transition-all duration-500 hover:-translate-y-1 hover:border-[#B8653F]/50 hover:shadow-[0_18px_36px_-22px_rgba(60,40,20,0.35)]">
                    <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#B8653F]">
                      Our Mission
                    </h3>
                    <p className="mt-3 text-[15px] leading-relaxed text-[#1F1B17]/80">
                      {editorialCopy.mission}
                    </p>
                  </div>
                </BlurRiseReveal>
                <BlurRiseReveal delay={180}>
                  <div className="group h-full rounded-[4px] border border-[#1F1B17]/10 bg-[#FBF8F3] p-6 transition-all duration-500 hover:-translate-y-1 hover:border-[#B8653F]/50 hover:shadow-[0_18px_36px_-22px_rgba(60,40,20,0.35)]">
                    <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#B8653F]">
                      Our Vision
                    </h3>
                    <p className="mt-3 text-[15px] leading-relaxed text-[#1F1B17]/80">
                      {editorialCopy.vision}
                    </p>
                  </div>
                </BlurRiseReveal>
              </div>

              <BlurRiseReveal delay={220}>
                <blockquote className="font-archivo border-t border-[#1F1B17]/15 pt-8 text-2xl font-bold tracking-[-0.025em] text-[#1F1B17] md:text-3xl">
                  “{companyInfo.motto}”
                </blockquote>
              </BlurRiseReveal>

              <div className="flex flex-wrap gap-3 pt-2">
                <SlidingCurtainButton label="Explore products" to="/products" tone="ink" />
                <SlidingCurtainButton label="View services" to="/services" tone="cream" />
              </div>
            </div>
          </div>
        </section>
      </main>

      <LinneaFooter />
    </div>
  );
}
