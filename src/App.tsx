import { useEffect, useMemo, useState } from 'react';
import { BatchDetailModal } from './components/BatchDetailModal';
import { CatalogSection } from './components/CatalogSection';
import { HeroSection } from './components/HeroSection';
import { InquiriesLogSection } from './components/InquiriesLogSection';
import { ListBatchModal } from './components/ListBatchModal';
import { Navbar } from './components/Navbar';
import {
  DIVERTED_BASELINE_KG,
  INITIAL_BATCHES,
  INITIAL_INQUIRIES,
} from './data/initialData';
import {
  BatchCategory,
  BatchCondition,
  BatchInquiry,
  Language,
  MaterialBatch,
  SortOption,
} from './types';
import { sanitizeText } from './utils/sanitize';

const STORAGE_KEYS = {
  batches: 'combpack_batches_v1',
  inquiries: 'combpack_inquiries_v1',
  theme: 'combpack_theme_v1',
  lang: 'combpack_lang_v1',
};

function loadStoredBatches(): MaterialBatch[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.batches);
    if (!raw) return INITIAL_BATCHES;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed;
    }
  } catch {
    // fallback to seed batches
  }
  return INITIAL_BATCHES;
}

function loadStoredInquiries(): BatchInquiry[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.inquiries);
    if (!raw) return INITIAL_INQUIRIES;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed;
    }
  } catch {
    // fallback to seed inquiries
  }
  return INITIAL_INQUIRIES;
}

function loadInitialDarkMode(): boolean {
  try {
    const stored = localStorage.getItem(STORAGE_KEYS.theme);
    if (stored === 'dark') return true;
    if (stored === 'light') return false;
  } catch {
    // ignore storage errors
  }
  return false;
}

function loadInitialLanguage(): Language {
  try {
    const stored = localStorage.getItem(STORAGE_KEYS.lang);
    if (stored === 'ur' || stored === 'en') return stored;
  } catch {
    // ignore storage errors
  }
  return 'en';
}

export default function App() {
  const [darkMode, setDarkMode] = useState<boolean>(loadInitialDarkMode);
  const [language, setLanguage] = useState<Language>(loadInitialLanguage);
  const [batches, setBatches] = useState<MaterialBatch[]>(loadStoredBatches);
  const [inquiries, setInquiries] = useState<BatchInquiry[]>(loadStoredInquiries);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'All' | BatchCategory>('All');
  const [selectedCondition, setSelectedCondition] = useState<'All' | BatchCondition>('All');
  const [sortBy, setSortBy] = useState<SortOption>('savings-desc');

  const [activeBatch, setActiveBatch] = useState<MaterialBatch | null>(null);
  const [isListModalOpen, setIsListModalOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.lang, language);
    } catch {
      // ignore storage errors
    }
  }, [language]);

  // Sync dark mode class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(STORAGE_KEYS.theme, darkMode ? 'dark' : 'light');
    } catch {
      // ignore storage errors
    }
  }, [darkMode]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.batches, JSON.stringify(batches));
    } catch {
      // ignore storage errors
    }
  }, [batches]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.inquiries, JSON.stringify(inquiries));
    } catch {
      // ignore storage errors
    }
  }, [inquiries]);

  // Live hero metrics
  const { totalDivertedKg, avgSavingsPercent, activeBatchCount } = useMemo(() => {
    const batchWeightSum = batches.reduce((sum, b) => sum + b.weightKg, 0);
    const totalSavings = batches.reduce((sum, b) => sum + b.savingsPercent, 0);
    return {
      totalDivertedKg: DIVERTED_BASELINE_KG + batchWeightSum,
      avgSavingsPercent:
        batches.length > 0 ? Math.round(totalSavings / batches.length) : 0,
      activeBatchCount: batches.length,
    };
  }, [batches]);

  // Filtered and sorted catalog
  const filteredBatches = useMemo(() => {
    const cleanQuery = sanitizeText(searchQuery, 80).toLowerCase();

    const filtered = batches.filter((batch) => {
      if (selectedCategory !== 'All' && batch.category !== selectedCategory) {
        return false;
      }
      if (selectedCondition !== 'All' && batch.condition !== selectedCondition) {
        return false;
      }
      if (!cleanQuery) return true;

      const haystack = [
        batch.id,
        batch.title,
        batch.category,
        batch.condition,
        batch.pickupArea,
        batch.factoryName,
        batch.fluteSpec,
        `${batch.lengthIn}x${batch.widthIn}`,
        `${batch.lengthIn} x ${batch.widthIn}`,
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(cleanQuery);
    });

    return [...filtered].sort((a, b) => {
      switch (sortBy) {
        case 'savings-desc':
          return b.savingsPercent - a.savingsPercent;
        case 'price-asc':
          return a.pricePerKgPkr - b.pricePerKgPkr;
        case 'weight-desc':
          return b.weightKg - a.weightKg;
        case 'newest':
        default:
          return (
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
          );
      }
    });
  }, [batches, searchQuery, selectedCategory, selectedCondition, sortBy]);

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setSelectedCondition('All');
    setSortBy('savings-desc');
  };

  const handleBrowseClick = () => {
    const catalogEl = document.getElementById('catalog');
    catalogEl?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleAddBatch = (newBatch: MaterialBatch) => {
    setBatches((prev) => [newBatch, ...prev]);
    handleResetFilters();
    setTimeout(() => {
      document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
    }, 80);
  };

  const handleSubmitInquiry = (
    payload: Omit<BatchInquiry, 'id' | 'submittedAt' | 'status'>
  ) => {
    const newInquiry: BatchInquiry = {
      ...payload,
      id: `INQ-${Math.floor(8830 + Math.random() * 1100)}`,
      status: 'Pending Pickup',
      submittedAt: new Date().toISOString(),
    };
    setInquiries((prev) => [newInquiry, ...prev]);
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#17211C] transition-colors dark:bg-[#111613] dark:text-[#ECF1EE]">
      <Navbar
        darkMode={darkMode}
        onToggleDarkMode={() => setDarkMode((prev) => !prev)}
        language={language}
        onToggleLanguage={() =>
          setLanguage((prev) => (prev === 'en' ? 'ur' : 'en'))
        }
        onOpenListModal={() => setIsListModalOpen(true)}
        inquiryCount={inquiries.length}
      />

      <main>
        <HeroSection
          language={language}
          totalDivertedKg={totalDivertedKg}
          avgSavingsPercent={avgSavingsPercent}
          activeBatchCount={activeBatchCount}
          onBrowseClick={handleBrowseClick}
          onListClick={() => setIsListModalOpen(true)}
        />

        <CatalogSection
          batches={filteredBatches}
          totalCount={batches.length}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          selectedCondition={selectedCondition}
          onConditionChange={setSelectedCondition}
          sortBy={sortBy}
          onSortChange={setSortBy}
          onResetFilters={handleResetFilters}
          onSelectBatch={(batch) => setActiveBatch(batch)}
          onOpenListModal={() => setIsListModalOpen(true)}
        />

        <InquiriesLogSection inquiries={inquiries} />
      </main>

      <footer className="border-t border-[#E4E2DC] bg-[#FAF9F6] py-8 text-xs text-[#5E6A63] dark:border-[#252E28] dark:bg-[#111613] dark:text-[#98A89E]">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p className="font-medium text-[#1B3B2B] dark:text-[#D5E3DB]">
            Combpack Packages – Surplus &amp; Off-Cut Exchange (combpack.com) · Karachi, Pakistan
          </p>
          <p>
            Connecting carton mills with workshops &amp; e-commerce sellers · Direct pickup in PKR
          </p>
        </div>
      </footer>

      <BatchDetailModal
        batch={activeBatch}
        onClose={() => setActiveBatch(null)}
        onSubmitInquiry={handleSubmitInquiry}
      />

      <ListBatchModal
        isOpen={isListModalOpen}
        onClose={() => setIsListModalOpen(false)}
        onAddBatch={handleAddBatch}
      />
    </div>
  );
}
