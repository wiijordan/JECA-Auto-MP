import { Mail, Phone } from 'lucide-react';
import { TranslationContent } from '../i18n/translations';
import { Language, PageRoute } from '../types';

interface FooterProps {
  language: Language;
  onChangeLanguage: (lang: Language) => void;
  onNavigate: (page: PageRoute) => void;
  copy: TranslationContent['footer'];
  navCopy: TranslationContent['nav'];
}

const LANGUAGE_LABELS: { code: Language; label: string }[] = [
  { code: 'es', label: 'Español' },
  { code: 'pt', label: 'Português' },
  { code: 'zh', label: '中文' },
  { code: 'en', label: 'English' },
];

export function Footer({ language, onChangeLanguage, onNavigate, copy, navCopy }: FooterProps) {
  return (
    <footer className="bg-[#050507] border-t border-zinc-800/80 text-zinc-400">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-zinc-800/70">
          {/* Brand Summary */}
          <div className="space-y-4">
            <span className="block font-display text-base font-semibold tracking-tight text-zinc-100">
              JECA AUTO
            </span>
            <p className="text-sm leading-relaxed text-zinc-400 max-w-xs">{copy.tagline}</p>
          </div>

          {/* Navigation */}
          <div className="space-y-3">
            <h3 className="text-xs font-semibold tracking-wider text-zinc-200">
              {copy.navigationHeading}
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('used-cars')}
                  className="hover:text-zinc-100 transition-colors cursor-pointer"
                >
                  {navCopy.usedCars}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('auto-parts')}
                  className="hover:text-zinc-100 transition-colors cursor-pointer"
                >
                  {navCopy.autoParts}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('motorcycles')}
                  className="hover:text-zinc-100 transition-colors cursor-pointer"
                >
                  {navCopy.motorcycles}
                </button>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-3">
            <h3 className="text-xs font-semibold tracking-wider text-zinc-200">
              {copy.contactHeading}
            </h3>
            <div className="space-y-2.5 text-sm">
              <a
                href="mailto:General@jecaauto.com"
                className="flex items-center gap-2.5 text-zinc-300 hover:text-white transition-colors"
              >
                <Mail className="w-4 h-4 text-zinc-500 shrink-0" />
                <span className="font-mono text-xs sm:text-sm">General@jecaauto.com</span>
              </a>
              <a
                href="tel:+8613371970280"
                className="flex items-center gap-2.5 text-zinc-300 hover:text-white transition-colors"
              >
                <Phone className="w-4 h-4 text-zinc-500 shrink-0" />
                <span className="font-mono tabular-nums text-xs sm:text-sm">+86 133 7197 0280</span>
              </a>
            </div>
          </div>

          {/* Social & Language */}
          <div className="space-y-5">
            <div className="space-y-2.5">
              <h3 className="text-xs font-semibold tracking-wider text-zinc-200">
                {copy.socialHeading}
              </h3>
              <div className="flex flex-col gap-1.5 text-sm">
                <a
                  href="https://www.facebook.com/profile.php?id=61597828335341&sk=about"
                  target="_blank"
                  rel="noreferrer"
                  className="text-zinc-300 hover:text-white transition-colors"
                >
                  Facebook: @Jecaauto
                </a>
                <a
                  href="https://www.instagram.com/Jecaauto"
                  target="_blank"
                  rel="noreferrer"
                  className="text-zinc-300 hover:text-white transition-colors"
                >
                  Instagram: @Jecaauto
                </a>
              </div>
            </div>

            <div className="space-y-2">
              <h3 className="text-xs font-semibold tracking-wider text-zinc-200">
                {copy.languageHeading}
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {LANGUAGE_LABELS.map((item) => (
                  <button
                    key={item.code}
                    type="button"
                    onClick={() => onChangeLanguage(item.code)}
                    className={`px-2.5 py-1 text-xs rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      language === item.code
                        ? 'bg-zinc-200 text-zinc-950 font-semibold'
                        : 'bg-zinc-900 text-zinc-400 hover:text-zinc-200 border border-zinc-800'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-zinc-500">
          <p>{copy.copyright}</p>
          <p className="font-mono">Latin America · Asia Supply Chain</p>
        </div>
      </div>
    </footer>
  );
}
