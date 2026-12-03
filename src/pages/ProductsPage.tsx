import React, { useEffect, useState } from 'react';
import { useLocation, useSearchParams } from 'react-router-dom';
import { X } from 'lucide-react';
import { productCategories } from '../data/ambilux';
import {
  BlurRiseReveal,
  ClipLineReveal,
  ParallaxFrame,
  ScrollReadingBar,
  SectionKicker,
  SlidingCurtainButton,
} from '../components/linnea/MotionPrimitives';
import { LinneaHeader } from '../components/linnea/LinneaHeader';
import { LinneaFooter } from '../components/linnea/LinneaFooter';

interface ModalItem {
  name: string;
  category: string;
  image: string;
  isPhotoTile: boolean;
  description: string;
}

const acousticSampleSwatches = [
  '#D8CFC4',
  '#B8653F',
  '#4A4036',
  '#7D8471',
  '#C49A6C',
  '#2E343B',
  '#9A7B6D',
  '#E5DED4',
];

export function ProductsPage() {
  const [searchParams] = useSearchParams();
  const { hash } = useLocation();
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [modalItem, setModalItem] = useState<ModalItem | null>(null);

  useEffect(() => {
    const queryCat = searchParams.get('category');
    const cleanHash = hash.replace('#', '');
    const match = productCategories.find(
      (c) => c.id === cleanHash || c.queryCategory === queryCat || c.title === queryCat,
    );
    if (!match) return;
    setActiveFilter('all');
    const raf = requestAnimationFrame(() => {
      const target = document.getElementById(match.id);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    return () => cancelAnimationFrame(raf);
  }, [searchParams, hash]);

  useEffect(() => {
    if (!modalItem) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setModalItem(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [modalItem]);

  const visibleCategories =
    activeFilter === 'all'
      ? productCategories
      : productCategories.filter((c) => c.id === activeFilter);

  return (
    <div className="min-h-screen bg-[#FBF8F3] font-inter-tight text-[#1F1B17]">
      <ScrollReadingBar />
      <LinneaHeader />

      <main>
        <section className="mx-auto max-w-[1600px] px-4 pt-28 pb-10 sm:px-9 sm:pt-36 sm:pb-12">
          <BlurRiseReveal>
            <SectionKicker num="03" text="Product Catalogue" />
          </BlurRiseReveal>
          <h1
            className="font-archivo mt-5 max-w-4xl font-bold text-[#1F1B17]"
            style={{
              fontSize: 'clamp(2.1rem, 5.2vw, 4.9rem)',
              lineHeight: 0.96,
              letterSpacing: '-0.04em',
            }}
          >
            <ClipLineReveal>Architectural lighting</ClipLineReveal>
            <ClipLineReveal delay={80} className="text-[#1F1B17]/35">
              products by category.
            </ClipLineReveal>
          </h1>
          <BlurRiseReveal delay={120}>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#1F1B17]/70">
              Organized across Commercial, Decorative, Geometrical, Acoustic, and Outdoor architectural lighting lines from the AMBILUX collection.
            </p>
          </BlurRiseReveal>

          {/* Interactive Series Filter Pills */}
          <nav
            aria-label="Product Categories"
            className="mt-8 flex flex-wrap items-center gap-2 border-y border-[#1F1B17]/15 py-4"
          >
            <button
              type="button"
              onClick={() => setActiveFilter('all')}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition-all duration-300 ${
                activeFilter === 'all'
                  ? 'bg-[#1F1B17] text-[#F7F2EB]'
                  : 'bg-[#EFE9DF] text-[#1F1B17]/75 hover:bg-[#E6DED3]'
              }`}
            >
              All Series
            </button>
            {productCategories.map((cat) => {
              const selected = activeFilter === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveFilter(cat.id)}
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-medium transition-all duration-300 ${
                    selected
                      ? 'bg-[#B8653F] text-[#F7F2EB]'
                      : 'bg-[#EFE9DF] text-[#1F1B17]/75 hover:bg-[#E6DED3]'
                  }`}
                >
                  <span
                    className={`font-archivo text-xs font-bold tabular-nums ${
                      selected ? 'text-[#F7F2EB]' : 'text-[#B8653F]'
                    }`}
                  >
                    {cat.number}
                  </span>
                  <span>{cat.title}</span>
                </button>
              );
            })}
          </nav>
        </section>

        {visibleCategories.map((cat, idx) => {
          const isWarm = idx % 2 === 1;
          return (
            <section
              key={cat.id}
              id={cat.id}
              className={`scroll-mt-24 border-t border-[#1F1B17]/10 ${
                isWarm ? 'bg-[#EFE9DF]' : 'bg-[#FBF8F3]'
              }`}
            >
              <div className="mx-auto max-w-[1600px] px-4 py-14 sm:px-9 sm:py-20">
                {cat.subcategories && cat.subcategories.length > 0 ? (
                  <div className="space-y-10 sm:space-y-12">
                    <div className="grid grid-cols-1 gap-6 border-b border-[#1F1B17]/15 pb-7 lg:grid-cols-12 lg:items-end">
                      <div className="space-y-2 lg:col-span-7">
                        <p className="text-xs font-semibold uppercase tracking-[0.14em] tabular-nums text-[#B8653F]">
                          {cat.number} · Category
                        </p>
                        <h2
                          className="font-archivo font-bold text-[#1F1B17]"
                          style={{
                            fontSize: 'clamp(1.85rem, 3.4vw, 3rem)',
                            lineHeight: 1.02,
                            letterSpacing: '-0.03em',
                          }}
                        >
                          <ClipLineReveal>{cat.title}</ClipLineReveal>
                        </h2>
                      </div>
                      <div className="lg:col-span-5">
                        <BlurRiseReveal delay={80}>
                          <p className="text-[15px] leading-relaxed text-[#1F1B17]/70">
                            {cat.description}
                          </p>
                        </BlurRiseReveal>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                      {cat.subcategories.map((sub, subIdx) => (
                        <BlurRiseReveal key={sub.id} delay={45 * subIdx}>
                          <button
                            type="button"
                            onClick={() =>
                              setModalItem({
                                name: sub.name,
                                category: cat.queryCategory,
                                image: sub.image,
                                isPhotoTile: sub.isPhotoTile,
                                description: sub.description,
                              })
                            }
                            className="group flex h-full w-full flex-col overflow-hidden rounded-[4px] border border-[#1F1B17]/12 bg-[#FFFDF9] text-left transition-all duration-500 hover:-translate-y-1.5 hover:border-[#B8653F] hover:shadow-[0_20px_38px_-24px_rgba(60,40,20,0.4)]"
                          >
                            <div className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden border-b border-[#1F1B17]/10 bg-[#F7F2EB]">
                              <img
                                src={sub.image}
                                alt={sub.name}
                                loading="lazy"
                                decoding="async"
                                className={
                                  sub.isPhotoTile
                                    ? 'h-full w-full object-cover object-center transition-transform duration-[1100ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.07]'
                                    : 'max-h-[82%] max-w-[82%] object-contain transition-transform duration-[1100ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.07]'
                                }
                              />
                              <span className="absolute right-3 top-3 rounded-[3px] bg-[#F7F2EB]/90 px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-[#1F1B17] opacity-0 backdrop-blur transition-opacity duration-300 group-hover:opacity-100">
                                View Spec
                              </span>
                            </div>
                            <div className="flex flex-1 flex-col gap-2 p-5 sm:p-6">
                              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#B8653F]">
                                {cat.queryCategory}
                              </p>
                              <h3 className="font-archivo text-xl font-semibold tracking-[-0.02em] text-[#1F1B17]">
                                {sub.name}
                              </h3>
                              <p className="text-sm leading-relaxed text-[#1F1B17]/70">
                                {sub.description}
                              </p>
                            </div>
                          </button>
                        </BlurRiseReveal>
                      ))}
                    </div>
                  </div>
                ) : cat.mainImage ? (
                  <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
                    <div className="space-y-5 lg:col-span-5">
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] tabular-nums text-[#B8653F]">
                        {cat.number} · Category
                      </p>
                      <h2
                        className="font-archivo font-bold text-[#1F1B17]"
                        style={{
                          fontSize: 'clamp(1.85rem, 3.4vw, 3rem)',
                          lineHeight: 1.02,
                          letterSpacing: '-0.03em',
                        }}
                      >
                        <ClipLineReveal>{cat.title}</ClipLineReveal>
                      </h2>
                      <BlurRiseReveal delay={80}>
                        <p className="text-[15.5px] leading-relaxed text-[#1F1B17]/75">
                          {cat.description}
                        </p>
                      </BlurRiseReveal>

                      {cat.id === 'acoustic' && (
                        <BlurRiseReveal delay={120}>
                          <div className="pt-1">
                            <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#1F1B17]/55">
                              100+ Customisable Felt Finishes
                            </p>
                            <div className="flex flex-wrap gap-2">
                              {acousticSampleSwatches.map((hex) => (
                                <span
                                  key={hex}
                                  aria-hidden="true"
                                  className="h-6 w-6 rounded-full border border-[#1F1B17]/15 transition-transform duration-300 hover:scale-125"
                                  style={{ backgroundColor: hex }}
                                />
                              ))}
                            </div>
                          </div>
                        </BlurRiseReveal>
                      )}

                      <div className="pt-1">
                        <SlidingCurtainButton
                          label="Request specification"
                          to={`/contact?subject=${encodeURIComponent(cat.queryCategory)}`}
                          tone="ink"
                        />
                      </div>
                    </div>
                    <div className="lg:col-span-7">
                      <ParallaxFrame
                        src={cat.mainImage.image}
                        alt={cat.mainImage.alt}
                        aspectClass="aspect-[16/10]"
                      />
                    </div>
                  </div>
                ) : null}
              </div>
            </section>
          );
        })}
      </main>

      {/* Product Specification Lightbox Modal */}
      {modalItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={modalItem.name}
          onClick={() => setModalItem(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1F1B17]/65 p-4 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl overflow-hidden rounded-[6px] bg-[#FBF8F3] shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setModalItem(null)}
              aria-label="Close product specification"
              className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#1F1B17] shadow transition-colors hover:bg-[#B8653F] hover:text-[#F7F2EB]"
            >
              <X size={18} />
            </button>

            <div className="grid grid-cols-1 sm:grid-cols-2">
              <div className="flex aspect-square items-center justify-center bg-[#EFE9DF]">
                <img
                  src={modalItem.image}
                  alt={modalItem.name}
                  className={
                    modalItem.isPhotoTile
                      ? 'h-full w-full object-cover'
                      : 'max-h-[80%] max-w-[80%] object-contain'
                  }
                />
              </div>

              <div className="flex flex-col justify-between p-6 sm:p-8">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#B8653F]">
                    {modalItem.category}
                  </p>
                  <h3 className="font-archivo mt-2 text-2xl font-bold tracking-[-0.03em] text-[#1F1B17]">
                    {modalItem.name}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-[#1F1B17]/75">
                    {modalItem.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-[#1F1B17]/12 pt-5">
                  <SlidingCurtainButton
                    label="Enquire for this fixture"
                    to={`/contact?subject=${encodeURIComponent(`${modalItem.category} — ${modalItem.name}`)}`}
                    tone="ink"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <LinneaFooter />
    </div>
  );
}
