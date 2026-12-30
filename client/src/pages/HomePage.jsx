import { Link } from 'react-router-dom';
import {
  Phone,
  MessageCircle,
  ArrowRight,
  ShieldCheck,
  Sprout,
  MapPin,
  Sparkles,
  CheckCircle2,
  Clock
} from 'lucide-react';
import { fetchHomeData } from '../services/api.js';
import { useAsyncData, useDocumentTitle } from '../hooks/index.js';
import { useWhatsapp } from '../components/WhatsappProvider.jsx';
import ProductCard from '../components/ProductCard.jsx';

export default function HomePage() {
  useDocumentTitle('मुख्यपृष्ठ');
  const { openWhatsappPicker } = useWhatsapp();
  const { data, loading, error } = useAsyncData(() => fetchHomeData(), [], {
    errorMessage: 'माहिती लोड करताना अडचण आली.'
  });

  const whatsappMessage =
    'नमस्कार मे. पार्थ कृषी केंद्र, मानेगाव (वैराग). मला खते, बियाणे किंवा कीटकनाशकांबद्दल मार्गदर्शन हवे आहे.';

  if (loading) {
    return (
      <div className="container-shell py-24 text-center">
        <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-harvest-primary/20 border-t-harvest-primary" />
        <p className="mt-4 text-sm font-medium text-harvest-muted">माहिती लोड होत आहे...</p>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="container-shell py-20 text-center">
        <div className="card-harvest mx-auto max-w-md p-8">
          <p className="font-semibold text-red-700">{error || 'सर्व्हरशी संपर्क होऊ शकला नाही.'}</p>
          <p className="mt-2 text-sm text-harvest-muted">कृपया Express सर्व्हर सुरू असल्याची खात्री करा किंवा पुन्हा प्रयत्न करा.</p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="btn-primary mt-5"
          >
            पुन्हा प्रयत्न करा
          </button>
        </div>
      </div>
    );
  }

  const { store, categories, brands, featuredProducts, stats } = data;

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-harvest-border bg-gradient-to-br from-harvest-surface via-harvest-tint to-harvest-primarySoft/60">
        <div className="container-shell grid items-center gap-10 py-12 lg:grid-cols-12 lg:py-20">
          <div className="lg:col-span-7">
            <span className="badge-mono">
              <MapPin className="h-3.5 w-3.5" />
              मानेगाव (वैराग), ता. बार्शी, जि. सोलापूर
            </span>

            <h1 className="mt-5 font-display text-3xl font-extrabold leading-tight text-harvest-primary sm:text-5xl">
              {store.storeNameMr}
            </h1>
            <p className="mt-2 font-mono text-sm font-semibold uppercase tracking-widest text-harvest-secondary">
              {store.storeNameEn} • अधिकृत कृषी निविष्ठा विक्रेते
            </p>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-harvest-ink sm:text-lg">
              कांदा, ऊस, तूर, सोयाबीन, द्राक्ष व भाजीपाला पिकांसाठी <strong className="text-harvest-primary">१००% अस्सल खते, सुधारित बियाणे, कीटकनाशके, बुरशीनाशके व बॅटरी फवारणी पंप</strong> एकाच छताखाली — अनुभवी पीक मार्गदर्शनासह.
            </p>

            {/* Primary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link to="/products" className="btn-primary px-6 py-3.5">
                सर्व उत्पादने पहा
                <ArrowRight className="h-4 w-4" />
              </Link>
              <button
                type="button"
                onClick={() => openWhatsappPicker(whatsappMessage)}
                className="btn-secondary px-6 py-3.5"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp वर संपर्क
              </button>
              <a href="tel:+918999482665" className="btn-outline px-5 py-3.5">
                <Phone className="h-4 w-4" />
                +91 89994 82665
              </a>
            </div>

            {/* Key Metrics Row */}
            <div className="mt-10 grid grid-cols-3 gap-4 border-t border-harvest-border pt-6 sm:max-w-lg">
              <div>
                <p className="font-display text-2xl font-extrabold text-harvest-primary sm:text-3xl">
                  {stats.brandCount}
                </p>
                <p className="text-xs font-medium text-harvest-muted">अधिकृत ब्रँड्स</p>
              </div>
              <div>
                <p className="font-display text-2xl font-extrabold text-harvest-primary sm:text-3xl">
                  {stats.categoryCount}
                </p>
                <p className="text-xs font-medium text-harvest-muted">प्रमुख विभाग</p>
              </div>
              <div>
                <p className="font-display text-2xl font-extrabold text-harvest-secondary sm:text-3xl">
                  100%
                </p>
                <p className="text-xs font-medium text-harvest-muted">अस्सल माल हमी</p>
              </div>
            </div>
          </div>

          {/* Hero Visual Card */}
          <div className="lg:col-span-5">
            <div className="card-harvest overflow-hidden border-harvest-border/90 p-2.5 shadow-elevated">
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-harvest-tint">
                <img
                  src={store.images.exterior}
                  alt="मे. पार्थ कृषी केंद्र, मानेगाव (वैराग)"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-harvest-primary/90 via-harvest-primary/40 to-transparent p-4 text-white">
                  <p className="text-sm font-bold">प्रत्यक्ष भेट द्या किंवा फोनवरून सल्ला घ्या</p>
                  <p className="mt-0.5 flex items-center gap-1.5 text-xs text-emerald-100">
                    <Clock className="h-3.5 w-3.5 text-amber-300" />
                    सोम – शनि: स. ८:०० ते सायं. ७:३०
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5 pt-2.5">
                <div className="rounded-xl bg-harvest-tint p-3">
                  <ShieldCheck className="h-5 w-5 text-harvest-primary" />
                  <p className="mt-1.5 text-xs font-bold text-harvest-ink">बिल व अस्सल माल</p>
                  <p className="text-[11px] text-harvest-muted">थेट कंपनी अधिकृत स्टॉक</p>
                </div>
                <div className="rounded-xl bg-harvest-secondarySoft p-3">
                  <Sprout className="h-5 w-5 text-harvest-secondary" />
                  <p className="mt-1.5 text-xs font-bold text-harvest-ink">पीकनिहाय मात्रा तक्ता</p>
                  <p className="text-[11px] text-harvest-muted">फवारणी व ठिबक मार्गदर्शन</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4 Core Agri Categories */}
      <section className="container-shell py-14 sm:py-16">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="badge-mono">४ प्रमुख कृषी विभाग</span>
            <h2 className="mt-3 font-display text-2xl font-extrabold text-harvest-primary sm:text-3xl">
              शेतीसाठी लागणारी संपूर्ण श्रेणी
            </h2>
            <p className="mt-1.5 text-sm text-harvest-muted">
              प्रत्येक विभागातील उपलब्ध उत्पादने, पॅक साईज आणि योग्य वापराचे प्रमाण पाहण्यासाठी क्लिक करा.
            </p>
          </div>
          <Link to="/products" className="btn-outline shrink-0 self-start sm:self-auto">
            संपूर्ण कॅटलॉग पहा
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((cat) => (
            <Link
              key={cat.slug}
              to={`/products?category=${cat.slug}`}
              className="card-harvest group flex flex-col overflow-hidden hover:-translate-y-1 hover:border-harvest-primary hover:shadow-elevated"
            >
              <div className="aspect-[4/3] overflow-hidden bg-harvest-tint">
                <img
                  src={cat.image}
                  alt={cat.titleMr}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-display text-lg font-bold text-harvest-ink group-hover:text-harvest-primary transition">
                  {cat.titleMr}
                </h3>
                <p className="font-mono text-[11px] text-harvest-secondary">{cat.titleEn}</p>
                <p className="mt-2.5 text-xs leading-relaxed text-harvest-muted">{cat.descriptionMr}</p>
                <div className="mt-auto flex flex-wrap gap-1 pt-4">
                  {cat.brands.slice(0, 3).map((b) => (
                    <span
                      key={b}
                      className="rounded-md bg-harvest-tint px-2 py-0.5 font-mono text-[10px] font-medium text-harvest-primary"
                    >
                      {b}
                    </span>
                  ))}
                  {cat.brands.length > 3 && (
                    <span className="rounded-md bg-harvest-tint px-2 py-0.5 font-mono text-[10px] text-harvest-muted">
                      +{cat.brands.length - 3}
                    </span>
                  )}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="border-y border-harvest-border bg-harvest-tint/60 py-14 sm:py-16">
        <div className="container-shell">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="badge-mono">
                <Sparkles className="h-3.5 w-3.5" />
                लोकप्रिय कृषी उत्पादने
              </span>
              <h2 className="mt-3 font-display text-2xl font-extrabold text-harvest-primary sm:text-3xl">
                शेतकऱ्यांची पहिली पसंती
              </h2>
            </div>
            <Link to="/products" className="btn-primary self-start sm:self-auto">
              सर्व उत्पादने ({stats.productCount})
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredProducts.slice(0, 6).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="mt-8 rounded-2xl border border-harvest-border bg-white p-4 text-center text-xs text-harvest-muted sm:text-sm">
            {store.policyNoteMr}
          </div>
        </div>
      </section>

      {/* 9 Authorized Brand Partners */}
      <section id="brands" className="container-shell py-14 sm:py-16 scroll-mt-24">
        <div className="text-center">
          <span className="badge-mono">अधिकृत विक्रेता</span>
          <h2 className="mt-3 font-display text-2xl font-extrabold text-harvest-primary sm:text-3xl">
            आमचे ९ अधिकृत ब्रँड पार्टनर्स
          </h2>
          <p className="mx-auto mt-2 max-w-2xl text-sm text-harvest-muted">
            कोणत्याही ब्रँडची उत्पादने पाहण्यासाठी त्या ब्रँडवर क्लिक करा.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {brands.map((brand) => (
            <Link
              key={brand.id}
              to={`/products?brand=${brand.id}`}
              className="card-harvest group flex items-center justify-between p-5 hover:border-harvest-primary hover:bg-harvest-primarySoft/40"
            >
              <div>
                <p className="font-display text-lg font-bold text-harvest-primary group-hover:text-harvest-primaryHover">
                  {brand.name}
                </p>
                <p className="mt-0.5 text-xs font-medium text-harvest-ink">{brand.focusMr}</p>
                <p className="font-mono text-[11px] text-harvest-muted">{brand.focus}</p>
              </div>
              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-harvest-tint text-harvest-primary transition group-hover:bg-harvest-primary group-hover:text-white">
                <ArrowRight className="h-4 w-4" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Trust & Store Preview Section */}
      <section className="container-shell pb-4">
        <div className="overflow-hidden rounded-3xl border border-harvest-border bg-harvest-primary text-white shadow-elevated">
          <div className="grid lg:grid-cols-12">
            <div className="p-8 sm:p-10 lg:col-span-7 lg:p-12">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-amber-200">
                विश्वासाचे नाते
              </span>
              <h2 className="mt-4 font-display text-2xl font-extrabold sm:text-3xl">
                योग्य सल्ला, योग्य मात्रा आणि अस्सल माल
              </h2>
              <div className="mt-6 space-y-4">
                {store.highlights.map((item) => (
                  <div key={item.titleEn} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-amber-300" />
                    <div>
                      <p className="font-semibold text-white">{item.titleMr}</p>
                      <p className="text-sm text-emerald-100/90">{item.descMr}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-xl bg-amber-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-amber-700"
                >
                  पीक सल्ला व चौकशी फॉर्म
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href="tel:+918999482665"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/20"
                >
                  <Phone className="h-4 w-4" />
                  थेट कॉल करा
                </a>
                <a
                  href={store.mapDirectionsUrl || store.mapQueryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-amber-300/50 bg-white/10 px-5 py-3 text-sm font-semibold text-amber-200 transition hover:bg-white/20"
                >
                  <MapPin className="h-4 w-4" />
                  Google Maps वर रस्ता पहा
                </a>
              </div>
            </div>

            <div className="min-h-[260px] lg:col-span-5">
              <img
                src={store.images.interior}
                alt="मे. पार्थ कृषी केंद्र आतील दृश्य"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
