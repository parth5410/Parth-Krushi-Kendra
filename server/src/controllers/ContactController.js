import { STORE_CONFIG, buildWhatsappUrl, buildWhatsappUrls } from '../config/storeConfig.js';
import { createInquiry, getAllInquiries } from '../models/InquiryModel.js';
import { getProductBySlug } from '../models/ProductModel.js';

export const ContactController = {
  showStore(_req, res) {
    res.json({
      success: true,
      store: STORE_CONFIG
    });
  },

  listInquiries(_req, res) {
    const inquiries = getAllInquiries();
    res.json({
      success: true,
      total: inquiries.length,
      inquiries
    });
  },

  submitInquiry(req, res) {
    const { farmerName, phone, village, cropType, productSlug, message } = req.body || {};

    if (!farmerName || String(farmerName).trim().length < 2) {
      return res.status(400).json({
        success: false,
        message: 'कृपया शेतकऱ्याचे पूर्ण नाव प्रविष्ट करा (Please enter farmer name).'
      });
    }

    const digitsOnly = String(phone || '').replace(/\D/g, '');
    if (digitsOnly.length < 10) {
      return res.status(400).json({
        success: false,
        message: 'कृपया वैध १० अंकी मोबाईल नंबर प्रविष्ट करा (Please enter a valid 10-digit phone number).'
      });
    }

    if (!village || String(village).trim().length < 2) {
      return res.status(400).json({
        success: false,
        message: 'कृपया गावाचे नाव प्रविष्ट करा (Please enter village name).'
      });
    }

    const inquiry = createInquiry({
      farmerName,
      phone: String(phone).trim(),
      village,
      cropType: cropType || 'सामान्य चौकशी',
      productSlug: productSlug || null,
      message: message || ''
    });

    const product = inquiry.productSlug ? getProductBySlug(inquiry.productSlug) : null;
    const lines = [
      'नमस्कार मे. पार्थ कृषी केंद्र, मानेगाव (वैराग),',
      `शेतकऱ्याचे नाव: ${inquiry.farmerName}`,
      `मोबाईल: ${inquiry.phone}`,
      `गाव: ${inquiry.village}`,
      `पीक: ${inquiry.cropType}`
    ];

    if (product) {
      lines.push(`उत्पादन: ${product.nameMr} (${product.nameEn})`);
    }
    if (inquiry.message) {
      lines.push(`संदेश: ${inquiry.message}`);
    }
    lines.push('कृपया उपलब्धता व योग्य वापराबाबत मार्गदर्शन करावे.');

    const text = lines.join('\n');
    const whatsappUrl = buildWhatsappUrl(text);
    const whatsappUrls = buildWhatsappUrls(text);

    res.status(201).json({
      success: true,
      message: 'तुमची चौकशी नोंदवली गेली आहे. थेट संवादासाठी WhatsApp वर पाठवा.',
      inquiry,
      whatsappUrl,
      whatsappUrls
    });
  }
};
