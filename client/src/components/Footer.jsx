import { Link } from 'react-router-dom';
import { Phone, MessageCircle, MapPin, Clock, ShieldCheck, Instagram } from 'lucide-react';
import { INSTAGRAM_PROFILE } from '../services/api.js';
import { useWhatsapp } from './WhatsappProvider.jsx';

const PHONES = [
  { label: 'मुख्य / WhatsApp', display: '+91 89994 82665', tel: '+918999482665' },
  { label: 'कृषी सल्ला व विक्री', display: '+91 97675 60013', tel: '+919767560013' },
  { label: 'गोदाम व ऑर्डर चौकशी', display: '+91 87882 48580', tel: '+918788248580' }
];

export default function Footer() {
  const { openWhatsappPicker } = useWhatsapp();
  const whatsappMessage =
    'नमस्कार मे. पार्थ कृषी केंद्र, मानेगाव (वैराग). मला उत्पादनांची उपलब्धता आणि सल्ला हवा आहे.';

  return (
    <footer className="mt-16 border-t border-harvest-border bg-harvest-primary text-white pb-20 md:pb-0 print:hidden">
      <div className="container-shell py-12">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Store Identity */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img
                src="/images/logo.png"
                alt="मे. पार्थ कृषी केंद्र"
                className="h-14 w-14 rounded-xl border border-white/30 bg-white object-contain p-0.5"
              />
              <div>
                <h3 className="font-display text-lg font-bold text-white">मे. पार्थ कृषी केंद्र</h3>
                <p className="font-mono text-[11px] uppercase tracking-wider text-emerald-200">
                  Parth Krushi Kendra
                </p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-emerald-100/90">
              शेतकरी बांधवांसाठी १००% अस्सल खते, सुधारित बियाणे, कीटकनाशके, बुरशीनाशके व बॅटरी फवारणी पंपांचे अधिकृत केंद्र.
            </p>
            <div className="inline-flex items-center gap-2 rounded-lg border border-emerald-700 bg-emerald-950/40 px-3 py-1.5 text-xs text-amber-200">
              <ShieldCheck className="h-4 w-4" />
              <span>९ नामांकित ब्रँड्सचे अधिकृत विक्रेते</span>
            </div>
          </div>

          {/* Quick Navigation */}
          <div>
            <h4 className="mb-4 font-mono text-xs uppercase tracking-widest text-amber-300">
              महत्त्वाचे दुवे
            </h4>
            <ul className="space-y-2.5 text-sm text-emerald-100">
              <li>
                <Link to="/" className="hover:text-white transition">
                  मुख्यपृष्ठ (Home)
                </Link>
              </li>
              <li>
                <Link to="/products" className="hover:text-white transition">
                  सर्व उत्पादने (Catalog)
                </Link>
              </li>
              <li>
                <Link to="/products?category=fertilizers" className="hover:text-white transition">
                  खते व विद्राव्य अन्नद्रव्ये
                </Link>
              </li>
              <li>
                <Link to="/products?category=pesticides" className="hover:text-white transition">
                  कीटकनाशके व बुरशीनाशके
                </Link>
              </li>
              <li>
                <Link to="/products?category=seeds" className="hover:text-white transition">
                  सुधारित बियाणे
                </Link>
              </li>
              <li>
                <Link to="/products?category=sprayers" className="hover:text-white transition">
                  फवारणी पंप व अवजारे
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition">
                  दुकान पत्ता व संपर्क
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Phones */}
          <div>
            <h4 className="mb-4 font-mono text-xs uppercase tracking-widest text-amber-300">
              संपर्क क्रमांक
            </h4>
            <ul className="space-y-3 text-sm">
              {PHONES.map((phone) => (
                <li key={phone.tel}>
                  <a
                    href={`tel:${phone.tel}`}
                    className="group flex items-start gap-2.5 rounded-xl border border-emerald-800/80 bg-emerald-950/30 p-2.5 transition hover:border-amber-300/60"
                  >
                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
                    <div>
                      <span className="block font-mono text-sm font-semibold text-white group-hover:text-amber-200">
                        {phone.display}
                      </span>
                      <span className="block text-[11px] text-emerald-200/80">{phone.label}</span>
                    </div>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Address & Hours */}
          <div className="space-y-4">
            <h4 className="font-mono text-xs uppercase tracking-widest text-amber-300">
              पत्ता व वेळ
            </h4>
            <div className="flex items-start gap-2.5 text-sm text-emerald-100">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
              <div>
                <p className="font-semibold text-white">मानेगाव (वैराग), ता. बार्शी</p>
                <p>जि. सोलापूर - ४१३४०२, महाराष्ट्र</p>
                <p className="mt-1 text-xs text-emerald-200/80">
                  Manegaon (Vairag), Tal. Barshi, Dist. Solapur
                </p>
              </div>
            </div>
            <div className="flex items-start gap-2.5 text-sm text-emerald-100">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
              <div>
                <p>सोम – शनि: स. ८:०० ते सायं. ७:३०</p>
                <p>रविवार: स. ८:३० ते दु. २:००</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => openWhatsappPicker(whatsappMessage)}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-amber-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-amber-700"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp वर मेसेज करा
            </button>
            <a
              href={INSTAGRAM_PROFILE.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-emerald-700 bg-emerald-950/50 px-4 py-2.5 text-sm font-semibold text-pink-200 transition hover:bg-emerald-900"
            >
              <Instagram className="h-4 w-4" />
              Instagram: {INSTAGRAM_PROFILE.handle}
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-emerald-800/80 pt-6 text-center text-xs text-emerald-200/80 sm:flex-row sm:text-left">
          <p>© {new Date().getFullYear()} मे. पार्थ कृषी केंद्र, मानेगाव (वैराग). सर्व हक्क राखीव.</p>
          <p>ऑनलाइन विक्री किंवा किमती दर्शविल्या जात नाहीत — थेट दुकानातूनच अस्सल मार्गदर्शन व वितरण.</p>
        </div>
      </div>
    </footer>
  );
}
