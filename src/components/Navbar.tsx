import { Languages, Layers, Moon, Plus, Sun } from 'lucide-react';
import { COPY } from '../data/translations';
import { Language } from '../types';

interface NavbarProps {
  darkMode: boolean;
  onToggleDarkMode: () => void;
  language: Language;
  onToggleLanguage: () => void;
  onOpenListModal: () => void;
  inquiryCount: number;
}

export function Navbar({
  darkMode,
  onToggleDarkMode,
  language,
  onToggleLanguage,
  onOpenListModal,
  inquiryCount,
}: NavbarProps) {
  const t = COPY[language];

  return (
    <header className="sticky top-0 z-40 border-b border-[#E4E2DC] bg-[#FAF9F6]/95 backdrop-blur-md dark:border-[#252E28] dark:bg-[#111613]/95">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand logo & subtitle */}
        <a
          href="#top"
          className="flex min-w-0 items-center gap-2.5 rounded-lg py-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B3B2B] dark:focus-visible:outline-[#7AC49A]"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#1B3B2B] text-[#FAF9F6] dark:bg-[#2A5B42]">
            <Layers className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="flex min-w-0 flex-col">
            <span className="font-display truncate text-base font-bold tracking-tight text-[#1B3B2B] sm:text-lg dark:text-[#ECF1EE]">
              Combpack Packages
            </span>
            <span className="hidden truncate text-[11px] font-medium text-[#5E6A63] sm:block dark:text-[#98A89E]">
              Surplus &amp; Off-Cut Exchange · combpack.com
            </span>
          </span>
        </a>

        {/* Zone 2: Clean single-line text links (desktop) */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 text-sm font-medium text-[#46544C] md:flex dark:text-[#B4C2B9]"
        >
          <a
            href="#catalog"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-[#1B3B2B] hover:underline hover:underline-offset-4 dark:hover:text-white"
          >
            {t.navCatalog}
          </a>
          <a
            href="#how-pricing-works"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-[#1B3B2B] hover:underline hover:underline-offset-4 dark:hover:text-white"
          >
            {t.navPricing}
          </a>
          <a
            href="#inquiries"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-[#1B3B2B] hover:underline hover:underline-offset-4 dark:hover:text-white"
          >
            {t.navInquiries} ({inquiryCount})
          </a>
        </nav>

        {/* Zone 3: Language toggle (EN/اردو), Dark mode toggle, and Primary CTA */}
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={onToggleLanguage}
            aria-label={
              language === 'en' ? 'Switch interface to Urdu' : 'Switch interface to English'
            }
            className="inline-flex min-h-[44px] items-center justify-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border border-[#DCD9D0] bg-white px-2.5 text-xs font-semibold text-[#1B3B2B] transition-colors hover:bg-[#F1EFE9] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B3B2B] sm:px-3 dark:border-[#2C3730] dark:bg-[#19201C] dark:text-[#DCE8E0] dark:hover:bg-[#222B26]"
          >
            <Languages className="h-4 w-4 text-[#C87D32] dark:text-[#E5994B]" aria-hidden="true" />
            <span>{language === 'en' ? 'اردو' : 'EN'}</span>
          </button>

          <button
            type="button"
            onClick={onToggleDarkMode}
            aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            title={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            className="flex h-11 w-11 items-center justify-center rounded-lg border border-[#DCD9D0] bg-white text-[#1B3B2B] transition-colors hover:bg-[#F1EFE9] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B3B2B] dark:border-[#2C3730] dark:bg-[#19201C] dark:text-[#DCE8E0] dark:hover:bg-[#222B26]"
          >
            {darkMode ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={onOpenListModal}
            className="inline-flex min-h-[44px] items-center justify-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg bg-[#1B3B2B] px-3 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#142D21] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C87D32] sm:px-4 sm:text-sm dark:bg-[#2A5B42] dark:hover:bg-[#336E50]"
          >
            <Plus className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{t.listOffCuts}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
