import { Phone, MessageCircle } from 'lucide-react';
import { useWhatsapp } from './WhatsappProvider.jsx';

export default function MobileDock() {
  const { openWhatsappPicker } = useWhatsapp();
  const whatsappMessage = 'नमस्कार मे. पार्थ कृषी केंद्र, मला उत्पादनाबद्दल माहिती हवी आहे.';

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-harvest-border bg-white/95 p-3 shadow-[0_-4px_20px_rgba(0,69,13,0.12)] backdrop-blur-md md:hidden print:hidden">
      <div className="grid grid-cols-2 gap-3">
        <a
          href="tel:+918999482665"
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-harvest-primary bg-harvest-primarySoft py-3 text-sm font-bold text-harvest-primary active:scale-[0.98]"
        >
          <Phone className="h-4 w-4" />
          कॉल करा
        </a>
        <button
          type="button"
          onClick={() => openWhatsappPicker(whatsappMessage)}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-harvest-primary py-3 text-sm font-bold text-white active:scale-[0.98]"
        >
          <MessageCircle className="h-4 w-4" />
          WhatsApp
        </button>
      </div>
    </div>
  );
}
