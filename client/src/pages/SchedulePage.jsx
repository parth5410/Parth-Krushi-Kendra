import { useMemo, useState } from 'react';
import {
  CalendarDays,
  Droplets,
  Search,
  Printer,
  MessageCircle,
  Sprout,
  Info,
  X,
  Clock,
  RotateCcw
} from 'lucide-react';
import { fetchSpraySchedule } from '../services/api.js';
import { useAsyncData, useDocumentTitle } from '../hooks/index.js';
import { useWhatsapp } from '../components/WhatsappProvider.jsx';

export default function SchedulePage() {
  useDocumentTitle('स्प्रे शेड्युल २०२६-२०२७');
  const [search, setSearch] = useState('');
  const [filterMode, setFilterMode] = useState('all'); // 'all' | 'drip' | 'major' | 'gap'

  const { data, loading, error } = useAsyncData(() => fetchSpraySchedule(), [], {
    initialData: { meta: null, rows: [] },
    errorMessage: 'शेड्युल लोड करताना अडचण आली.'
  });

  const filteredRows = useMemo(() => {
    const q = search.trim().toLowerCase();
    return data.rows.filter((row) => {
      if (filterMode === 'drip' && !row.drip) return false;
      if (filterMode === 'major' && !row.disease.includes('मोठा स्प्रे')) return false;
      if (filterMode === 'gap' && row.disease !== 'गॅप') return false;

      if (!q) return true;
      return (
        String(row.day).includes(q) ||
        row.disease.toLowerCase().includes(q) ||
        row.medicine.toLowerCase().includes(q) ||
        row.dosage.toLowerCase().includes(q) ||
        row.drip.toLowerCase().includes(q) ||
        row.note.toLowerCase().includes(q)
      );
    });
  }, [data.rows, search, filterMode]);

  const counts = useMemo(() => {
    let drip = 0;
    let major = 0;
    let gap = 0;
    for (const row of data.rows) {
      if (row.drip) drip += 1;
      if (row.disease.includes('मोठा स्प्रे')) major += 1;
      if (row.disease === 'गॅप') gap += 1;
    }
    return { all: data.rows.length, drip, major, gap };
  }, [data.rows]);

  const hasFilters = search.trim() !== '' || filterMode !== 'all';

  const { openWhatsappPicker } = useWhatsapp();
  const whatsappMessage = 'नमस्कार मे. पार्थ कृषी केंद्र, मला २०२६-२०२७ स्प्रे आणि ड्रीप शेड्युल बद्दल मार्गदर्शन हवे आहे.';

  if (loading) {
    return (
      <div className="container-shell py-24 text-center">
        <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-harvest-primary/20 border-t-harvest-primary" />
        <p className="mt-4 text-sm text-harvest-muted">स्प्रे शेड्युल लोड होत आहे...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container-shell py-20 text-center">
        <div className="card-harvest mx-auto max-w-md p-8">
          <p className="text-sm font-semibold text-red-700">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container-shell py-10 sm:py-12 print:max-w-none print:px-0 print:py-0">
      {/* Print-Only Professional Letterhead */}
      <div className="hidden print:block mb-4 border-b-2 border-harvest-primary pb-3">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <img
              src="/images/logo.png"
              alt="मे. पार्थ कृषी केंद्र"
              className="h-16 w-16 rounded-xl bg-white object-contain p-0.5"
            />
            <div>
              <h2 className="font-display text-2xl font-extrabold text-harvest-primary leading-tight">
                मे. पार्थ कृषी केंद्र, वैराग
              </h2>
              <p className="text-[11px] font-semibold text-harvest-secondary">
                मानेगाव (वैराग), ता. बार्शी, जि. सोलापूर — अस्सल खते, बियाणे व कीटकनाशके विक्रेते
              </p>
            </div>
          </div>
          <div className="text-right text-[11px] font-mono text-gray-800 leading-snug">
            <p className="font-bold text-harvest-primary">संपर्क / WhatsApp</p>
            <p>+91 89994 82665</p>
            <p>+91 97675 60013 | +91 87882 48580</p>
          </div>
        </div>
        <div className="mt-2.5 flex items-center justify-between rounded-lg bg-harvest-primary px-3 py-1.5 text-white">
          <span className="font-display text-sm font-bold">
            {data.meta?.title || '2026-2027 स्प्रे शेड्युल — पार्थ कृषि केंद्र, वैराग'}
          </span>
          <span className="font-mono text-[11px]">
            एकूण दिवस: १ ते ६४ | ड्रीप व फवारणी वेळापत्रक
          </span>
        </div>
      </div>

      {/* Screen Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-harvest-border pb-6 md:flex-row md:items-end print:hidden">
        <div>
          <span className="badge-mono inline-flex items-center gap-1.5">
            <CalendarDays className="h-3.5 w-3.5" />
            २०२६-२०२७ अधिकृत वेळापत्रक
          </span>
          <h1 className="mt-3 font-display text-3xl font-extrabold text-harvest-primary sm:text-4xl">
            {data.meta?.title || '2026-2027 स्प्रे शेड्युल — पार्थ कृषि केंद्र, वैराग'}
          </h1>
          <p className="mt-1.5 text-sm text-harvest-muted">
            दिवस १ ते ६४ पर्यंत संपूर्ण फवारणी व ड्रीप एप्लीकेशन शेड्युल (रोग, औषधाचे नाव, प्रमाण आणि पाणी).
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 print:hidden">
          <button
            type="button"
            onClick={() => window.print()}
            className="btn-outline px-4 py-2.5 text-xs"
          >
            <Printer className="h-4 w-4" />
            प्रिंट / PDF
          </button>
          <button
            type="button"
            onClick={() => openWhatsappPicker(whatsappMessage)}
            className="btn-primary px-4 py-2.5 text-xs"
          >
            <MessageCircle className="h-4 w-4" />
            WhatsApp सल्ला
          </button>
        </div>
      </div>

      {/* Search & Filter Bar */}
      <div className="mt-6 rounded-2xl border border-harvest-border bg-white p-4 shadow-soft sm:p-5 print:hidden">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-harvest-muted" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="दिवस (उदा. 10), रोग (डावणी, थ्रिप्स, भुरी) किंवा औषधाचे नाव शोधा..."
              className="w-full rounded-xl border border-harvest-border bg-harvest-surface py-2.5 pl-10 pr-9 text-sm text-harvest-ink placeholder:text-harvest-muted/70 focus:border-harvest-primary focus:bg-white focus:outline-none focus:ring-2 focus:ring-harvest-primary/20"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-harvest-muted hover:bg-harvest-border/40 hover:text-harvest-ink"
                aria-label="Clear search"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <div className="flex items-center justify-between gap-2 lg:justify-end">
            <span className="rounded-lg border border-harvest-border bg-harvest-surface px-3 py-2 font-mono text-xs font-semibold text-harvest-primary">
              दाखवलेले: {filteredRows.length} / {data.rows.length} दिवस
            </span>
            {hasFilters && (
              <button
                type="button"
                onClick={() => {
                  setSearch('');
                  setFilterMode('all');
                }}
                className="inline-flex items-center gap-1.5 rounded-lg border border-harvest-border px-3 py-2 text-xs font-semibold text-harvest-muted transition hover:border-red-300 hover:bg-red-50 hover:text-red-700"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                रीसेट
              </button>
            )}
          </div>
        </div>

        {/* Segmented Filter Tabs */}
        <div className="mt-3.5 border-t border-harvest-border/70 pt-3.5">
          <div className="grid grid-cols-2 gap-2 rounded-xl border border-harvest-border/80 bg-harvest-surface/70 p-1.5 sm:grid-cols-4">
            {[
              { id: 'all', label: 'सर्व दिवस', count: counts.all, icon: CalendarDays },
              { id: 'drip', label: 'ड्रीप एप्लीकेशन', count: counts.drip, icon: Droplets },
              { id: 'major', label: 'मोठे स्प्रे (१ ते ४)', count: counts.major, icon: Sprout },
              { id: 'gap', label: 'गॅप दिवस', count: counts.gap, icon: Clock }
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = filterMode === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilterMode(tab.id)}
                  className={`flex w-full items-center justify-between gap-2 rounded-lg px-3.5 py-2.5 text-xs font-semibold focus:outline-none focus-visible:ring-2 focus-visible:ring-harvest-primary/40 ${
                    isActive
                      ? 'bg-harvest-primary text-white shadow-sm hover:bg-harvest-primary hover:text-white focus:text-white'
                      : 'bg-white/70 text-harvest-ink hover:bg-white hover:text-harvest-primary'
                  }`}
                >
                  <span className="inline-flex min-w-0 items-center gap-2">
                    <Icon className="h-4 w-4 shrink-0" />
                    <span className="truncate">{tab.label}</span>
                  </span>
                  <span
                    className={`shrink-0 rounded-full px-2 py-0.5 font-mono text-[11px] leading-none ${
                      isActive
                        ? 'bg-white/20 text-white'
                        : 'border border-harvest-border/80 bg-white text-harvest-muted'
                    }`}
                  >
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Important Note Banner */}
      <div className="mt-4 flex items-start gap-2.5 rounded-2xl border border-harvest-border bg-harvest-secondarySoft px-4 py-3 text-xs leading-relaxed text-harvest-ink print:mt-0 print:mb-3 print:rounded-lg print:px-3 print:py-2 print:text-[11px]">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-harvest-secondary print:h-3.5 print:w-3.5" />
        <p>
          <strong>महत्त्वाची सूचना:</strong> मोठे स्प्रे हे इएसएस (ESS) ने किंवा ब्लोअरने घेणे गरजेचे आहे. जेवढे पाणी असेल त्याप्रमाणे पाण्याचा पीएच (pH) तपासण्यासाठी योग्य औषध वापरावे.
        </p>
      </div>

      {/* Desktop & Print Table */}
      <div className="mt-6 hidden overflow-hidden rounded-2xl border border-harvest-border bg-white shadow-soft md:block print:mt-0 print:block print:overflow-visible print:rounded-none print:border-gray-300 print:shadow-none">
        <div className="overflow-x-auto print:overflow-visible">
          <table className="w-full border-collapse text-left text-sm print:text-[11px]">
            <thead>
              <tr className="border-b border-harvest-border bg-harvest-primary text-white print:border-gray-400">
                <th className="w-16 px-4 py-3.5 font-bold print:w-10 print:px-2 print:py-2 print:text-center">दिवस</th>
                <th className="w-40 px-4 py-3.5 font-bold print:w-28 print:px-2 print:py-2">रोग / अवस्था</th>
                <th className="px-4 py-3.5 font-bold print:px-2 print:py-2">औषधाचे नाव / प्रमाण</th>
                <th className="w-28 px-4 py-3.5 font-bold print:w-20 print:px-2 print:py-2 print:text-center">पाणी</th>
                <th className="px-4 py-3.5 font-bold print:w-52 print:px-2 print:py-2">2026-2027 ड्रीप एप्लीकेशन / विशेष टीप</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-harvest-border/70 print:divide-gray-300">
              {filteredRows.map((row) => {
                const isGap = row.disease === 'गॅप';
                const isMajor = row.disease.includes('मोठा स्प्रे');
                return (
                  <tr
                    key={row.day}
                    className={`transition ${
                      isMajor
                        ? 'bg-amber-50/80 hover:bg-amber-50'
                        : isGap
                        ? 'bg-harvest-tint/40 text-harvest-muted hover:bg-harvest-tint/70'
                        : 'hover:bg-harvest-surface'
                    }`}
                  >
                    <td className="px-4 py-3.5 align-top print:border-r print:border-gray-200 print:px-2 print:py-1.5 print:text-center">
                      <span
                        className={`inline-flex h-8 w-8 items-center justify-center rounded-lg font-mono text-xs font-bold print:h-6 print:w-6 print:rounded print:text-[11px] ${
                          isMajor
                            ? 'bg-harvest-secondary text-white'
                            : isGap
                            ? 'bg-harvest-border/60 text-harvest-muted'
                            : 'bg-harvest-primarySoft text-harvest-primary'
                        }`}
                      >
                        {row.day}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 align-top font-bold text-harvest-primary print:border-r print:border-gray-200 print:px-2 print:py-1.5">
                      {row.disease}
                    </td>
                    <td className="px-4 py-3.5 align-top print:border-r print:border-gray-200 print:px-2 print:py-1.5">
                      {row.medicine ? (
                        <div>
                          <p className="font-semibold text-harvest-ink">{row.medicine}</p>
                          {row.dosage && (
                            <p className="mt-1 inline-block rounded-md bg-harvest-tint px-2 py-0.5 font-mono text-xs font-medium text-harvest-primary print:mt-0.5 print:bg-transparent print:px-0 print:py-0 print:text-[10px] print:font-bold">
                              प्रमाण: {row.dosage}
                            </p>
                          )}
                        </div>
                      ) : (
                        <span className="text-xs text-harvest-muted">—</span>
                      )}
                    </td>
                    <td className="px-4 py-3.5 align-top font-mono text-xs font-semibold text-harvest-ink print:border-r print:border-gray-200 print:px-2 print:py-1.5 print:text-center print:text-[10px]">
                      {row.water || '—'}
                    </td>
                    <td className="px-4 py-3.5 align-top text-xs leading-relaxed print:px-2 print:py-1.5 print:text-[10px] print:leading-snug">
                      {row.drip && (
                        <p className="flex items-start gap-1.5 font-semibold text-emerald-800">
                          <Droplets className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-700 print:hidden" />
                          <span>{row.drip}</span>
                        </p>
                      )}
                      {row.note && (
                        <p className={`${row.drip ? 'mt-1.5 print:mt-0.5' : ''} flex items-start gap-1.5 text-harvest-secondary font-medium`}>
                          <Sprout className="mt-0.5 h-3.5 w-3.5 shrink-0 print:hidden" />
                          <span>{row.note}</span>
                        </p>
                      )}
                      {!row.drip && !row.note && <span className="text-harvest-muted">—</span>}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Print-Only Footer */}
      <div className="hidden print:flex mt-4 items-center justify-between border-t border-gray-300 pt-2 text-[10px] text-gray-600">
        <span>मे. पार्थ कृषी केंद्र, मानेगाव (वैराग), ता. बार्शी, जि. सोलापूर</span>
        <span>अधिकृत कृषी सल्ला व औषध उपलब्धतेसाठी संपर्क: +91 89994 82665</span>
      </div>

      {/* Mobile Cards (Screen Only) */}
      <div className="mt-6 space-y-3 md:hidden print:hidden">
        {filteredRows.map((row) => {
          const isMajor = row.disease.includes('मोठा स्प्रे');
          return (
            <div
              key={row.day}
              className={`rounded-2xl border p-4 shadow-soft ${
                isMajor ? 'border-amber-300 bg-amber-50/70' : 'border-harvest-border bg-white'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-harvest-primary font-mono text-xs font-bold text-white">
                    {row.day}
                  </span>
                  <span className="font-display text-base font-bold text-harvest-primary">
                    {row.disease}
                  </span>
                </div>
                {row.water && (
                  <span className="rounded-full border border-harvest-border bg-harvest-tint px-2.5 py-0.5 font-mono text-[11px] font-semibold text-harvest-ink">
                    पाणी: {row.water}
                  </span>
                )}
              </div>

              {row.medicine && (
                <div className="mt-3 rounded-xl bg-harvest-surface p-3">
                  <p className="text-sm font-semibold text-harvest-ink">{row.medicine}</p>
                  {row.dosage && (
                    <p className="mt-1 font-mono text-xs font-bold text-harvest-primary">
                      प्रमाण: {row.dosage}
                    </p>
                  )}
                </div>
              )}

              {row.drip && (
                <p className="mt-2.5 flex items-start gap-1.5 text-xs font-semibold text-emerald-800">
                  <Droplets className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-700" />
                  <span>ड्रीप: {row.drip}</span>
                </p>
              )}

              {row.note && (
                <p className="mt-2 flex items-start gap-1.5 text-xs font-medium text-harvest-secondary">
                  <Sprout className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                  <span>{row.note}</span>
                </p>
              )}
            </div>
          );
        })}
      </div>

      {filteredRows.length === 0 && (
        <div className="mt-6 rounded-2xl border border-harvest-border bg-white p-10 text-center text-sm text-harvest-muted">
          शोधलेल्या नावाप्रमाणे कोणतीही नोंद आढळली नाही.
        </div>
      )}
    </div>
  );
}
