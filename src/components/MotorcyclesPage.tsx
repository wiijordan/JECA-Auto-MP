import { ArrowRight } from 'lucide-react';
import { useEffect, useState } from 'react';
import { SITE_ASSETS } from '../data/catalogData';
import { TranslationContent } from '../i18n/translations';
import { InquiryContext } from '../types';

interface MotorcyclesPageProps {
  copy: TranslationContent['motorcycles'];
  onOpenInquiry: (context: InquiryContext) => void;
}

export function MotorcyclesPage({ copy, onOpenInquiry }: MotorcyclesPageProps) {
  const [selectedSegment, setSelectedSegment] = useState(copy.configurator.segments[0]);
  const [selectedSupplyMode, setSelectedSupplyMode] = useState(copy.configurator.supplyModes[0]);

  useEffect(() => {
    setSelectedSegment(copy.configurator.segments[0]);
    setSelectedSupplyMode(copy.configurator.supplyModes[0]);
  }, [copy.configurator.segments, copy.configurator.supplyModes]);

  return (
    <main className="max-w-[1440px] mx-auto px-4 sm:px-8 py-12 lg:py-16 space-y-14">
      {/* Hero Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-between gap-8">
          <div className="space-y-4">
            <p className="text-xs font-mono tracking-widest text-zinc-400">{copy.eyebrow}</p>
            <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-zinc-100 [text-wrap:balance]">
              {copy.title}
            </h1>
            <p className="text-base text-zinc-400 leading-relaxed">{copy.subtitle}</p>
          </div>

          <div className="space-y-6 pt-6 border-t border-zinc-800/80">
            {copy.sellingPoints.map((point) => (
              <div key={point.index} className="space-y-1.5">
                <div className="flex items-center gap-3">
                  <span className="text-xs font-mono text-zinc-500">{point.index}</span>
                  <h2 className="font-display text-xl font-semibold text-zinc-100">
                    {point.title}
                  </h2>
                </div>
                <p className="text-sm text-zinc-400 leading-relaxed pl-8">{point.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-6 relative rounded-xl overflow-hidden border border-zinc-800/80 bg-[#121215] min-h-[340px] lg:h-full">
          <img
            src={SITE_ASSETS.motorcycles}
            alt={copy.title}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
        </div>
      </section>

      {/* Interactive Sourcing Configurator */}
      <section className="rounded-xl bg-[#121215] border border-zinc-800/80 p-6 sm:p-10">
        <div className="max-w-3xl space-y-8">
          <div className="space-y-2">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-zinc-100">
              {copy.configurator.title}
            </h2>
            <p className="text-sm text-zinc-400">{copy.configurator.subtitle}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-3">
              <span className="block text-xs font-mono text-zinc-400">
                {copy.configurator.segmentLabel}
              </span>
              <div className="flex flex-col gap-2">
                {copy.configurator.segments.map((segment) => (
                  <button
                    key={segment}
                    type="button"
                    onClick={() => setSelectedSegment(segment)}
                    className={`w-full text-left px-4 py-3 rounded-md text-sm font-medium border transition-colors cursor-pointer ${
                      selectedSegment === segment
                        ? 'bg-zinc-100 text-zinc-950 border-zinc-100'
                        : 'bg-zinc-950 text-zinc-300 border-zinc-800 hover:border-zinc-700'
                    }`}
                  >
                    {segment}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <span className="block text-xs font-mono text-zinc-400">
                {copy.configurator.supplyModeLabel}
              </span>
              <div className="flex flex-col gap-2">
                {copy.configurator.supplyModes.map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setSelectedSupplyMode(mode)}
                    className={`w-full text-left px-4 py-3 rounded-md text-sm font-medium border transition-colors cursor-pointer ${
                      selectedSupplyMode === mode
                        ? 'bg-zinc-100 text-zinc-950 border-zinc-100'
                        : 'bg-zinc-950 text-zinc-300 border-zinc-800 hover:border-zinc-700'
                    }`}
                  >
                    {mode}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-zinc-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="text-sm text-zinc-300">
              <span>{selectedSegment}</span>
              <span className="mx-2 text-zinc-600" aria-hidden="true">
                ·
              </span>
              <span className="text-zinc-400">{selectedSupplyMode}</span>
            </div>
            <button
              type="button"
              onClick={() =>
                onOpenInquiry({
                  subject: `Motocicletas — ${selectedSegment} (${selectedSupplyMode})`,
                  category: 'motorcycles',
                })
              }
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-md bg-zinc-100 hover:bg-white text-zinc-950 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>{copy.configurator.cta}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
