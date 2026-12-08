import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { SITE_ASSETS } from '../data/catalogData';
import { TranslationContent } from '../i18n/translations';
import { InquiryContext, PageRoute } from '../types';

interface HomePageProps {
  onNavigate: (page: PageRoute) => void;
  onOpenInquiry: (context?: InquiryContext) => void;
  copy: TranslationContent;
}

export function HomePage({
  onNavigate,
  onOpenInquiry,
  copy,
}: HomePageProps) {
  return (
    <main className="w-full">
      {/* Vertical Stacked Panoramic Hero Sections */}
      <section className="relative w-full bg-black border-b border-zinc-800/80 flex flex-col">
        {/* Hero Panel 1 (a): Vehicle driving toward distant mountains in morning sunrise — text fused on left */}
        <div className="relative w-full min-h-[500px] sm:min-h-[580px] lg:min-h-[680px] overflow-hidden border-b border-zinc-800/80 group flex items-center">
          <img
            src={SITE_ASSETS.heroLeft}
            alt={copy.hero.leftTitle}
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.02]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-black/10" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/30" />

          <div className="relative z-10 w-full max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 py-16">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col items-start max-w-xl"
            >
              <p className="text-xs font-mono tracking-widest text-zinc-300 mb-3">
                {copy.hero.leftEyebrow}
              </p>
              <h1 className="font-display text-3xl sm:text-4xl lg:text-[3.25rem] font-semibold tracking-tight text-white leading-[1.1] [text-wrap:balance] mb-4">
                {copy.hero.leftTitle}
              </h1>
              <p className="text-sm sm:text-base text-zinc-200/90 leading-relaxed mb-7 max-w-lg">
                {copy.hero.leftBody}
              </p>
              <button
                type="button"
                onClick={() => onNavigate('used-cars')}
                className="inline-flex items-center gap-2.5 px-6 py-3 rounded-md bg-zinc-100 hover:bg-white text-zinc-950 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-300"
              >
                <span>{copy.hero.leftCta}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </motion.div>
          </div>
        </div>

        {/* Hero Panel 2 (b): Latin American partner beside vehicle at mountain summit sunrise — text fused on right */}
        <div className="relative w-full min-h-[500px] sm:min-h-[580px] lg:min-h-[680px] overflow-hidden group flex items-center">
          <img
            src={SITE_ASSETS.heroRight}
            alt={copy.hero.rightTitle}
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.02]"
          />
          <div className="absolute inset-0 bg-gradient-to-l from-black/90 via-black/60 to-black/10" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/30" />

          <div className="relative z-10 w-full max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 py-16 flex justify-end">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col items-end text-right max-w-xl"
            >
              <p className="text-xs font-mono tracking-widest text-zinc-300 mb-3">
                {copy.hero.rightEyebrow}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[3rem] font-semibold tracking-tight text-white leading-[1.12] [text-wrap:balance] mb-4">
                {copy.hero.rightTitle}
              </h2>
              <p className="text-sm sm:text-base text-zinc-200/90 leading-relaxed mb-7 max-w-lg">
                {copy.hero.rightBody}
              </p>
              <button
                type="button"
                onClick={() =>
                  onOpenInquiry({
                    subject: copy.hero.rightCta,
                    category: 'general',
                  })
                }
                className="inline-flex items-center gap-2.5 px-6 py-3 rounded-md border border-zinc-300/70 bg-black/50 hover:bg-zinc-900 text-zinc-100 text-sm font-medium backdrop-blur-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-300"
              >
                <span>{copy.hero.rightCta}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Business Modules (3 Pillars) */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-8 py-20 lg:py-24">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-mono tracking-widest text-zinc-400 mb-2">
            {copy.pillars.sectionEyebrow}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-zinc-100 [text-wrap:balance] mb-4">
            {copy.pillars.sectionTitle}
          </h2>
          <p className="text-base text-zinc-400 leading-relaxed">
            {copy.pillars.sectionSubtitle}
          </p>
        </div>

        <div className="space-y-6">
          {/* Pillar 1: Used Cars (Featured Full-Width Asymmetric Card) */}
          <article
            onClick={() => onNavigate('used-cars')}
            className="group relative grid grid-cols-1 lg:grid-cols-12 items-stretch rounded-xl overflow-hidden bg-[#121215] border border-zinc-800/80 hover:border-zinc-600/80 transition-colors cursor-pointer"
          >
            <div className="lg:col-span-7 relative aspect-[16/10] lg:aspect-auto lg:min-h-[380px] overflow-hidden bg-zinc-950">
              <img
                src={SITE_ASSETS.usedCarCity}
                alt={copy.pillars.items.usedCars.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-[#121215]/70" />
            </div>

            <div className="lg:col-span-5 p-6 sm:p-10 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between text-xs font-mono text-zinc-400">
                  <span>{copy.pillars.items.usedCars.index}</span>
                  <span>{copy.pillars.items.usedCars.highlight}</span>
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-100">
                  {copy.pillars.items.usedCars.title}
                </h3>
                <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
                  {copy.pillars.items.usedCars.subtitle}
                </p>
              </div>

              <div className="pt-4 border-t border-zinc-800/80 flex items-center justify-between">
                <span className="text-sm font-medium text-zinc-100 group-hover:text-white transition-colors">
                  {copy.pillars.exploreCta}
                </span>
                <ArrowRight className="w-4 h-4 text-zinc-300 transition-transform duration-200 group-hover:translate-x-1" />
              </div>
            </div>
          </article>

          {/* Pillars 2 & 3 Side-by-Side */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Pillar 2: Auto Parts & Accessories */}
            <article
              onClick={() => onNavigate('auto-parts')}
              className="group flex flex-col rounded-xl overflow-hidden bg-[#121215] border border-zinc-800/80 hover:border-zinc-600/80 transition-colors cursor-pointer"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-zinc-950 border-b border-zinc-800/70">
                <img
                  src={SITE_ASSETS.autoParts}
                  alt={copy.pillars.items.autoParts.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
              </div>
              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between gap-6">
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs font-mono text-zinc-400">
                    <span>{copy.pillars.items.autoParts.index}</span>
                    <span>{copy.pillars.items.autoParts.highlight}</span>
                  </div>
                  <h3 className="font-display text-2xl font-semibold tracking-tight text-zinc-100">
                    {copy.pillars.items.autoParts.title}
                  </h3>
                  <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
                    {copy.pillars.items.autoParts.subtitle}
                  </p>
                </div>
                <div className="pt-4 border-t border-zinc-800/80 flex items-center justify-between">
                  <span className="text-sm font-medium text-zinc-100">{copy.pillars.exploreCta}</span>
                  <ArrowRight className="w-4 h-4 text-zinc-300 transition-transform duration-200 group-hover:translate-x-1" />
                </div>
              </div>
            </article>

            {/* Pillar 3: Motorcycles */}
            <article
              onClick={() => onNavigate('motorcycles')}
              className="group flex flex-col rounded-xl overflow-hidden bg-[#121215] border border-zinc-800/80 hover:border-zinc-600/80 transition-colors cursor-pointer"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-zinc-950 border-b border-zinc-800/70">
                <img
                  src={SITE_ASSETS.motorcycles}
                  alt={copy.pillars.items.motorcycles.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
              </div>
              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between gap-6">
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs font-mono text-zinc-400">
                    <span>{copy.pillars.items.motorcycles.index}</span>
                    <span>{copy.pillars.items.motorcycles.highlight}</span>
                  </div>
                  <h3 className="font-display text-2xl font-semibold tracking-tight text-zinc-100">
                    {copy.pillars.items.motorcycles.title}
                  </h3>
                  <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
                    {copy.pillars.items.motorcycles.subtitle}
                  </p>
                </div>
                <div className="pt-4 border-t border-zinc-800/80 flex items-center justify-between">
                  <span className="text-sm font-medium text-zinc-100">{copy.pillars.exploreCta}</span>
                  <ArrowRight className="w-4 h-4 text-zinc-300 transition-transform duration-200 group-hover:translate-x-1" />
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>
    </main>
  );
}
