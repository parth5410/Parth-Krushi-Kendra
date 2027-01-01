import { createContext, useCallback, useContext, useState } from 'react';
import { MessageCircle, X, ExternalLink, Send, CheckCircle2, AlertCircle } from 'lucide-react';
import { buildWhatsappLinks } from '../services/api.js';

const WhatsappContext = createContext(null);

export function WhatsappProvider({ children }) {
  const [messageText, setMessageText] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [sentNumbers, setSentNumbers] = useState([]);
  const [popupWarning, setPopupWarning] = useState(false);

  const openWhatsappPicker = useCallback((text = '') => {
    setMessageText(text);
    setSentNumbers([]);
    setPopupWarning(false);
    setIsOpen(true);
  }, []);

  const closePicker = useCallback(() => {
    setIsOpen(false);
  }, []);

  const links = buildWhatsappLinks(messageText);

  function markSent(number) {
    setSentNumbers((prev) => (prev.includes(number) ? prev : [...prev, number]));
  }

  function handleSendBoth() {
    setPopupWarning(false);
    const opened = [];
    let blocked = false;

    links.forEach((item) => {
      const win = window.open(item.url, '_blank', 'noopener,noreferrer');
      if (win) {
        opened.push(item.number);
      } else {
        blocked = true;
      }
    });

    if (opened.length > 0) {
      setSentNumbers((prev) => Array.from(new Set([...prev, ...opened])));
    }

    if (blocked) {
      setPopupWarning(true);
    } else {
      setIsOpen(false);
    }
  }

  return (
    <WhatsappContext.Provider value={{ openWhatsappPicker }}>
      {children}

      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm print:hidden"
          onClick={closePicker}
          role="dialog"
          aria-modal="true"
          aria-label="WhatsApp नंबर निवडा"
        >
          <div
            className="w-full max-w-md rounded-2xl border border-harvest-border bg-white p-6 shadow-elevated"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-harvest-primarySoft text-harvest-primary">
                  <MessageCircle className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-lg font-bold text-harvest-primary">
                    WhatsApp मार्गदर्शन व चौकशी
                  </h3>
                  <p className="text-xs text-harvest-muted">
                    खालील दोन्ही नंबरवर क्लिक करून स्वतंत्र किंवा एकत्र मेसेज पाठवा
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={closePicker}
                className="rounded-lg p-1.5 text-harvest-muted hover:bg-harvest-tint hover:text-harvest-ink"
                aria-label="बंद करा"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 space-y-2.5">
              {links.map((item) => {
                const isSent = sentNumbers.includes(item.number);
                return (
                  <a
                    key={item.number}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => markSent(item.number)}
                    className={`flex items-center justify-between rounded-xl border p-3.5 transition ${
                      isSent
                        ? 'border-emerald-400 bg-emerald-50/70'
                        : 'border-harvest-border bg-harvest-surface hover:border-harvest-primary hover:bg-harvest-primarySoft/50'
                    }`}
                  >
                    <div>
                      <p className="text-xs font-semibold text-harvest-muted">{item.labelMr}</p>
                      <p className="font-mono text-base font-bold text-harvest-primary">{item.display}</p>
                    </div>
                    <span
                      className={`inline-flex items-center gap-1 rounded-lg px-3 py-2 text-xs font-semibold text-white ${
                        isSent ? 'bg-emerald-700' : 'bg-harvest-primary'
                      }`}
                    >
                      {isSent ? <CheckCircle2 className="h-3.5 w-3.5" /> : <MessageCircle className="h-3.5 w-3.5" />}
                      {isSent ? 'उघडले' : 'पाठवा'}
                      <ExternalLink className="h-3 w-3" />
                    </span>
                  </a>
                );
              })}
            </div>

            {popupWarning && (
              <div className="mt-3 flex items-start gap-2 rounded-xl border border-amber-300 bg-amber-50 p-3 text-xs text-amber-900">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
                <span>
                  ब्राउझरने दुसरा टॅब ब्लॉक केला आहे. कृपया वरील <strong>+91 87882 48580</strong> वर थेट क्लिक करा.
                </span>
              </div>
            )}

            <button
              type="button"
              onClick={handleSendBoth}
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-harvest-secondary px-4 py-3 text-sm font-bold text-white transition hover:bg-harvest-secondaryHover"
            >
              <Send className="h-4 w-4" />
              दोन्ही नंबरवर मेसेज पाठवा (Send to Both)
            </button>
          </div>
        </div>
      )}
    </WhatsappContext.Provider>
  );
}

export function useWhatsapp() {
  const ctx = useContext(WhatsappContext);
  if (!ctx) {
    throw new Error('useWhatsapp must be used within a WhatsappProvider');
  }
  return ctx;
}
