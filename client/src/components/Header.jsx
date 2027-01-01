import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Phone, MessageCircle, Menu, X, MapPin, Instagram } from 'lucide-react';
import { INSTAGRAM_PROFILE } from '../services/api.js';
import { useWhatsapp } from './WhatsappProvider.jsx';

const NAV_ITEMS = [
  { to: '/', labelMr: 'मुख्यपृष्ठ', labelEn: 'Home', end: true },
  { to: '/products', labelMr: 'उत्पादने', labelEn: 'Products' },
  { to: '/schedule', labelMr: 'स्प्रे शेड्युल', labelEn: 'Spray Schedule' },
  { to: '/#brands', labelMr: 'अधिकृत ब्रँड्स', labelEn: 'Brands', isAnchor: true },
  { to: '/contact', labelMr: 'संपर्क', labelEn: 'Contact' }
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { openWhatsappPicker } = useWhatsapp();
  const whatsappMessage = 'नमस्कार मे. पार्थ कृषी केंद्र, मला कृषी उत्पादने व पीक मार्गदर्शनाबद्दल माहिती हवी आहे.';

  return (
    <header className="sticky top-0 z-40 border-b border-harvest-border bg-harvest-surface/95 backdrop-blur-md print:hidden">
      {/* Subtle Top Location Bar */}
      <div className="hidden border-b border-harvest-border/70 bg-harvest-primary text-white sm:block">
        <div className="container-shell flex items-center justify-between py-1.5 text-xs">
          <div className="flex items-center gap-2 font-medium">
            <MapPin className="h-3.5 w-3.5 text-amber-300" />
            <span>मानेगाव (वैराग), ता. बार्शी, जि. सोलापूर — अधिकृत कृषी सेवा केंद्र</span>
          </div>
          <div className="flex items-center gap-4 font-mono text-[11px]">
            <a href="tel:+918999482665" className="hover:text-amber-200 transition">
              +91 89994 82665
            </a>
            <span className="opacity-40">|</span>
            <a href="tel:+919767560013" className="hover:text-amber-200 transition">
              +91 97675 60013
            </a>
            <span className="opacity-40">|</span>
            <a href="tel:+918788248580" className="hover:text-amber-200 transition">
              +91 87882 48580
            </a>
            <span className="opacity-40">|</span>
            <a
              href={INSTAGRAM_PROFILE.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-pink-200 hover:text-white transition"
            >
              <Instagram className="h-3.5 w-3.5" />
              {INSTAGRAM_PROFILE.handle}
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="container-shell flex h-20 items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-3 shrink-0 group">
          <img
            src="/images/logo.png"
            alt="मे. पार्थ कृषी केंद्र लोगो"
            className="h-14 w-14 rounded-xl bg-white object-contain p-0.5 shadow-soft transition group-hover:scale-105"
          />
          <div className="leading-tight">
            <span className="block font-display text-lg font-extrabold text-harvest-primary sm:text-xl">
              मे. पार्थ कृषी केंद्र
            </span>
            <span className="block font-mono text-[11px] font-medium tracking-wide text-harvest-secondary">
              PARTH KRUSHI KENDRA
            </span>
          </div>
        </Link>

        {/* Desktop Nav Links */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          {NAV_ITEMS.map((item) =>
            item.isAnchor ? (
              <a
                key={item.to}
                href={item.to}
                className="rounded-xl px-4 py-2 text-sm font-semibold text-harvest-ink transition hover:bg-harvest-tint hover:text-harvest-primary"
              >
                {item.labelMr}
              </a>
            ) : (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `rounded-xl px-4 py-2 text-sm font-semibold transition ${
                    isActive
                      ? 'bg-harvest-primarySoft text-harvest-primary'
                      : 'text-harvest-ink hover:bg-harvest-tint hover:text-harvest-primary'
                  }`
                }
              >
                {item.labelMr}
              </NavLink>
            )
          )}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-2.5 lg:flex">
          <a href="tel:+918999482665" className="btn-outline px-4 py-2.5 text-xs">
            <Phone className="h-4 w-4" />
            कॉल करा
          </a>
          <button
            type="button"
            onClick={() => openWhatsappPicker(whatsappMessage)}
            className="btn-primary px-4 py-2.5 text-xs"
          >
            <MessageCircle className="h-4 w-4" />
            WhatsApp
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-harvest-border bg-white text-harvest-primary md:hidden"
          aria-label="Toggle Menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="border-t border-harvest-border bg-white md:hidden">
          <div className="container-shell flex flex-col gap-1 py-4">
            {NAV_ITEMS.map((item) =>
              item.isAnchor ? (
                <a
                  key={item.to}
                  href={item.to}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-4 py-3 text-sm font-semibold text-harvest-ink hover:bg-harvest-tint"
                >
                  {item.labelMr} <span className="ml-1 text-xs text-harvest-muted">({item.labelEn})</span>
                </a>
              ) : (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `rounded-xl px-4 py-3 text-sm font-semibold ${
                      isActive ? 'bg-harvest-primarySoft text-harvest-primary' : 'text-harvest-ink hover:bg-harvest-tint'
                    }`
                  }
                >
                  {item.labelMr} <span className="ml-1 text-xs text-harvest-muted">({item.labelEn})</span>
                </NavLink>
              )
            )}
            <div className="mt-2 flex items-center gap-2 border-t border-harvest-border pt-3 text-xs text-harvest-muted">
              <MapPin className="h-4 w-4 shrink-0 text-harvest-secondary" />
              <span>मानेगाव (वैराग), ता. बार्शी, जि. सोलापूर</span>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
