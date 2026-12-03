import React, { useMemo, useState } from 'react';
import { executedProjects } from '../data/ambilux';
import {
  BlurRiseReveal,
  ClipLineReveal,
  ParallaxMediaCard,
  ScrollReadingBar,
  SectionKicker,
} from '../components/linnea/MotionPrimitives';
import { LinneaHeader } from '../components/linnea/LinneaHeader';
import { LinneaFooter } from '../components/linnea/LinneaFooter';

const disciplineFilters = [
  'All Projects',
  'Commercial Lights',
  'Geometrical Lights',
  'Decorative Lights',
  'Acoustic Lights',
  'Outdoor Lights',
];

export function ProjectsPage() {
  const [selected, setSelected] = useState('All Projects');

  const filtered = useMemo(() => {
    if (selected === 'All Projects') return executedProjects;
    return executedProjects.filter((p) => p.seriesUsed.includes(selected));
  }, [selected]);

  return (
    <div className="min-h-screen bg-[#EFE9DF] font-inter-tight text-[#1F1B17]">
      <ScrollReadingBar />
      <LinneaHeader />

      <main>
        <section className="mx-auto max-w-[1600px] px-4 pt-28 pb-10 sm:px-9 sm:pt-36 sm:pb-14">
          <BlurRiseReveal>
            <SectionKicker num="04" text="Executed Projects" />
          </BlurRiseReveal>
          <h1
            className="font-archivo mt-5 max-w-4xl font-bold text-[#1F1B17]"
            style={{
              fontSize: 'clamp(2.1rem, 5.2vw, 4.9rem)',
              lineHeight: 0.96,
              letterSpacing: '-0.04em',
            }}
          >
            <ClipLineReveal>Spaces shaped by</ClipLineReveal>
            <ClipLineReveal delay={80} className="text-[#1F1B17]/35">
              architectural illumination.
            </ClipLineReveal>
          </h1>
          <BlurRiseReveal delay={120}>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#1F1B17]/70">
              Seven architectural lighting installations crafted across executive lounges, atriums, workspaces, acoustic suites, and outdoor terraces.
            </p>
          </BlurRiseReveal>

          <div className="mt-8 flex flex-wrap gap-2 border-y border-[#1F1B17]/15 py-4">
            {disciplineFilters.map((disc) => {
              const active = disc === selected;
              return (
                <button
                  key={disc}
                  type="button"
                  onClick={() => setSelected(disc)}
                  className={`rounded-full px-4 py-1.5 text-sm font-medium transition-all duration-300 ${
                    active
                      ? 'bg-[#1F1B17] text-[#F7F2EB]'
                      : 'bg-[#FBF8F3] text-[#1F1B17]/75 hover:bg-[#E6DED3]'
                  }`}
                >
                  {disc}
                </button>
              );
            })}
          </div>
        </section>

        <section className="border-t border-[#1F1B17]/12 bg-[#FBF8F3]">
          <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-x-8 gap-y-12 px-4 py-14 sm:px-9 sm:py-20 md:grid-cols-12">
            {filtered.map((proj, idx) => {
              const span =
                filtered.length === 1 || proj.aspect === 'wide'
                  ? 'md:col-span-12'
                  : idx % 3 === 0
                    ? 'md:col-span-7'
                    : 'md:col-span-5';
              return (
                <BlurRiseReveal key={proj.slug} delay={60 * (idx % 3)} className={span}>
                  <ParallaxMediaCard
                    to={`/projects/${proj.slug}`}
                    image={proj.heroImage}
                    alt={proj.heroAlt}
                    badge={proj.catalogueSection}
                    kicker={proj.seriesUsed.join(' · ')}
                    title={proj.title}
                    index={idx}
                    big={filtered.length === 1 || proj.aspect === 'wide' || idx % 3 === 0}
                  />
                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#1F1B17]/70">
                    {proj.summary}
                  </p>
                </BlurRiseReveal>
              );
            })}
          </div>
        </section>
      </main>

      <LinneaFooter />
    </div>
  );
}
