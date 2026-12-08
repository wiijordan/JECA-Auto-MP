import { useEffect, useState } from 'react';
import { AutoPartsPage } from './components/AutoPartsPage';
import { Footer } from './components/Footer';
import { HomePage } from './components/HomePage';
import { InquiryModal } from './components/InquiryModal';
import { MotorcyclesPage } from './components/MotorcyclesPage';
import { Navbar } from './components/Navbar';
import { UsedCarsPage } from './components/UsedCarsPage';
import { TRANSLATIONS } from './i18n/translations';
import { InquiryContext, Language, PageRoute } from './types';

function resolveInitialRoute(): PageRoute {
  const hash = window.location.hash.replace('#', '');
  if (hash === 'used-cars' || hash === 'auto-parts' || hash === 'motorcycles') {
    return hash;
  }
  return 'home';
}

const LANG_OPTIONS: { code: Language; label: string }[] = [
  { code: 'es', label: 'ES' },
  { code: 'pt', label: 'PT' },
  { code: 'zh', label: '中文' },
  { code: 'en', label: 'EN' },
];

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>(resolveInitialRoute);
  const [language, setLanguage] = useState<Language>('es');
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [inquiryContext, setInquiryContext] = useState<InquiryContext | null>(null);

  const copy = TRANSLATIONS[language];

  useEffect(() => {
    const langTagMap: Record<Language, string> = {
      es: 'es',
      pt: 'pt-BR',
      zh: 'zh-CN',
      en: 'en',
    };
    document.documentElement.lang = langTagMap[language];
  }, [language]);

  useEffect(() => {
    const onHashChange = () => {
      setCurrentPage(resolveInitialRoute());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = (page: PageRoute) => {
    setCurrentPage(page);
    window.location.hash = page === 'home' ? '' : page;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenInquiry = (context?: InquiryContext) => {
    setInquiryContext(context ?? null);
    setInquiryOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#09090B] text-zinc-100">
      <Navbar
        currentPage={currentPage}
        onNavigate={handleNavigate}
        onOpenInquiry={() => handleOpenInquiry()}
        copy={copy.nav}
      />

      <div className="w-full bg-[#09090B] border-b border-zinc-800/70">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 h-9 flex items-center justify-between text-xs text-zinc-400">
          <span className="truncate">
            {language === 'zh'
              ? 'JECA AUTO · 拉美及全球汽车贸易服务平台'
              : language === 'es'
                ? 'JECA AUTO · Comercio Automotriz Global y América Latina'
                : language === 'en'
                  ? 'JECA AUTO · Latin America & Global Trade Desk'
                  : 'JECA AUTO · Comércio Automotivo Global & América Latina'}
          </span>
          <div className="flex items-center gap-1 shrink-0" role="group" aria-label="Language Selector">
            {LANG_OPTIONS.map((opt) => (
              <button
                key={opt.code}
                type="button"
                onClick={() => setLanguage(opt.code)}
                className={`px-2 py-0.5 rounded text-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  language === opt.code
                    ? 'bg-zinc-200 text-zinc-950 font-semibold'
                    : 'text-zinc-400 hover:text-zinc-100'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="flex-1">
        {currentPage === 'home' && (
          <HomePage
            onNavigate={handleNavigate}
            onOpenInquiry={handleOpenInquiry}
            copy={copy}
          />
        )}
        {currentPage === 'used-cars' && (
          <UsedCarsPage
            language={language}
            copy={copy.usedCars}
            onOpenInquiry={handleOpenInquiry}
          />
        )}
        {currentPage === 'auto-parts' && (
          <AutoPartsPage copy={copy.autoParts} onOpenInquiry={handleOpenInquiry} />
        )}
        {currentPage === 'motorcycles' && (
          <MotorcyclesPage copy={copy.motorcycles} onOpenInquiry={handleOpenInquiry} />
        )}
      </div>

      <Footer
        language={language}
        onChangeLanguage={setLanguage}
        onNavigate={handleNavigate}
        copy={copy.footer}
        navCopy={copy.nav}
      />

      <InquiryModal
        isOpen={inquiryOpen}
        context={inquiryContext}
        onClose={() => setInquiryOpen(false)}
        copy={copy.inquiry}
      />
    </div>
  );
}
