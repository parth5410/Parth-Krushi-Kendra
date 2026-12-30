const API_BASE = '/api';

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {})
    },
    ...options
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || `Request failed (${response.status})`);
  }
  return data;
}

export function fetchHomeData() {
  return request('/home');
}

export function fetchCatalog({ category = 'all', brand = 'all', search = '' } = {}) {
  const params = new URLSearchParams();
  if (category && category !== 'all') params.set('category', category);
  if (brand && brand !== 'all') params.set('brand', brand);
  if (search && search.trim()) params.set('search', search.trim());
  const qs = params.toString();
  return request(`/products${qs ? `?${qs}` : ''}`);
}

export function fetchProductDetail(slug) {
  return request(`/products/${encodeURIComponent(slug)}`);
}

export function fetchContactInfo() {
  return request('/contact');
}

export function fetchSpraySchedule() {
  return request('/schedule');
}

export function submitFarmerInquiry(payload) {
  return request('/inquiries', {
    method: 'POST',
    body: JSON.stringify(payload)
  });
}

export const INSTAGRAM_PROFILE = {
  handle: '@parth_krushi_kendra',
  url: 'https://www.instagram.com/parth_krushi_kendra/'
};

export const WHATSAPP_NUMBERS = [
  {
    labelMr: 'मुख्य संपर्क (WhatsApp)',
    display: '+91 89994 82665',
    number: '918999482665'
  },
  {
    labelMr: 'गोदाम व ऑर्डर चौकशी (WhatsApp)',
    display: '+91 87882 48580',
    number: '918788248580'
  }
];

export function buildWhatsappLink(phoneNumber = '918999482665', text = '') {
  const base = `https://api.whatsapp.com/send?phone=${phoneNumber}`;
  return text ? `${base}&text=${encodeURIComponent(text)}` : base;
}

export function buildWhatsappLinks(text = '') {
  return WHATSAPP_NUMBERS.map((item) => ({
    ...item,
    url: buildWhatsappLink(item.number, text)
  }));
}
