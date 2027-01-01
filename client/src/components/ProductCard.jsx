import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Package, MessageCircle } from 'lucide-react';
import { useWhatsapp } from './WhatsappProvider.jsx';

export default function ProductCard({ product }) {
  const { openWhatsappPicker } = useWhatsapp();
  const whatsappMessage = `नमस्कार मे. पार्थ कृषी केंद्र, मला "${product.nameMr}" (${product.nameEn}) बद्दल उपलब्धता व वापराचे मार्गदर्शन हवे आहे.`;

  return (
    <article className="card-harvest group flex h-full flex-col overflow-hidden hover:-translate-y-0.5 hover:border-harvest-primary/60 hover:shadow-elevated">
      <Link to={`/products/${product.slug}`} className="relative block aspect-[4/3] overflow-hidden bg-harvest-tint">
        <img
          src={product.image}
          alt={product.nameMr}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          {product.brand && (
            <span className="rounded-full border border-white/60 bg-harvest-primary/90 px-2.5 py-1 font-mono text-[11px] font-medium text-white backdrop-blur-sm">
              {product.brand.name}
            </span>
          )}
        </div>
        {product.inStock && (
          <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-harvest-primary shadow-sm">
            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-700" />
            दुकानात उपलब्ध
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <p className="font-mono text-[11px] uppercase tracking-wider text-harvest-secondary">
          {product.category?.titleEn || product.categorySlug}
        </p>

        <Link to={`/products/${product.slug}`} className="mt-1">
          <h3 className="font-display text-lg font-bold leading-snug text-harvest-ink group-hover:text-harvest-primary transition">
            {product.nameMr}
          </h3>
          <p className="mt-0.5 text-xs font-medium text-harvest-muted">{product.nameEn}</p>
        </Link>

        <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-harvest-muted">
          {product.summaryMr}
        </p>

        {/* Pack Sizes */}
        {product.packSizes?.length > 0 && (
          <div className="mt-4 flex flex-wrap items-center gap-1.5">
            <Package className="h-3.5 w-3.5 text-harvest-muted" />
            {product.packSizes.map((size) => (
              <span
                key={size}
                className="rounded-md border border-harvest-border bg-harvest-tint px-2 py-0.5 font-mono text-[11px] text-harvest-ink"
              >
                {size}
              </span>
            ))}
          </div>
        )}

        {/* Actions (NO Pricing / NO 'दर विचारा') */}
        <div className="mt-auto grid grid-cols-2 gap-2 pt-5">
          <Link
            to={`/products/${product.slug}`}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-harvest-border bg-harvest-surface px-3 py-2.5 text-xs font-semibold text-harvest-primary transition hover:border-harvest-primary hover:bg-harvest-primarySoft"
          >
            वापर व माहिती
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <button
            type="button"
            onClick={() => openWhatsappPicker(whatsappMessage)}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-harvest-primary px-3 py-2.5 text-xs font-semibold text-white transition hover:bg-harvest-primaryHover"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            WhatsApp
          </button>
        </div>
      </div>
    </article>
  );
}
