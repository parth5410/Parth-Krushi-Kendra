export const STORE_CONFIG = {
  storeNameMr: 'मे. पार्थ कृषी केंद्र',
  storeNameEn: 'Parth Krushi Kendra',
  taglineMr: 'शेतकऱ्यांचा विश्वासू कृषी मार्गदर्शक व अधिकृत विक्रेता',
  taglineEn: 'Trusted Agri Advisor & Authorized Dealer for Farmers',
  addressMr: 'मानेगाव (वैराग), ता. बार्शी, जि. सोलापूर - ४१३४०२',
  addressEn: 'Manegaon (Vairag), Tal. Barshi, Dist. Solapur - 413402',
  villageMr: 'मानेगाव (वैराग)',
  talukaMr: 'ता. बार्शी',
  districtMr: 'जि. सोलापूर',
  phones: [
    {
      labelMr: 'मुख्य संपर्क (WhatsApp)',
      labelEn: 'Primary / WhatsApp',
      display: '+91 89994 82665',
      tel: '+918999482665',
      whatsappNumber: '918999482665',
      primary: true
    },
    {
      labelMr: 'कृषी सल्ला व विक्री',
      labelEn: 'Consultation & Sales',
      display: '+91 97675 60013',
      tel: '+919767560013',
      whatsappNumber: '919767560013',
      primary: false
    },
    {
      labelMr: 'गोदाम व ऑर्डर चौकशी',
      labelEn: 'Stock & Order Desk',
      display: '+91 87882 48580',
      tel: '+918788248580',
      whatsappNumber: '918788248580',
      primary: false
    }
  ],
  primaryWhatsappUrl: 'https://api.whatsapp.com/send?phone=918999482665',
  primaryWhatsappNumber: '918999482665',
  instagram: {
    handle: '@parth_krushi_kendra',
    url: 'https://www.instagram.com/parth_krushi_kendra/'
  },
  whatsappNumbers: [
    {
      labelMr: 'मुख्य संपर्क (WhatsApp)',
      labelEn: 'Primary / WhatsApp',
      display: '+91 89994 82665',
      number: '918999482665'
    },
    {
      labelMr: 'गोदाम व ऑर्डर चौकशी (WhatsApp)',
      labelEn: 'Stock & Order Desk',
      display: '+91 87882 48580',
      number: '918788248580'
    }
  ],
  hoursMr: 'सोमवार ते शनिवार: सकाळी ८:०० ते सायंकाळी ७:३० | रविवार: सकाळी ८:३० ते दुपारी २:००',
  hoursEn: 'Mon – Sat: 8:00 AM – 7:30 PM | Sun: 8:30 AM – 2:00 PM',
  hoursStructured: [
    { dayMr: 'सोमवार – शनिवार', dayEn: 'Mon – Sat', time: '08:00 AM – 07:30 PM' },
    { dayMr: 'रविवार', dayEn: 'Sunday', time: '08:30 AM – 02:00 PM' }
  ],
  mapQueryUrl: 'https://www.google.com/maps/search/?api=1&query=Parth+Krushi+Kendra+Manegaon+Vairag+Barshi+Solapur+Maharashtra',
  mapDirectionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=Parth+Krushi+Kendra,+Manegaon,+Vairag,+Barshi,+Solapur,+Maharashtra+413402',
  mapEmbedUrl: 'https://maps.google.com/maps?q=Parth+Krushi+Kendra+Manegaon+Vairag+Barshi+Solapur+Maharashtra&t=&z=14&ie=UTF8&iwloc=&output=embed',
  coordinates: {
    lat: 18.0589,
    lng: 75.8009
  },
  images: {
    logo: '/images/logo.png',
    exterior: '/images/store-exterior.jpg',
    interior: '/images/store-interior.jpg'
  },
  highlights: [
    {
      titleMr: '१००% अस्सल व अधिकृत माल',
      titleEn: '100% Genuine Authorized Stock',
      descMr: '९ नामांकित कंपन्यांचे थेट अधिकृत वितरण केंद्र'
    },
    {
      titleMr: 'तज्ज्ञ पीक मार्गदर्शन',
      titleEn: 'Expert Crop Advisory',
      descMr: 'कांदा, ऊस, तूर, सोयाबीन व द्राक्ष पिकांसाठी अचूक मात्रा'
    },
    {
      titleMr: 'थेट फोन व WhatsApp मदत',
      titleEn: 'Direct Call & WhatsApp Support',
      descMr: 'उपलब्धता व वापराची माहिती तात्काळ थेट दुकानातून'
    }
  ],
  policyNoteMr: 'टीप: आमच्या धोरणानुसार ऑनलाइन किमती दर्शविल्या जात नाहीत. उपलब्धता, पॅक साईज आणि योग्य वापराच्या मार्गदर्शनासाठी कृपया थेट कॉल किंवा WhatsApp वर संपर्क साधा.'
};

export function buildWhatsappUrl(messageText, phoneNumber = STORE_CONFIG.primaryWhatsappNumber) {
  const encoded = encodeURIComponent(messageText);
  return `https://api.whatsapp.com/send?phone=${phoneNumber}&text=${encoded}`;
}

export function buildWhatsappUrls(messageText) {
  return STORE_CONFIG.whatsappNumbers.map((entry) => ({
    ...entry,
    url: buildWhatsappUrl(messageText, entry.number)
  }));
}
