import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Phone,
  MessageCircle,
  CheckCircle2,
  Package,
  Sprout,
  FlaskConical,
  ShieldCheck,
  Info
} from 'lucide-react';
import { fetchProductDetail } from '../services/api.js';
import { useAsyncData, useDocumentTitle } from '../hooks/index.js';
import { useWhatsapp } from '../components/WhatsappProvider.jsx';
import ProductCard from '../components/ProductCard.jsx';

export default function ProductDetailPage() {
  const { slug } = useParams();
  const { openWhatsappPicker } = useWhatsapp();
  const { data, loading, error } = useAsyncData(() => fetchProductDetail(slug), [slug], {
    errorMessage: 'उत्पादन आढळले नाही.'
  });
  useDocumentTitle(data?.product?.nameMr || 'उत्पादन माहिती');

  if (loading) {
    return (
      <div className="container-shell py-24 text-center">
        <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-harvest-primary/20 border-t-harvest-primary" />
        <p className="mt-4 text-sm text-harvest-muted">माहिती लोड होत आहे...</p>
      </div>
    );
  }

  if (error || !data?.product) {
    return (
      <div className="container-shell py-20 text-center">
        <div className="card-harvest mx-auto max-w-md p-8">
          <h1 className="font-display text-2xl font-bold text-harvest-primary">उत्पादन आढळले नाही</h1>
          <p className="mt-2 text-sm text-harvest-muted">{error}</p>
          <Link to="/products" className="btn-primary mt-6">
            <ArrowLeft className="h-4 w-4" />
            सर्व उत्पादनांमध्ये परत जा
          </Link>
        </div>
      </div>
    );
  }

  const { product, relatedProducts, whatsappUrl } = data;

  return (
    <div className="container-shell py-8 sm:py-12">
      {/* Breadcrumb */}
      <nav className="mb-6 flex flex-wrap items-center gap-2 text-xs text-harvest-muted">
        <Link to="/" className="hover:text-harvest-primary">
          मुख्यपृष्ठ
        </Link>
        <span>/</span>
        <Link to="/products" className="hover:text-harvest-primary">
          उत्पादने
        </Link>
        {product.category && (
          <>
            <span>/</span>
            <Link to={`/products?category=${product.category.slug}`} className="hover:text-harvest-primary">
              {product.category.titleMr}
            </Link>
          </>
        )}
        <span>/</span>
        <span className="font-semibold text-harvest-primary">{product.nameMr}</span>
      </nav>

      {/* Main Product Section */}
      <div className="grid gap-8 lg:grid-cols-12">
        {/* Image Card */}
        <div className="lg:col-span-5">
          <div className="card-harvest overflow-hidden p-3">
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-harvest-tint">
              <img
                src={product.image}
                alt={product.nameMr}
                className="h-full w-full object-cover"
              />
              {product.inStock && (
                <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-harvest-primary shadow-sm">
                  <CheckCircle2 className="h-4 w-4 text-emerald-700" />
                  दुकानात उपलब्ध (In Stock)
                </span>
              )}
            </div>
          </div>

          {/* Direct Store Support Note */}
          <div className="mt-4 rounded-2xl border border-harvest-border bg-harvest-secondarySoft p-4 text-xs leading-relaxed text-harvest-ink">
            <p className="flex items-center gap-1.5 font-bold text-harvest-secondary">
              <Info className="h-4 w-4 shrink-0" />
              थेट दुकान धोरण
            </p>
            <p className="mt-1">
              आम्ही ऑनलाइन किमती दर्शवत नाही. अस्सल उत्पादनाची उपलब्धता, योग्य पॅक साईज आणि तुमच्या पिकासाठी अचूक मात्रा जाणून घेण्यासाठी थेट कॉल किंवा WhatsApp वर संपर्क साधा.
            </p>
          </div>
        </div>

        {/* Product Specifications & Actions */}
        <div className="lg:col-span-7">
          <div className="flex flex-wrap items-center gap-2">
            {product.brand && (
              <Link
                to={`/products?brand=${product.brand.id}`}
                className="inline-flex items-center gap-1.5 rounded-full bg-harvest-primary px-3 py-1 font-mono text-[11px] font-semibold text-white hover:bg-harvest-primaryHover"
              >
                <ShieldCheck className="h-3.5 w-3.5 text-amber-300" />
                {product.brand.name}
              </Link>
            )}
            {product.category && (
              <Link
                to={`/products?category=${product.category.slug}`}
                className="badge-mono"
              >
                {product.category.titleMr}
              </Link>
            )}
          </div>

          <h1 className="mt-4 font-display text-3xl font-extrabold leading-tight text-harvest-primary sm:text-4xl">
            {product.nameMr}
          </h1>
          <p className="mt-1 font-mono text-sm font-medium text-harvest-secondary">
            {product.nameEn}
          </p>

          <p className="mt-5 text-base leading-relaxed text-harvest-ink">
            {product.summaryMr}
          </p>

          {/* Technical Formulation */}
          {product.formulation && (
            <div className="mt-6 rounded-2xl border border-harvest-border bg-white p-4">
              <p className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-harvest-muted">
                <FlaskConical className="h-4 w-4 text-harvest-primary" />
                तांत्रिक रचना / तपशील (Formulation / Spec)
              </p>
              <p className="mt-1.5 text-sm font-semibold text-harvest-ink">{product.formulation}</p>
            </div>
          )}

          {/* Available Pack Sizes */}
          <div className="mt-5 rounded-2xl border border-harvest-border bg-white p-4">
            <p className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-harvest-muted">
              <Package className="h-4 w-4 text-harvest-primary" />
              उपलब्ध पॅक साईज (Available Pack Sizes)
            </p>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {product.packSizes.map((size) => (
                <span
                  key={size}
                  className="rounded-lg border border-harvest-border bg-harvest-tint px-3.5 py-1.5 font-mono text-xs font-semibold text-harvest-primary"
                >
                  {size}
                </span>
              ))}
            </div>
          </div>

          {/* Recommended Crops */}
          {product.recommendedCrops?.length > 0 && (
            <div className="mt-5 rounded-2xl border border-harvest-border bg-white p-4">
              <p className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-harvest-muted">
                <Sprout className="h-4 w-4 text-harvest-primary" />
                शिफारस केलेली पिके (Recommended Crops)
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {product.recommendedCrops.map((crop) => (
                  <span
                    key={crop}
                    className="rounded-full border border-harvest-border bg-harvest-surface px-3 py-1 text-xs font-medium text-harvest-ink"
                  >
                    {crop}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Direct Contact CTAs (NO Pricing / NO 'दर विचारा') */}
          <div className="mt-7 grid gap-3 sm:grid-cols-2">
            <a href="tel:+918999482665" className="btn-outline py-3.5 text-sm">
              <Phone className="h-4 w-4" />
              थेट कॉल: +91 89994 82665
            </a>
            <button
              type="button"
              onClick={() =>
                openWhatsappPicker(
                  `नमस्कार मे. पार्थ कृषी केंद्र, मला "${product.nameMr}" (${product.nameEn}) बद्दल उपलब्धता, पॅक साईज आणि योग्य वापराचे मार्गदर्शन हवे आहे.`
                )
              }
              className="btn-primary py-3.5 text-sm"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp वर उपलब्धता तपासा
            </button>
          </div>
          <Link
            to={`/contact?product=${encodeURIComponent(product.slug)}`}
            className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-harvest-secondary hover:underline"
          >
            पीक सल्ला व चौकशी फॉर्म भरा →
          </Link>
        </div>
      </div>

      {/* Stage-wise Dosage Guide */}
      {product.dosageGuide?.length > 0 && (
        <section className="mt-12 rounded-3xl border border-harvest-border bg-white p-6 shadow-soft sm:p-8">
          <div className="mb-6">
            <span className="badge-mono">वापर मार्गदर्शिका</span>
            <h2 className="mt-3 font-display text-2xl font-extrabold text-harvest-primary">
              अवस्थानुसार वापर व मात्रा (Stage-wise Dosage Guide)
            </h2>
            <p className="mt-1 text-sm text-harvest-muted">
              हवामान व पिकाच्या स्थितीनुसार प्रत्यक्ष वापरापूर्वी कृषी तज्ज्ञांचा सल्ला घ्यावा.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[540px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-harvest-border bg-harvest-tint text-xs uppercase tracking-wider text-harvest-primary">
                  <th className="rounded-tl-xl px-4 py-3 font-semibold">पिकाची अवस्था (Stage)</th>
                  <th className="px-4 py-3 font-semibold">शिफारस / वापर पद्धत</th>
                  <th className="rounded-tr-xl px-4 py-3 font-semibold">मात्रा (Dosage)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-harvest-border/70">
                {product.dosageGuide.map((row) => (
                  <tr key={row.stageMr} className="hover:bg-harvest-surface/70">
                    <td className="px-4 py-4 font-semibold text-harvest-ink">{row.stageMr}</td>
                    <td className="px-4 py-4 text-harvest-muted">{row.recommendation}</td>
                    <td className="px-4 py-4">
                      <span className="inline-block rounded-lg bg-harvest-primarySoft px-3 py-1 font-mono text-xs font-semibold text-harvest-primary">
                        {row.dosage}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* Related Products */}
      {relatedProducts?.length > 0 && (
        <section className="mt-14">
          <h2 className="mb-6 font-display text-2xl font-extrabold text-harvest-primary">
            इतर संबंधित उत्पादने
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {relatedProducts.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
