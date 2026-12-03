import React, { useMemo, useState } from 'react';
import { clientsList } from '../data/ambilux';
import {
  BlurRiseReveal,
  ClipLineReveal,
  ContinuousMarquee,
  CountUp,
  ScrollReadingBar,
  SectionKicker,
  SlidingCurtainButton,
  SunApertureMark,
} from '../components/linnea/MotionPrimitives';
import { LinneaHeader } from '../components/linnea/LinneaHeader';
import { LinneaFooter } from '../components/linnea/LinneaFooter';

const sectorGroups = [
  'All Sectors',
  'Technology & Cloud',
  'Finance & Investment',
  'Healthcare & Global Brands',
];

function matchSectorGroup(sector: string, group: string) {
  if (group === 'All Sectors') return true;
  if (group === 'Technology & Cloud') {
    return /Technology|Infrastructure|Corporate Campus|Enterprise SaaS|Media|Data/.test(sector);
  }
  if (group === 'Finance & Investment') {
    return /Financial|Finance|Banking|Asset/.test(sector);
  }
  return /Healthcare|Life Sciences|Workspace|Global Workplace|Creative Studio|Real Estate/.test(
    sector,
  );
}

export function ClientsPage() {
  const [group, setGroup] = useState('All Sectors');

  const visibleClients = useMemo(
    () => clientsList.filter((c) => matchSectorGroup(c.sector, group)),
    [group],
  );

  return (
    <div className="min-h-screen bg-[#FBF8F3] font-inter-tight text-[#1F1B17]">
      <ScrollReadingBar />
      <LinneaHeader />

      <main>
        <section className="mx-auto max-w-[1600px] px-4 pt-28 pb-10 sm:px-9 sm:pt-36 sm:pb-14">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <BlurRiseReveal>
                <SectionKicker num="05" text="Esteemed Clients" />
              </BlurRiseReveal>
              <h1
                className="font-archivo mt-5 max-w-4xl font-bold text-[#1F1B17]"
                style={{
                  fontSize: 'clamp(2.1rem, 5.2vw, 4.9rem)',
                  lineHeight: 0.96,
                  letterSpacing: '-0.04em',
                }}
              >
                <ClipLineReveal>Organizations illuminated</ClipLineReveal>
                <ClipLineReveal delay={80} className="text-[#1F1B17]/35">
                  by AMBILUX.
                </ClipLineReveal>
              </h1>
              <BlurRiseReveal delay={120}>
                <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#1F1B17]/70">
                  Trusted across global financial institutions, technology campuses, healthcare leaders, and creative studios.
                </p>
              </BlurRiseReveal>
            </div>

            <BlurRiseReveal delay={150}>
              <div className="border-t border-[#1F1B17] pt-3">
                <CountUp
                  value={String(clientsList.length).padStart(2, '0')}
                  className="font-archivo block text-4xl font-bold leading-none sm:text-5xl"
                />
                <span className="mt-1 block text-xs uppercase tracking-[0.12em] text-[#1F1B17]/60">
                  Enterprise Partners
                </span>
              </div>
            </BlurRiseReveal>
          </div>

          {/* Continuous Enterprise Marquee */}
          <div className="mt-10 border-y border-[#1F1B17]/15 py-4">
            <ContinuousMarquee seconds={45} copies={3}>
              <div className="flex items-center gap-6 pr-6">
                {clientsList.map((c) => (
                  <React.Fragment key={c.id}>
                    <span className="font-archivo whitespace-nowrap text-base font-semibold uppercase tracking-[-0.02em] text-[#1F1B17]/75 sm:text-lg">
                      {c.name}
                    </span>
                    <SunApertureMark size={13} className="text-[#B8653F]" />
                  </React.Fragment>
                ))}
              </div>
            </ContinuousMarquee>
          </div>

          <div className="mt-7 flex flex-wrap gap-2">
            {sectorGroups.map((sGroup) => {
              const active = group === sGroup;
              return (
                <button
                  key={sGroup}
                  type="button"
                  onClick={() => setGroup(sGroup)}
                  className={`rounded-full px-4 py-1.5 text-sm font-medium transition-all duration-300 ${
                    active
                      ? 'bg-[#1F1B17] text-[#F7F2EB]'
                      : 'bg-[#EFE9DF] text-[#1F1B17]/75 hover:bg-[#E6DED3]'
                  }`}
                >
                  {sGroup}
                </button>
              );
            })}
          </div>
        </section>

        <section className="border-t border-[#1F1B17]/12 bg-[#EFE9DF]">
          <div className="mx-auto max-w-[1600px] px-4 py-14 sm:px-9 sm:py-20">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-4">
              {visibleClients.map((client, idx) => (
                <BlurRiseReveal key={client.id} delay={35 * idx}>
                  <div className="group flex min-h-[195px] flex-col justify-between rounded-[4px] border border-[#1F1B17]/12 bg-[#FFFDF9] p-7 transition-all duration-500 hover:-translate-y-1 hover:border-[#B8653F] hover:shadow-[0_18px_36px_-22px_rgba(60,40,20,0.35)]">
                    <div className="flex flex-1 items-center justify-center py-4">
                      <img
                        src={client.logo}
                        alt={client.name}
                        loading="lazy"
                        decoding="async"
                        className="max-h-14 w-auto max-w-[82%] object-contain transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.07]"
                      />
                    </div>
                    <div className="border-t border-[#1F1B17]/10 pt-3 text-center">
                      <p className="font-archivo text-sm font-semibold text-[#1F1B17]">
                        {client.name}
                      </p>
                      <p className="text-[11px] uppercase tracking-[0.1em] text-[#1F1B17]/50">
                        {client.sector}
                      </p>
                    </div>
                  </div>
                </BlurRiseReveal>
              ))}
            </div>

            <div className="mt-12 flex justify-center">
              <SlidingCurtainButton
                label="Partner on your next project"
                to="/contact"
                tone="ink"
              />
            </div>
          </div>
        </section>
      </main>

      <LinneaFooter />
    </div>
  );
}
