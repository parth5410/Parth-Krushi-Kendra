import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, X, Phone, MessageCircle } from 'lucide-react';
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

  useEffect(() => {
    setSearchInput(initialSearch);
  }, [initialSearch]);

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
    setSearchParams({});
  }

  const { openWhatsappPicker } = useWhatsapp();
  const hasFilters = category !== 'all' || brand !== 'all' || initialSearch !== '';
  const whatsappMessage = 'नमस्कार मे. पार्थ कृषी केंद्र, मला उत्पादनांची उपलब्धता आणि वापर मार्गदर्शनाबाबत माहिती हवे आहे.';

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
      <div className="mt-6 rounded-2xl border border-harvest-border bg-white p-5 shadow-soft">
        <form onSubmit={handleSearchSubmit} className="flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-harvest-muted" />
            <input
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="उत्पादन, पीक किंवा ब्रँड शोधा (उदा. कांदा, 19:19:19, UPL, Bayer)..."
              className="w-full rounded-xl border border-harvest-border bg-harvest-surface py-2.5 pl-10 pr-4 text-sm text-harvest-ink placeholder:text-harvest-muted/70 focus:border-harvest-primary focus:outline-none focus:ring-2 focus:ring-harvest-primary/20"
            />
          </div>
          <button type="submit" className="btn-primary py-2.5">
            शोधा
          </button>
          {hasFilters && (
            <button type="button" onClick={clearAll} className="btn-outline py-2.5">
              <X className="h-4 w-4" />
              फिल्टर काढा
            </button>
          )}
        </form>

        {/* Category Filter Chips */}
        <div className="mt-5">
          <p className="mb-2 flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-harvest-muted">
            <SlidersHorizontal className="h-3.5 w-3.5" />
            विभागानुसार निवडा (Categories)
          </p>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => updateFilter({ category: 'all' })}
              className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                category === 'all'
                  ? 'border-harvest-primary bg-harvest-primary text-white'
                  : 'border-harvest-border bg-harvest-surface text-harvest-ink hover:border-harvest-primary'
              }`}
            >
              सर्व विभाग
            </button>
            {data.categories.map((cat) => (
              <button
                key={cat.slug}
                type="button"
                onClick={() => updateFilter({ category: cat.slug })}
                className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                  category === cat.slug
                    ? 'border-harvest-primary bg-harvest-primary text-white'
                    : 'border-harvest-border bg-harvest-surface text-harvest-ink hover:border-harvest-primary'
                }`}
              >
                {cat.titleMr}
              </button>
            ))}
          </div>
        </div>

        {/* Brand Filter Chips */}
        <div className="mt-4 border-t border-harvest-border/70 pt-4">
          <div className="mb-2 flex items-center justify-between gap-2">
            <p className="font-mono text-[11px] uppercase tracking-wider text-harvest-muted">
              अधिकृत ब्रँड ({data.brands.length} Brands)
            </p>
            {brand !== 'all' && (
              <button
                type="button"
                onClick={() => updateFilter({ brand: 'all' })}
                className="text-xs font-semibold text-harvest-secondary hover:underline"
              >
                सर्व ब्रँड्स पहा
              </button>
            )}
          </div>
          <div className="flex max-h-48 flex-wrap gap-2 overflow-y-auto pr-1">
            <button
              type="button"
              onClick={() => updateFilter({ brand: 'all' })}
              className={`rounded-full border px-3 py-1 text-xs font-semibold transition ${
                brand === 'all'
                  ? 'border-harvest-secondary bg-harvest-secondary text-white'
                  : 'border-harvest-border bg-harvest-tint/60 text-harvest-ink hover:border-harvest-secondary'
              }`}
            >
              सर्व ब्रँड्स ({data.brands.reduce((acc, b) => acc + (b.productCount || 0), 0)})
            </button>
            {data.brands.map((b) => (
              <button
                key={b.id}
                type="button"
                onClick={() => updateFilter({ brand: b.id })}
                className={`rounded-full border px-3 py-1 text-xs font-semibold transition ${
                  brand === b.id
                    ? 'border-harvest-secondary bg-harvest-secondary text-white'
                    : 'border-harvest-border bg-harvest-tint/60 text-harvest-ink hover:border-harvest-secondary'
                }`}
              >
                {b.name} {b.productCount ? `(${b.productCount})` : ''}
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
