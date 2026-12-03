import React from 'react';
import { useSearchParams } from 'react-router-dom';
import { companyInfo } from '../data/ambilux';
import {
  BlurRiseReveal,
  ClipLineReveal,
  ParallaxFrame,
  ScrollReadingBar,
  SectionKicker,
} from '../components/linnea/MotionPrimitives';
import { LinneaHeader } from '../components/linnea/LinneaHeader';
import { EnquiryForm } from '../components/linnea/EnquiryForm';
import { LinneaFooter } from '../components/linnea/LinneaFooter';

export function ContactPage() {
  const [searchParams] = useSearchParams();
  const initialSubject = searchParams.get('subject') ?? '';

  return (
    <div className="min-h-screen bg-[#FBF8F3] font-inter-tight text-[#1F1B17]">
      <ScrollReadingBar />
      <LinneaHeader />

      <main>
        <section className="mx-auto max-w-[1600px] px-4 pt-28 pb-10 sm:px-9 sm:pt-36 sm:pb-12">
          <BlurRiseReveal>
            <SectionKicker num="06" text="Get In Touch" />
          </BlurRiseReveal>
          <h1
            className="font-archivo mt-5 max-w-4xl font-bold text-[#1F1B17]"
            style={{
              fontSize: 'clamp(2.1rem, 5.2vw, 4.9rem)',
              lineHeight: 0.96,
              letterSpacing: '-0.04em',
            }}
          >
            <ClipLineReveal>Discuss architectural</ClipLineReveal>
            <ClipLineReveal delay={80} className="text-[#1F1B17]/35">
              lighting with AMBILUX.
            </ClipLineReveal>
          </h1>
        </section>

        <section className="border-t border-[#1F1B17]/12 bg-[#EFE9DF]">
          <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-10 px-4 py-14 sm:px-9 sm:py-20 lg:grid-cols-12 lg:gap-12">
            <div className="space-y-6 lg:col-span-5">
              <ParallaxFrame
                src="/assets/unique/contact-studio.webp"
                alt="Ambient Works Mumbai consultation studio"
                aspectClass="aspect-[16/10]"
                eager
              />

              <BlurRiseReveal delay={80}>
                <div className="space-y-4 rounded-[4px] bg-[#FBF8F3] p-6 sm:p-7">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#B8653F]">
                    {companyInfo.legalName} · {companyInfo.leader}
                  </p>
                  <p className="text-sm leading-relaxed text-[#1F1B17]/80">
                    {companyInfo.address}
                  </p>
                  <div className="space-y-1.5 border-t border-[#1F1B17]/12 pt-4 text-sm">
                    <p>
                      <span className="text-[#1F1B17]/55">Phone: </span>
                      <a
                        href={companyInfo.phoneHref}
                        className="font-medium transition-colors hover:text-[#B8653F]"
                      >
                        {companyInfo.phone}
                      </a>
                    </p>
                    <p>
                      <span className="text-[#1F1B17]/55">Email: </span>
                      <a
                        href={companyInfo.emailHref}
                        className="font-medium transition-colors hover:text-[#B8653F]"
                      >
                        {companyInfo.email}
                      </a>
                    </p>
                    <p>
                      <span className="text-[#1F1B17]/55">GSTIN: </span>
                      <span className="font-medium tabular-nums">{companyInfo.gstNo}</span>
                    </p>
                  </div>
                </div>
              </BlurRiseReveal>
            </div>

            <div className="rounded-[4px] bg-[#FBF8F3] p-5 shadow-sm ring-1 ring-[#1F1B17]/8 sm:p-10 lg:col-span-7">
              <BlurRiseReveal delay={100}>
                <EnquiryForm defaultSubject={initialSubject} />
              </BlurRiseReveal>
            </div>
          </div>
        </section>
      </main>

      <LinneaFooter />
    </div>
  );
}
