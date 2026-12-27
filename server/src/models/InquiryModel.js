import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = path.resolve(__dirname, '../data');
const DATA_FILE = path.join(DATA_DIR, 'inquiries.json');

function ensureStorage() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(DATA_FILE)) {
    fs.writeFileSync(DATA_FILE, '[]', 'utf8');
  }
}

export function getAllInquiries() {
  ensureStorage();
  try {
    const raw = fs.readFileSync(DATA_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function createInquiry({ farmerName, phone, village, cropType, productSlug = null, message = '' }) {
  ensureStorage();
  const inquiries = getAllInquiries();

  const record = {
    id: `inq-${crypto.randomUUID().slice(0, 8)}`,
    farmerName: String(farmerName).trim(),
    phone: String(phone).trim(),
    village: String(village || '').trim(),
    cropType: String(cropType || '').trim(),
    productSlug: productSlug ? String(productSlug).trim() : null,
    message: String(message || '').trim(),
    createdAt: new Date().toISOString()
  };

  inquiries.unshift(record);
  fs.writeFileSync(DATA_FILE, JSON.stringify(inquiries, null, 2), 'utf8');
  return record;
}
