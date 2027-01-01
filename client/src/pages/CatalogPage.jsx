import { useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Search,
  SlidersHorizontal,
  X,
  Phone,
  MessageCircle,
  ChevronDown,
  Check,
  Building2,
  RotateCcw
} from 'lucide-react';
import { fetchCatalog } from '../services/api.js';
import { useAsyncData, useDocumentTitle } from '../hooks/index.js';
import { useWhatsapp } from '../components/WhatsappProvider.jsx';
import ProductCard from '../components/ProductCard.jsx';

export default function CatalogPage() {
  useDocumentTitle('उत्पादने');
  const [searchParams, setSearchParams] = useSearchParams();
  const category = searchParams.get('category') || 'all';
  const brand = searchParams.get('brand') || 'all';
  const initialSearch = searchParams.get('search') || '';

  const [searchInput, setSearchInput] = useState(initialSearch);
  const [brandMenuOpen, setBrandMenuOpen] = useState(false);
  const [brandQuery, setBrandQuery] = useState('');
  const brandMenuRef = useRef(null);
  const brandSearchInputRef = useRef(null);

  useEffect(() => {
    setSearchInput(initialSearch);
  }, [initialSearch]);

  useEffect(() => {
    if (!brandMenuOpen) return undefined;
    const handleClickOutside = (event) => {
      if (brandMenuRef.current && !brandMenuRef.current.contains(event.target)) {
        setBrandMenuOpen(false);
      }
    };
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setBrandMenuOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    const focusTimer = setTimeout(() => brandSearchInputRef.current?.focus(), 0);
    return () => {
      clearTimeout(focusTimer);
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [brandMenuOpen]);

  const { data, loading, error } = useAsyncData(
    () => fetchCatalog({ category, brand, search: initialSearch }),
    [category, brand, initialSearch],
    {
      initialData: { products: [], categories: [], brands: [], total: 0 },
      errorMessage: 'उत्पादने लोड करताना अडचण आली.'
    }
  );

  function updateFilter(next) {
    const params = new URLSearchParams(searchParams);
    Object.entries(next).forEach(([key, value]) => {
      if (!value || value === 'all' || String(value).trim() === '') {
        params.delete(key);
      } else {
        params.set(key, String(value));
      }
    });
    setSearchParams(params);
  }

  function handleSearchSubmit(e) {
    e.preventDefault();
    updateFilter({ search: searchInput });
  }

  function clearAll() {
    setSearchInput('');
    setBrandQuery('');
    setBrandMenuOpen(false);
    setSearchParams({});
  }

  function handleSelectBrand(nextBrandId) {
    updateFilter({ brand: nextBrandId });
    setBrandMenuOpen(false);
    setBrandQuery('');
  }

  const { openWhatsappPicker } = useWhatsapp();
  const hasFilters = category !== 'all' || brand !== 'all' || initialSearch !== '';
  const whatsappMessage = 'नमस्कार मे. पार्थ कृषी केंद्र, मला उत्पादनांची उपलब्धता आणि वापर मार्गदर्शनाबाबत माहिती हवे आहे.';

  const totalBrandProducts = useMemo(
    () => data.brands.reduce((acc, b) => acc + (b.productCount || 0), 0),
    [data.brands]
  );

  const selectedBrandObj = useMemo(
    () => data.brands.find((b) => b.id === brand) || null,
    [data.brands, brand]
  );

  const filteredBrands = useMemo(() => {
    const q = brandQuery.trim().toLowerCase();
    const sorted = [...data.brands].sort((a, b) => (b.productCount || 0) - (a.productCount || 0));
    if (!q) return sorted;
    return sorted.filter((b) => b.name.toLowerCase().includes(q));
  }, [data.brands, brandQuery]);

  return (
    <div className="container-shell py-10 sm:py-12">
      {/* Page Heading */}
      <div className="flex flex-col justify-between gap-4 border-b border-harvest-border pb-6 md:flex-row md:items-end">
        <div>
          <span className="badge-mono">उत्पादन कॅटलॉग</span>
          <h1 className="mt-3 font-display text-3xl font-extrabold text-harvest-primary sm:text-4xl">
            कृषी उत्पादने व माहिती
          </h1>
          <p className="mt-1.5 text-sm text-harvest-muted">
            विभाग किंवा अधिकृत ब्रँडनुसार निवडा. पॅक साईज व वापराचा तक्ता पाहण्यासाठी कोणत्याही उत्पादनावर क्लिक करा.
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs text-harvest-muted">
          <span className="rounded-full border border-harvest-border bg-white px-3 py-1.5 font-mono font-semibold text-harvest-primary">
            एकूण उत्पादने: {data.total}
          </span>
        </div>
      </div>

      {/* Filters & Search Bar */}
      <div className="mt-6 rounded-2xl border border-harvest-border bg-white p-4 shadow-soft sm:p-5">
        {/* Top Toolbar: Search + Searchable Brand Dropdown */}
        <div className="grid gap-3 lg:grid-cols-12">
          <form onSubmit={handleSearchSubmit} className="flex gap-2 lg:col-span-8">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-harvest-muted" />
              <input
                type="text"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="उत्पादन, पीक किंवा ब्रँड शोधा (उदा. कांदा, 19:19:19, UPL, Bayer)..."
                className="w-full rounded-xl border border-harvest-border bg-harvest-surface py-2.5 pl-10 pr-9 text-sm text-harvest-ink placeholder:text-harvest-muted/70 focus:border-harvest-primary focus:bg-white focus:outline-none focus:ring-2 focus:ring-harvest-primary/20"
              />
              {searchInput && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchInput('');
                    if (initialSearch) updateFilter({ search: '' });
                  }}
                  aria-label="शोध रिकामा करा"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-harvest-muted hover:bg-harvest-border/40 hover:text-harvest-ink"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
            <button type="submit" className="btn-primary shrink-0 px-5 py-2.5">
              शोधा
            </button>
          </form>

          {/* Searchable Brand Combobox */}
          <div className="relative lg:col-span-4" ref={brandMenuRef}>
            <button
              type="button"
              onClick={() => setBrandMenuOpen((prev) => !prev)}
              aria-expanded={brandMenuOpen}
              className={`flex w-full items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-left text-sm transition ${
                brand !== 'all'
                  ? 'border-harvest-secondary bg-harvest-secondary/5 text-harvest-ink ring-1 ring-harvest-secondary/20'
                  : 'border-harvest-border bg-harvest-surface text-harvest-ink hover:border-harvest-primary/60'
              }`}
            >
              <span className="flex min-w-0 items-center gap-2">
                <Building2 className="h-4 w-4 shrink-0 text-harvest-secondary" />
                <span className="truncate font-medium">
                  {selectedBrandObj
                    ? `${selectedBrandObj.name} (${selectedBrandObj.productCount || 0})`
                    : `सर्व ब्रँड्स (${data.brands.length})`}
                </span>
              </span>
              <ChevronDown
                className={`h-4 w-4 shrink-0 text-harvest-muted transition-transform ${
                  brandMenuOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {brandMenuOpen && (
              <div className="absolute right-0 z-30 mt-2 w-full min-w-[260px] overflow-hidden rounded-xl border border-harvest-border bg-white shadow-xl">
                <div className="border-b border-harvest-border/80 bg-harvest-surface/60 p-2.5">
                  <div className="relative">
                    <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-harvest-muted" />
                    <input
                      ref={brandSearchInputRef}
                      type="text"
                      value={brandQuery}
                      onChange={(e) => setBrandQuery(e.target.value)}
                      placeholder="ब्रँडचे नाव शोधा..."
                      className="w-full rounded-lg border border-harvest-border bg-white py-1.5 pl-8 pr-7 text-xs text-harvest-ink placeholder:text-harvest-muted/70 focus:border-harvest-primary focus:outline-none"
                    />
                    {brandQuery && (
                      <button
                        type="button"
                        onClick={() => setBrandQuery('')}
                        className="absolute right-2 top-1/2 -translate-y-1/2 text-harvest-muted hover:text-harvest-ink"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    )}
                  </div>
                </div>

                <div className="max-h-64 overflow-y-auto p-1.5">
                  <button
                    type="button"
                    onClick={() => handleSelectBrand('all')}
                    className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-xs transition ${
                      brand === 'all'
                        ? 'bg-harvest-secondary/10 font-semibold text-harvest-secondary'
                        : 'text-harvest-ink hover:bg-harvest-surface'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      {brand === 'all' && <Check className="h-3.5 w-3.5" />}
                      <span>सर्व ब्रँड्स</span>
                    </span>
                    <span className="rounded-full bg-harvest-surface px-2 py-0.5 font-mono text-[11px] text-harvest-muted">
                      {totalBrandProducts}
                    </span>
                  </button>

                  {filteredBrands.length === 0 ? (
                    <p className="px-3 py-4 text-center text-xs text-harvest-muted">
                      "{brandQuery}" साठी ब्रँड आढळला नाही
                    </p>
                  ) : (
                    filteredBrands.map((b) => {
                      const isSelected = brand === b.id;
                      return (
                        <button
                          key={b.id}
                          type="button"
                          onClick={() => handleSelectBrand(b.id)}
                          className={`mt-0.5 flex w-full items-center justify-between rounded-lg px-3 py-2 text-xs transition ${
                            isSelected
                              ? 'bg-harvest-secondary/10 font-semibold text-harvest-secondary'
                              : 'text-harvest-ink hover:bg-harvest-surface'
                          }`}
                        >
                          <span className="flex min-w-0 items-center gap-2">
                            {isSelected && <Check className="h-3.5 w-3.5 shrink-0" />}
                            <span className="truncate">{b.name}</span>
                          </span>
                          {b.productCount ? (
                            <span className="ml-2 shrink-0 rounded-full bg-harvest-surface px-2 py-0.5 font-mono text-[11px] text-harvest-muted">
                              {b.productCount}
                            </span>
                          ) : null}
                        </button>
                      );
                    })
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-4 border-t border-harvest-border/70 pt-3.5">
          <div className="mb-2 flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-harvest-muted">
              <SlidersHorizontal className="h-3.5 w-3.5" />
              विभागानुसार निवडा
            </span>
            {hasFilters && (
              <button
                type="button"
                onClick={clearAll}
                className="inline-flex items-center gap-1.5 rounded-lg border border-harvest-border px-2.5 py-1 text-xs font-semibold text-harvest-muted transition hover:border-red-300 hover:bg-red-50 hover:text-red-700"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                रीसेट करा
              </button>
            )}
          </div>

          <div className="grid grid-cols-2 gap-1.5 rounded-xl border border-harvest-border/80 bg-harvest-surface/70 p-1.5 sm:grid-cols-3 lg:grid-cols-5">
            <button
              type="button"
              onClick={() => updateFilter({ category: 'all' })}
              className={`flex w-full items-center justify-center rounded-lg px-3 py-2 text-center text-xs font-semibold focus:outline-none focus-visible:ring-2 focus-visible:ring-harvest-primary/40 ${
                category === 'all'
                  ? 'bg-harvest-primary text-white shadow-sm hover:bg-harvest-primary hover:text-white focus:text-white'
                  : 'bg-white/70 text-harvest-ink hover:bg-white hover:text-harvest-primary'
              }`}
            >
              सर्व विभाग
            </button>
            {data.categories.map((cat) => (
              <button
                key={cat.slug}
                type="button"
                onClick={() => updateFilter({ category: cat.slug })}
                className={`flex w-full items-center justify-center rounded-lg px-3 py-2 text-center text-xs font-semibold focus:outline-none focus-visible:ring-2 focus-visible:ring-harvest-primary/40 ${
                  category === cat.slug
                    ? 'bg-harvest-primary text-white shadow-sm hover:bg-harvest-primary hover:text-white focus:text-white'
                    : 'bg-white/70 text-harvest-ink hover:bg-white hover:text-harvest-primary'
                }`}
              >
                <span className="truncate">{cat.titleMr}</span>
              </button>
            ))}
          </div>
        </div>

      </div>

      {/* Results */}
      {loading ? (
        <div className="py-20 text-center">
          <div className="mx-auto h-9 w-9 animate-spin rounded-full border-4 border-harvest-primary/20 border-t-harvest-primary" />
          <p className="mt-3 text-sm text-harvest-muted">उत्पादने शोधली जात आहेत...</p>
        </div>
      ) : error ? (
        <div className="card-harvest mt-8 p-8 text-center">
          <p className="font-semibold text-red-700">{error}</p>
        </div>
      ) : data.products.length === 0 ? (
        <div className="card-harvest mt-8 p-10 text-center">
          <p className="font-display text-xl font-bold text-harvest-primary">
            सध्या या फिल्टरसाठी कोणतेही उत्पादन आढळले नाही
          </p>
          <p className="mt-2 text-sm text-harvest-muted">
            दुकानात अनेक इतर उत्पादनेही उपलब्ध असतात. कृपया थेट कॉल किंवा WhatsApp वर चौकशी करा.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button type="button" onClick={clearAll} className="btn-outline">
              सर्व उत्पादने पहा
            </button>
            <a href="tel:+918999482665" className="btn-primary">
              <Phone className="h-4 w-4" />
              कॉल करा
            </a>
            <button
              type="button"
              onClick={() => openWhatsappPicker(whatsappMessage)}
              className="btn-secondary"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp
            </button>
          </div>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {data.products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}

      {/* Store Policy Strip */}
      <div className="mt-10 flex flex-col items-center justify-between gap-4 rounded-2xl border border-harvest-border bg-harvest-tint p-5 text-sm sm:flex-row">
        <p className="text-harvest-ink">
          <strong>महत्त्वाची सूचना:</strong> उपलब्धता व योग्य वापराच्या अचूक मार्गदर्शनासाठी कृपया थेट दुकानाशी संपर्क साधा.
        </p>
        <div className="flex shrink-0 gap-2">
          <a href="tel:+918999482665" className="btn-outline px-4 py-2 text-xs">
            <Phone className="h-3.5 w-3.5" />
            +91 89994 82665
          </a>
          <button
            type="button"
            onClick={() => openWhatsappPicker(whatsappMessage)}
            className="btn-primary px-4 py-2 text-xs"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            WhatsApp
          </button>
        </div>
      </div>
    </div>
  );
}
