import { ArrowRight, RotateCcw } from 'lucide-react';
import { useMemo, useState } from 'react';
import { AUTO_PART_CATEGORIES, SITE_ASSETS } from '../data/catalogData';
import { TranslationContent } from '../i18n/translations';
import { InquiryContext, PartCategoryId, PartGradeTier } from '../types';
import { PartTechnicalSvg } from './PartTechnicalSvg';

interface AutoPartsPageProps {
  copy: TranslationContent['autoParts'];
  onOpenInquiry: (context: InquiryContext) => void;
}

export function AutoPartsPage({ copy, onOpenInquiry }: AutoPartsPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<PartCategoryId | 'all'>('all');
  const [selectedGrade, setSelectedGrade] = useState<PartGradeTier | 'all'>('all');

  const filteredCategories = useMemo(() => {
    return AUTO_PART_CATEGORIES.filter((item) => {
      const matchCat = selectedCategory === 'all' || item.id === selectedCategory;
      const matchGrade = selectedGrade === 'all' || item.grade === selectedGrade;
      return matchCat && matchGrade;
    });
  }, [selectedCategory, selectedGrade]);

  const categoryIds: PartCategoryId[] = ['filters', 'ignition', 'chassis', 'wipers', 'brakes'];
  const gradeTiers: PartGradeTier[] = ['OEM', 'OES', 'Aftermarket'];

  return (
    <main className="max-w-[1440px] mx-auto px-4 sm:px-8 py-12 lg:py-16 space-y-14">
      {/* Header & Core Selling Points */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-7 flex flex-col justify-between gap-8">
          <div className="space-y-4">
            <p className="text-xs font-mono tracking-widest text-zinc-400">{copy.eyebrow}</p>
            <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-zinc-100 [text-wrap:balance]">
              {copy.title}
            </h1>
            <p className="text-base text-zinc-400 leading-relaxed max-w-2xl">{copy.subtitle}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-4 border-t border-zinc-800/80">
            {copy.sellingPoints.map((point) => (
              <div key={point.index} className="space-y-2">
                <span className="block text-xs font-mono text-zinc-500">{point.index}</span>
                <h2 className="font-display text-base font-semibold text-zinc-100">
                  {point.title}
                </h2>
                <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">{point.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 relative rounded-xl overflow-hidden border border-zinc-800/80 bg-[#121215] min-h-[280px] lg:h-full">
          <img
            src={SITE_ASSETS.autoParts}
            alt={copy.title}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
        </div>
      </section>

      {/* Category & Grade Filter Toolbar */}
      <section className="rounded-xl bg-[#121215] border border-zinc-800/80 p-5 sm:p-6 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          {/* Category Filter */}
          <div className="space-y-2">
            <span className="block text-xs font-mono text-zinc-400">
              {copy.filters.categoryLabel}
            </span>
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => setSelectedCategory('all')}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedCategory === 'all'
                    ? 'bg-zinc-100 text-zinc-950'
                    : 'bg-zinc-900 text-zinc-400 hover:text-zinc-100 border border-zinc-800'
                }`}
              >
                {copy.filters.allCategories}
              </button>
              {categoryIds.map((catId) => (
                <button
                  key={catId}
                  type="button"
                  onClick={() => setSelectedCategory(catId)}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    selectedCategory === catId
                      ? 'bg-zinc-100 text-zinc-950'
                      : 'bg-zinc-900 text-zinc-400 hover:text-zinc-100 border border-zinc-800'
                  }`}
                >
                  {copy.categories[catId].title}
                </button>
              ))}
            </div>
          </div>

          {/* Grade Filter */}
          <div className="space-y-2">
            <span className="block text-xs font-mono text-zinc-400">
              {copy.filters.gradeLabel}
            </span>
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => setSelectedGrade('all')}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedGrade === 'all'
                    ? 'bg-zinc-100 text-zinc-950'
                    : 'bg-zinc-900 text-zinc-400 hover:text-zinc-100 border border-zinc-800'
                }`}
              >
                {copy.filters.allGrades}
              </button>
              {gradeTiers.map((tier) => (
                <button
                  key={tier}
                  type="button"
                  onClick={() => setSelectedGrade(tier)}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    selectedGrade === tier
                      ? 'bg-zinc-100 text-zinc-950'
                      : 'bg-zinc-900 text-zinc-400 hover:text-zinc-100 border border-zinc-800'
                  }`}
                >
                  {copy.grades[tier]}
                </button>
              ))}
              {(selectedCategory !== 'all' || selectedGrade !== 'all') && (
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory('all');
                    setSelectedGrade('all');
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs text-zinc-400 hover:text-zinc-100 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>{copy.filters.reset}</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 5 Core Auto Parts Visual Category Cards (SKUs intentionally left empty per spec) */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCategories.map((item) => {
          const catCopy = copy.categories[item.id];
          return (
            <article
              key={item.id}
              className="flex flex-col rounded-xl overflow-hidden bg-[#121215] border border-zinc-800/80 hover:border-zinc-600/80 transition-colors"
            >
              <div className="relative">
                <PartTechnicalSvg category={item.id} />
                <span className="absolute top-3 right-3 px-2.5 py-1 rounded bg-black/80 border border-zinc-700/80 font-mono text-[11px] font-medium text-zinc-200">
                  {copy.grades[item.grade]}
                </span>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                <div className="space-y-2">
                  <h3 className="font-display text-xl font-semibold text-zinc-100">
                    {catCopy.title}
                  </h3>
                  <p className="text-sm text-zinc-400 leading-relaxed">{catCopy.subtitle}</p>
                </div>

                <div className="pt-4 border-t border-zinc-800/80 space-y-3">
                  <p className="text-xs text-zinc-500">{copy.emptySlotNote}</p>
                  <button
                    type="button"
                    onClick={() =>
                      onOpenInquiry({
                        subject: `${catCopy.title} (${copy.grades[item.grade]})`,
                        category: 'auto-parts',
                      })
                    }
                    className="w-full inline-flex items-center justify-between px-4 py-2.5 rounded-md bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-xs font-medium text-zinc-100 transition-colors cursor-pointer"
                  >
                    <span>{copy.requestCatalogBtn}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </section>
    </main>
  );
}
