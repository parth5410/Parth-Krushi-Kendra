import { useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Phone,
  MessageCircle,
  MapPin,
  Clock,
  CheckCircle2,
  ExternalLink,
  Send,
  Instagram,
  ChevronDown,
  Check,
  Sprout,
  Search,
  X
} from 'lucide-react';
import { fetchContactInfo, submitFarmerInquiry, INSTAGRAM_PROFILE } from '../services/api.js';

const CROP_SUGGESTIONS = [
  'कांदा (Onion)',
  'ऊस (Sugarcane)',
  'तूर (Tur)',
  'सोयाबीन (Soybean)',
  'द्राक्ष (Grapes)',
  'भाजीपाला (Vegetables)',
  'कापूस (Cotton)',
  'मका (Maize)',
  'इतर (Other)'
];

export default function ContactPage() {
  const [searchParams] = useSearchParams();
  const productSlug = searchParams.get('product') || '';

  const [store, setStore] = useState(null);
  const [loading, setLoading] = useState(true);

  const [form, setForm] = useState({
    farmerName: '',
    phone: '',
    village: '',
    cropType: 'कांदा (Onion)',
    message: ''
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submitResult, setSubmitResult] = useState(null);
  const [cropMenuOpen, setCropMenuOpen] = useState(false);
  const [cropQuery, setCropQuery] = useState('');
  const cropMenuRef = useRef(null);
  const cropSearchInputRef = useRef(null);

  const filteredCrops = useMemo(() => {
    const q = cropQuery.trim().toLowerCase();
    if (!q) return CROP_SUGGESTIONS;
    return CROP_SUGGESTIONS.filter((crop) => crop.toLowerCase().includes(q));
  }, [cropQuery]);

  useEffect(() => {
    if (!cropMenuOpen) return undefined;
    const handleClickOutside = (event) => {
      if (cropMenuRef.current && !cropMenuRef.current.contains(event.target)) {
        setCropMenuOpen(false);
      }
    };
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setCropMenuOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    const focusTimer = setTimeout(() => cropSearchInputRef.current?.focus(), 0);
    return () => {
      clearTimeout(focusTimer);
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [cropMenuOpen]);

  useEffect(() => {
    let active = true;
    fetchContactInfo()
      .then((res) => {
        if (active) setStore(res.store);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitError('');
    setSubmitResult(null);
    setSubmitting(true);

    try {
      const res = await submitFarmerInquiry({
        ...form,
        productSlug: productSlug || null
      });
      setSubmitResult(res);
      setForm({
        farmerName: '',
        phone: '',
        village: '',
        cropType: 'कांदा (Onion)',
        message: ''
      });
    } catch (err) {
      setSubmitError(err.message || 'चौकशी पाठवताना अडचण आली. कृपया पुन्हा प्रयत्न करा.');
    } finally {
      setSubmitting(false);
    }
  }

  if (loading || !store) {
    return (
      <div className="container-shell py-24 text-center">
        <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-harvest-primary/20 border-t-harvest-primary" />
        <p className="mt-4 text-sm text-harvest-muted">संपर्क माहिती लोड होत आहे...</p>
      </div>
    );
  }

  return (
    <div className="container-shell py-10 sm:py-12">
      {/* Header */}
      <div className="border-b border-harvest-border pb-6">
        <span className="badge-mono">संपर्क व भेट</span>
        <h1 className="mt-3 font-display text-3xl font-extrabold text-harvest-primary sm:text-4xl">
          {store.storeNameMr} — संपर्क
        </h1>
        <p className="mt-1.5 text-sm text-harvest-muted">
          {store.addressMr} | थेट कॉल, WhatsApp किंवा खालील फॉर्मद्वारे पीक सल्ला व उत्पादनांची चौकशी करा.
        </p>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-12">
        {/* Left: Store Details & Photos */}
        <div className="space-y-6 lg:col-span-5">
          {/* 3 Phone Numbers */}
          <div className="card-harvest p-6">
            <h2 className="font-display text-xl font-bold text-harvest-primary">
              थेट संपर्क क्रमांक
            </h2>
            <p className="mt-1 text-xs text-harvest-muted">
              उपलब्धता, पॅक साईज आणि योग्य वापरासाठी थेट कॉल करा.
            </p>
            <div className="mt-4 space-y-3">
              {store.phones.map((phone) => (
                <div
                  key={phone.tel}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-harvest-border bg-harvest-surface p-3.5"
                >
                  <div>
                    <p className="font-mono text-base font-bold text-harvest-primary">
                      {phone.display}
                    </p>
                    <p className="text-xs text-harvest-muted">{phone.labelMr}</p>
                  </div>
                  <div className="flex gap-2">
                    <a
                      href={`tel:${phone.tel}`}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-harvest-border bg-white text-harvest-primary hover:border-harvest-primary hover:bg-harvest-primarySoft"
                      aria-label={`Call ${phone.display}`}
                    >
                      <Phone className="h-4 w-4" />
                    </a>
                    {(phone.primary || phone.whatsappNumber === '918788248580') && (
                      <a
                        href={`https://api.whatsapp.com/send?phone=${phone.whatsappNumber}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-harvest-primary px-3 text-xs font-semibold text-white hover:bg-harvest-primaryHover"
                      >
                        <MessageCircle className="h-4 w-4" />
                        WhatsApp
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Address & Hours */}
          <div className="card-harvest space-y-5 p-6">
            <div className="flex items-start gap-3">
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-harvest-primarySoft text-harvest-primary">
                <MapPin className="h-5 w-5" />
              </span>
              <div>
                <h3 className="font-display text-lg font-bold text-harvest-ink">दुकानाचा पत्ता</h3>
                <p className="mt-1 text-sm font-medium text-harvest-ink">{store.addressMr}</p>
                <p className="text-xs text-harvest-muted">{store.addressEn}</p>
                <a
                  href={store.mapQueryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-harvest-secondary hover:underline"
                >
                  Google Maps वर मार्ग पहा
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3 border-t border-harvest-border/70 pt-5">
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-harvest-secondarySoft text-harvest-secondary">
                <Clock className="h-5 w-5" />
              </span>
              <div className="w-full">
                <h3 className="font-display text-lg font-bold text-harvest-ink">दुकानाची वेळ</h3>
                <div className="mt-2 space-y-1.5 text-sm">
                  {store.hoursStructured.map((h) => (
                    <div key={h.dayEn} className="flex items-center justify-between gap-2">
                      <span className="text-harvest-ink">{h.dayMr}</span>
                      <span className="font-mono text-xs font-semibold text-harvest-primary">
                        {h.time}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between gap-3 border-t border-harvest-border/70 pt-5">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-pink-50 text-pink-600">
                  <Instagram className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-base font-bold text-harvest-ink">Instagram</h3>
                  <p className="font-mono text-xs font-semibold text-harvest-muted">
                    {INSTAGRAM_PROFILE.handle}
                  </p>
                </div>
              </div>
              <a
                href={INSTAGRAM_PROFILE.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-pink-600 to-amber-600 px-4 py-2 text-xs font-bold text-white transition hover:opacity-90"
              >
                Follow करा
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Store Photos */}
          <div className="grid grid-cols-2 gap-3">
            <div className="card-harvest overflow-hidden p-1.5">
              <img
                src={store.images.exterior}
                alt="मे. पार्थ कृषी केंद्र बाहेरील दृश्य"
                className="aspect-[4/3] w-full rounded-xl object-cover"
              />
            </div>
            <div className="card-harvest overflow-hidden p-1.5">
              <img
                src={store.images.interior}
                alt="मे. पार्थ कृषी केंद्र आतील दृश्य"
                className="aspect-[4/3] w-full rounded-xl object-cover"
              />
            </div>
          </div>

          {/* Interactive Google Map Card */}
          <div className="card-harvest overflow-hidden">
            <div className="flex items-center justify-between border-b border-harvest-border bg-harvest-tint/70 px-5 py-3.5">
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-harvest-primary" />
                <h3 className="font-display text-sm font-bold text-harvest-primary">
                  दुकानाचे लोकेशन (Google Map)
                </h3>
              </div>
              <a
                href={store.mapDirectionsUrl || store.mapQueryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-lg bg-harvest-primary px-3 py-1.5 text-[11px] font-semibold text-white transition hover:bg-harvest-primaryHover"
              >
                रस्ता पहा (Directions)
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
            <div className="aspect-[16/10] w-full bg-harvest-tint">
              <iframe
                title="मे. पार्थ कृषी केंद्र लोकेशन नकाशा"
                src={store.mapEmbedUrl}
                className="h-full w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>
        </div>

        {/* Right: Farmer Inquiry Form -> POST /api/inquiries -> WhatsApp Deep-Link */}
        <div className="lg:col-span-7">
          <div className="card-harvest p-6 sm:p-8">
            <span className="badge-mono">शेतकरी सल्ला व चौकशी</span>
            <h2 className="mt-3 font-display text-2xl font-extrabold text-harvest-primary">
              पीक मार्गदर्शन / उपलब्धता चौकशी फॉर्म
            </h2>
            <p className="mt-1.5 text-sm text-harvest-muted">
              तुमची माहिती भरा. सबमिट केल्यावर ती आमच्याकडे नोंदवली जाईल आणि थेट WhatsApp संदेशाची लिंक तयार होईल.
            </p>

            {productSlug && (
              <div className="mt-4 rounded-xl border border-harvest-primary/30 bg-harvest-primarySoft px-4 py-2.5 text-xs font-medium text-harvest-primary">
                निवडलेले उत्पादन: <span className="font-mono font-bold">{productSlug}</span>
              </div>
            )}

            {submitResult && (
              <div className="mt-5 rounded-2xl border border-emerald-300 bg-emerald-50 p-5">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
                  <div>
                    <p className="font-bold text-emerald-900">{submitResult.message}</p>
                    <p className="mt-1 font-mono text-xs text-emerald-800">
                      नोंदणी क्र.: {submitResult.inquiry?.id}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2.5">
                      {(submitResult.whatsappUrls || [{ display: '+91 89994 82665', url: submitResult.whatsappUrl }]).map((wa) => (
                        <a
                          key={wa.display}
                          href={wa.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-primary px-4 py-2.5 text-xs"
                        >
                          <MessageCircle className="h-4 w-4" />
                          WhatsApp: {wa.display}
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      ))}
                      {submitResult.whatsappUrls?.length > 1 && (
                        <button
                          type="button"
                          onClick={() => submitResult.whatsappUrls.forEach((wa) => window.open(wa.url, '_blank', 'noopener,noreferrer'))}
                          className="btn-secondary px-4 py-2.5 text-xs"
                        >
                          <Send className="h-4 w-4" />
                          दोन्हीवर पाठवा
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {submitError && (
              <div className="mt-5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-700">
                {submitError}
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="farmerName" className="mb-1.5 block text-sm font-semibold text-harvest-ink">
                    शेतकऱ्याचे पूर्ण नाव <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="farmerName"
                    name="farmerName"
                    type="text"
                    required
                    value={form.farmerName}
                    onChange={handleChange}
                    placeholder="उदा. संतोष पाटील"
                    className="w-full rounded-xl border border-harvest-border bg-harvest-surface px-4 py-3 text-sm text-harvest-ink focus:border-harvest-primary focus:outline-none focus:ring-2 focus:ring-harvest-primary/20"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="mb-1.5 block text-sm font-semibold text-harvest-ink">
                    मोबाईल नंबर <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    required
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="उदा. 9876543210"
                    className="w-full rounded-xl border border-harvest-border bg-harvest-surface px-4 py-3 font-mono text-sm text-harvest-ink focus:border-harvest-primary focus:outline-none focus:ring-2 focus:ring-harvest-primary/20"
                  />
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="village" className="mb-1.5 block text-sm font-semibold text-harvest-ink">
                    गाव <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="village"
                    name="village"
                    type="text"
                    required
                    value={form.village}
                    onChange={handleChange}
                    placeholder="उदा. मानेगाव, वैराग, बार्शी"
                    className="w-full rounded-xl border border-harvest-border bg-harvest-surface px-4 py-3 text-sm text-harvest-ink focus:border-harvest-primary focus:outline-none focus:ring-2 focus:ring-harvest-primary/20"
                  />
                </div>
                <div className="relative" ref={cropMenuRef}>
                  <label htmlFor="cropType" className="mb-1.5 block text-sm font-semibold text-harvest-ink">
                    पीक (Crop Type)
                  </label>
                  <button
                    id="cropType"
                    type="button"
                    aria-haspopup="listbox"
                    aria-expanded={cropMenuOpen}
                    onClick={() => setCropMenuOpen((prev) => !prev)}
                    className={`flex w-full items-center justify-between gap-2 rounded-xl border px-4 py-3 text-left text-sm transition ${
                      cropMenuOpen
                        ? 'border-harvest-primary bg-white text-harvest-ink ring-2 ring-harvest-primary/20'
                        : 'border-harvest-border bg-harvest-surface text-harvest-ink hover:border-harvest-primary/60'
                    }`}
                  >
                    <span className="flex min-w-0 items-center gap-2">
                      <Sprout className="h-4 w-4 shrink-0 text-harvest-primary" />
                      <span className="truncate font-medium">{form.cropType}</span>
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-harvest-muted transition-transform ${
                        cropMenuOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {cropMenuOpen && (
                    <div
                      role="listbox"
                      aria-labelledby="cropType"
                      className="absolute left-0 right-0 z-30 mt-2 overflow-hidden rounded-xl border border-harvest-border bg-white shadow-xl"
                    >
                      <div className="border-b border-harvest-border/80 bg-harvest-surface/60 p-2">
                        <div className="relative">
                          <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-harvest-muted" />
                          <input
                            ref={cropSearchInputRef}
                            type="text"
                            value={cropQuery}
                            onChange={(e) => setCropQuery(e.target.value)}
                            placeholder="पीक शोधा (उदा. कांदा, Onion, ऊस)..."
                            className="w-full rounded-lg border border-harvest-border bg-white py-1.5 pl-8 pr-7 text-xs text-harvest-ink placeholder:text-harvest-muted/70 focus:border-harvest-primary focus:outline-none"
                          />
                          {cropQuery && (
                            <button
                              type="button"
                              onClick={() => setCropQuery('')}
                              aria-label="शोध रिकामा करा"
                              className="absolute right-2 top-1/2 -translate-y-1/2 text-harvest-muted hover:text-harvest-ink"
                            >
                              <X className="h-3 w-3" />
                            </button>
                          )}
                        </div>
                      </div>

                      <div className="max-h-56 overflow-y-auto p-1.5">
                        {filteredCrops.length === 0 ? (
                          <p className="px-3 py-3 text-center text-xs text-harvest-muted">
                            "{cropQuery}" साठी पीक आढळले नाही
                          </p>
                        ) : (
                          filteredCrops.map((crop) => {
                            const isSelected = form.cropType === crop;
                            return (
                              <button
                                key={crop}
                                type="button"
                                role="option"
                                aria-selected={isSelected}
                                onClick={() => {
                                  setForm((prev) => ({ ...prev, cropType: crop }));
                                  setCropMenuOpen(false);
                                  setCropQuery('');
                                }}
                                className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm transition ${
                                  isSelected
                                    ? 'bg-harvest-primary/10 font-semibold text-harvest-primary'
                                    : 'text-harvest-ink hover:bg-harvest-surface'
                                }`}
                              >
                                <span>{crop}</span>
                                {isSelected && <Check className="h-4 w-4 shrink-0 text-harvest-primary" />}
                              </button>
                            );
                          })
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="message" className="mb-1.5 block text-sm font-semibold text-harvest-ink">
                  तुमचा प्रश्न / आवश्यक उत्पादन व सल्ला
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="उदा. कांद्याच्या ४५ दिवसांच्या पिकासाठी फवारणी व विद्राव्य खत मार्गदर्शन हवे आहे..."
                  className="w-full rounded-xl border border-harvest-border bg-harvest-surface px-4 py-3 text-sm text-harvest-ink focus:border-harvest-primary focus:outline-none focus:ring-2 focus:ring-harvest-primary/20"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="btn-primary w-full py-3.5 text-sm disabled:opacity-60"
              >
                <Send className="h-4 w-4" />
                {submitting ? 'नोंदणी होत आहे...' : 'चौकशी नोंदवा व WhatsApp लिंक मिळवा'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
