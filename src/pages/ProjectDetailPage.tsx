import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { executedProjects } from '../data/ambilux';
import {
  BlurRiseReveal,
  ClipLineReveal,
  ParallaxFrame,
  ScrollReadingBar,
  SlidingCurtainButton,
} from '../components/linnea/MotionPrimitives';
import { LinneaHeader } from '../components/linnea/LinneaHeader';
import { LinneaFooter } from '../components/linnea/LinneaFooter';

export function ProjectDetailPage() {
  const { slug } = useParams();
  const index = executedProjects.findIndex((p) => p.slug === slug);
  const project = index >= 0 ? executedProjects[index] : null;

  if (!project) {
    return (
      <div className="min-h-screen bg-[#FBF8F3] font-inter-tight text-[#1F1B17]">
        <LinneaHeader />
        <main className="mx-auto max-w-[1600px] px-5 pt-40 pb-28 sm:px-9">
          <h1 className="font-archivo text-3xl font-bold tracking-tight">Project not found</h1>
          <p className="mt-3 text-[#1F1B17]/70">
            The requested project entry could not be located in the AMBILUX catalogue.
          </p>
          <div className="mt-6">
            <SlidingCurtainButton label="Return to projects" to="/projects" tone="ink" />
          </div>
        </main>
        <LinneaFooter />
      </div>
    );
  }

  const prev = executedProjects[(index - 1 + executedProjects.length) % executedProjects.length];
  const next = executedProjects[(index + 1) % executedProjects.length];
  const relatedCategory = project.seriesUsed[0] || 'Commercial Lights';

  return (
    <div className="min-h-screen bg-[#FBF8F3] font-inter-tight text-[#1F1B17]">
      <ScrollReadingBar />
      <LinneaHeader />

      <main>
        <section className="bg-[#1F1B17] text-[#F7F2EB]">
          <div className="mx-auto max-w-[1600px] px-4 pt-28 pb-14 sm:px-9 sm:pt-36 sm:pb-20">
            <div className="mb-8">
              <Link
                to="/projects"
                className="group inline-flex items-center gap-2 text-sm font-medium text-[#F7F2EB]/75 transition-colors hover:text-[#B8653F]"
              >
                <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" />
                <span>All executed projects</span>
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
              <div className="space-y-4 lg:col-span-8">
                <BlurRiseReveal>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#B8653F]">
                    {project.catalogueSection}
                  </p>
                </BlurRiseReveal>
                <h1
                  className="font-archivo font-bold text-[#F7F2EB]"
                  style={{
                    fontSize: 'clamp(2rem, 4.8vw, 4.25rem)',
                    lineHeight: 0.98,
                    letterSpacing: '-0.04em',
                  }}
                >
                  <ClipLineReveal>{project.title}</ClipLineReveal>
                </h1>
              </div>

              <div className="space-y-1.5 border-t border-white/15 pt-4 lg:col-span-4 lg:border-t-0 lg:pt-0">
                <p className="text-xs uppercase tracking-[0.12em] text-[#F7F2EB]/55">
                  Fixture Disciplines
                </p>
                <p className="font-archivo text-lg font-semibold text-[#F7F2EB]">
                  {project.seriesUsed.join(' · ')}
                </p>
              </div>
            </div>

            <div className="mt-10">
              <ParallaxFrame
                src={project.heroImage}
                alt={project.heroAlt}
                aspectClass="aspect-[16/10] sm:aspect-[16/8.5]"
                className="bg-[#2A241E]"
                eager
              />
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-[1600px] px-4 py-14 sm:px-9 sm:py-24">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div className="space-y-6 lg:sticky lg:top-28">
                <BlurRiseReveal>
                  <h2 className="font-archivo text-2xl font-bold tracking-[-0.02em]">
                    Lighting Composition
                  </h2>
                </BlurRiseReveal>
                <BlurRiseReveal delay={70}>
                  <p className="text-[15.5px] leading-relaxed text-[#1F1B17]/75">
                    {project.summary}
                  </p>
                </BlurRiseReveal>
                <BlurRiseReveal delay={120}>
                  <ul className="space-y-3 border-t border-[#1F1B17]/15 pt-5 text-sm leading-relaxed text-[#1F1B17]/75">
                    {project.details.map((d) => (
                      <li key={d}>— {d}</li>
                    ))}
                  </ul>
                </BlurRiseReveal>
                <BlurRiseReveal delay={160}>
                  <div className="flex flex-wrap gap-3">
                    <SlidingCurtainButton
                      label="Browse related fixtures"
                      to={`/products?category=${encodeURIComponent(relatedCategory)}`}
                      tone="ink"
                    />
                  </div>
                </BlurRiseReveal>
              </div>
            </div>

            <div className="space-y-10 lg:col-span-8">
              {project.gallery.length > 0 ? (
                project.gallery.map((item) => (
                  <figure key={item.src} className="space-y-3">
                    <ParallaxFrame
                      src={item.src}
                      alt={item.alt}
                      aspectClass="aspect-[16/10]"
                    />
                    <figcaption className="text-xs text-[#1F1B17]/65">{item.caption}</figcaption>
                  </figure>
                ))
              ) : (
                <ParallaxFrame
                  src={project.heroImage}
                  alt={project.heroAlt}
                  aspectClass="aspect-[16/10]"
                />
              )}
            </div>
          </div>
        </section>

        <section className="border-t border-[#1F1B17]/12 bg-[#EFE9DF] py-12">
          <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-8 px-4 sm:grid-cols-2 sm:px-9">
            <Link
              to={`/projects/${prev.slug}`}
              className="group flex flex-col gap-2 border-t border-[#1F1B17]/15 pt-5"
            >
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#B8653F]">
                <ArrowLeft className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-x-1" />
                <span>Previous Project</span>
              </span>
              <span className="font-archivo text-xl font-semibold text-[#1F1B17] transition-colors group-hover:text-[#B8653F]">
                {prev.title}
              </span>
            </Link>

            <Link
              to={`/projects/${next.slug}`}
              className="group flex flex-col gap-2 border-t border-[#1F1B17]/15 pt-5 sm:items-end sm:text-right"
            >
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#B8653F]">
                <span>Next Project</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </span>
              <span className="font-archivo text-xl font-semibold text-[#1F1B17] transition-colors group-hover:text-[#B8653F]">
                {next.title}
              </span>
            </Link>
          </div>
        </section>
      </main>

      <LinneaFooter />
    </div>
  );
}
