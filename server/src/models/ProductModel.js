import { getBrandById } from './BrandModel.js';
import { getCategoryBySlug } from './CategoryModel.js';
import { EXTRA_COMPANY_PRODUCTS } from '../data/companyProducts.js';
import { STORE_INVENTORY_PRODUCTS } from '../data/storeInventory.js';
import { COMPANY_CATALOG_UPDATES } from '../data/companyCatalogUpdates.js';
import { EXCEL_CATALOG_PRODUCTS } from '../data/excelCatalogProducts.js';
import { FERTILIZER_CATALOG_PRODUCTS } from '../data/fertilizerCatalogProducts.js';

/**
 * Product Schema (No Online Pricing / No "दर विचारा")
 * Farmers view technical specs, pack sizes, and dosage guides,
 * then contact the store directly via Call or WhatsApp.
 */
export const PRODUCTS = [
  // --- Fertilizers & Water-Soluble Nutrients ---
  {
    id: 'prod-mahadhan-191919',
    slug: 'mahadhan-19-19-19-soluble',
    nameMr: 'महाधन १९:१९:१९ विद्राव्य खत',
    nameEn: 'Mahadhan 19:19:19 Water-Soluble NPK',
    brandId: 'mahadhan',
    categorySlug: 'fertilizers',
    formulation: '100% Water Soluble Crystal Powder (N:19% P:19% K:19%)',
    summaryMr: 'पिकाच्या सुरुवातीच्या जोमदार वाढीसाठी, मुळांचा विकास व हिरवेपणा वाढवण्यासाठी संतुलित विद्राव्य खत.',
    recommendedCrops: ['कांदा (Onion)', 'ऊस (Sugarcane)', 'द्राक्ष (Grapes)', 'भाजीपाला (Vegetables)', 'तूर (Tur)'],
    packSizes: ['1 kg', '5 kg', '25 kg'],
    dosageGuide: [
      {
        stageMr: 'सुरुवातीची वाढ (Vegetative)',
        recommendation: 'Mahadhan 19:19:19 फवारणीसाठी',
        dosage: '5g per Liter water'
      },
      {
        stageMr: 'ठिबक सिंचन (Drip Application)',
        recommendation: 'Mahadhan 19:19:19 एकरी',
        dosage: '3 - 5 kg per Acre'
      },
      {
        stageMr: 'फुलोरा अवस्था (Flowering)',
        recommendation: '0:52:34 + Boron / Micronutrients',
        dosage: '4 - 5g per Liter water'
      }
    ],
    inStock: true,
    featured: true,
    image: '/images/cat_fertilizers.jpg'
  },
  {
    id: 'prod-mahadhan-05234',
    slug: 'mahadhan-0-52-34-mono-potassium-phosphate',
    nameMr: 'महाधन ०:५२:३४ (MKP) विद्राव्य खत',
    nameEn: 'Mahadhan 0:52:34 Mono Potassium Phosphate',
    brandId: 'mahadhan',
    categorySlug: 'fertilizers',
    formulation: 'Water Soluble Powder (P:52% K:34%)',
    summaryMr: 'फुलोरा अवस्था मजबूत करण्यासाठी, फळधारणा वाढवण्यासाठी व कांद्याची साईज सुधारण्यासाठी उपयुक्त.',
    recommendedCrops: ['कांदा (Onion)', 'डाळिंब (Pomegranate)', 'द्राक्ष (Grapes)', 'तूर (Tur)', 'टोमॅटो (Tomato)'],
    packSizes: ['1 kg', '5 kg', '25 kg'],
    dosageGuide: [
      {
        stageMr: 'फुलोरा पूर्व अवस्था (Pre-Flowering)',
        recommendation: '0:52:34 + चिलेटेड बोरॉन',
        dosage: '4 - 5g per Liter water'
      },
      {
        stageMr: 'फळ/कांदा पोसण्याची अवस्था (Bulb/Fruit Dev)',
        recommendation: 'ठिबकद्वारे एकरी वापर',
        dosage: '4 - 5 kg per Acre'
      }
    ],
    inStock: true,
    featured: true,
    image: '/images/cat_fertilizers.jpg'
  },
  {
    id: 'prod-fertis-hydra',
    slug: 'fertis-hydra-soluble-nutrition',
    nameMr: 'फर्टिस हायड्रा (Fertis HYDRA) पोषण खत',
    nameEn: 'Fertis HYDRA Soluble Plant Nutrition',
    brandId: 'mahadhan',
    categorySlug: 'fertilizers',
    formulation: 'Advanced Soluble Micronutrient & NPK Booster',
    summaryMr: 'ताण सहन करण्याची क्षमता वाढवून पिकाची झपाट्याने कायिक वाढ करणारे विशेष विद्राव्य अन्नद्रव्य.',
    recommendedCrops: ['कांदा (Onion)', 'ऊस (Sugarcane)', 'सोयाबीन (Soybean)', 'भाजीपाला (Vegetables)'],
    packSizes: ['1 kg', '5 kg'],
    dosageGuide: [
      {
        stageMr: 'सुरुवातीची वाढ (Vegetative)',
        recommendation: 'Fertis HYDRA फवारणीसाठी',
        dosage: '5g per Liter water'
      },
      {
        stageMr: 'फुलोरा अवस्था (Flowering)',
        recommendation: '0:52:34 + Boron / Micronutrients',
        dosage: '4 - 5g per Liter water'
      }
    ],
    inStock: true,
    featured: false,
    image: '/images/cat_fertilizers.jpg'
  },
  {
    id: 'prod-jay-kisan-npk',
    slug: 'jay-kisan-soil-nutrition-npk',
    nameMr: 'जय किसान दाणेदार NPK व माती पोषण खत',
    nameEn: 'Jay Kisan Granular NPK Soil Nutrition',
    brandId: 'jay-kisan',
    categorySlug: 'fertilizers',
    formulation: 'Balanced Granular Basal Fertilizer',
    summaryMr: 'बेसल डोससाठी उत्तम दाणेदार खत जे मातीतील अन्नद्रव्यांची उपलब्धता दीर्घकाळ टिकवून ठेवते.',
    recommendedCrops: ['ऊस (Sugarcane)', 'कांदा (Onion)', 'गहू (Wheat)', 'हरभरा (Gram)'],
    packSizes: ['25 kg', '50 kg'],
    dosageGuide: [
      {
        stageMr: 'लागवडीपूर्वी / बेसल डोस (Basal)',
        recommendation: 'माती परीक्षणाप्रमाणे पेरणीवेळी द्यावे',
        dosage: '50 - 100 kg per Acre'
      },
      {
        stageMr: 'बाळभरणी / दुसरा हप्ता (Top Dressing)',
        recommendation: 'ओलाव्याच्या वेळी जमिनीत मिसळावे',
        dosage: '50 kg per Acre'
      }
    ],
    inStock: true,
    featured: false,
    image: '/images/cat_fertilizers.jpg'
  },
  {
    id: 'prod-ipl-mop-potash',
    slug: 'ipl-muriate-of-potash',
    nameMr: 'आयपीएल पोटॅश (IPL Potash / MOP)',
    nameEn: 'IPL Muriate of Potash (Specialty Grade)',
    brandId: 'ipl',
    categorySlug: 'fertilizers',
    formulation: 'Granular Potash Fertilizer (K2O: 60%)',
    summaryMr: 'कांद्याची टिकाऊ क्षमता, उसाचा उतारा व दाण्यांची चमक वाढवणारे अस्सल आयपीएल पोटॅश.',
    recommendedCrops: ['कांदा (Onion)', 'ऊस (Sugarcane)', 'द्राक्ष (Grapes)', 'तूर (Tur)'],
    packSizes: ['25 kg', '50 kg'],
    dosageGuide: [
      {
        stageMr: 'बेसल डोस (Basal Application)',
        recommendation: 'लागवडीच्या वेळी मातीत मिसळावे',
        dosage: '25 - 50 kg per Acre'
      },
      {
        stageMr: 'वाढीची व फळपोस अवस्था (Fruit Filling)',
        recommendation: 'उसाची बांधणी / कांदा पोसताना',
        dosage: '25 kg per Acre'
      }
    ],
    inStock: true,
    featured: true,
    image: '/images/cat_fertilizers.jpg'
  },

  // --- Certified Hybrid Seeds ---
  {
    id: 'prod-bayer-hybrid-maize',
    slug: 'bayer-dekalb-hybrid-maize-seed',
    nameMr: 'बायर डेकाल्ब संकरित मका बियाणे',
    nameEn: 'Bayer DEKALB Certified Hybrid Maize Seed',
    brandId: 'bayer',
    categorySlug: 'seeds',
    formulation: 'Certified Treated Hybrid Seed',
    summaryMr: 'अधिक कणसांची लांबी, मजबूत खोड आणि बार्शी परिसरातील हवामानास अनुकूल अधिक उत्पादन देणारे मका बियाणे.',
    recommendedCrops: ['खरीप मका (Kharif Maize)', 'रब्बी मका (Rabi Maize)'],
    packSizes: ['2 kg', '4 kg', '5 kg'],
    dosageGuide: [
      {
        stageMr: 'पेरणीचे प्रमाण (Seed Rate)',
        recommendation: 'ओळीतील अंतर ६० सेमी x २० सेमी',
        dosage: '6 - 8 kg per Acre'
      },
      {
        stageMr: 'सुरुवातीची वाढ (Vegetative)',
        recommendation: 'महाधन १९:१९:१९ फवारणी / खत व्यवस्थापन',
        dosage: '5g per Liter water'
      }
    ],
    inStock: true,
    featured: true,
    image: '/images/cat_seeds.jpg'
  },
  {
    id: 'prod-bayer-hybrid-vegetable-seeds',
    slug: 'bayer-seminis-hybrid-vegetable-seeds',
    nameMr: 'बायर सेमिनिस सुधारित भाजीपाला बियाणे',
    nameEn: 'Bayer Seminis Hybrid Vegetable Seeds',
    brandId: 'bayer',
    categorySlug: 'seeds',
    formulation: 'High-Germination F1 Hybrid Seed',
    summaryMr: 'टोमॅटो, कोबी, मिरची व इतर नगदी भाजीपाला पिकांसाठी रोगप्रतिकारक आणि भरघोस उत्पादन देणारे बियाणे.',
    recommendedCrops: ['टोमॅटो (Tomato)', 'मिरची (Chilli)', 'वांगी (Brinjal)', 'कोबी (Cabbage)'],
    packSizes: ['10g Pouch', '25g Tin', '50g Tin'],
    dosageGuide: [
      {
        stageMr: 'रोपवाटिका (Nursery Preparation)',
        recommendation: 'कोकोपीट ट्रे किंवा गादीवाफ्यावर लागवड',
        dosage: 'पीकनिहाय सल्ल्यानुसार'
      },
      {
        stageMr: 'पुनर्लागवडीनंतर (Post-Transplant)',
        recommendation: 'मुळांच्या वाढीसाठी १९:१९:१९ ड्रेचिंग',
        dosage: '3 - 4g per Liter water'
      }
    ],
    inStock: true,
    featured: false,
    image: '/images/cat_seeds.jpg'
  },

  // --- Pesticides, Fungicides & Herbicides ---
  {
    id: 'prod-upl-saaf-fungicide',
    slug: 'upl-saaf-systemic-contact-fungicide',
    nameMr: 'यूपीएल साफ (UPL Saaf) बुरशीनाशक',
    nameEn: 'UPL Saaf Carbendazim + Mancozeb Fungicide',
    brandId: 'upl',
    categorySlug: 'pesticides',
    formulation: 'WP (Carbendazim 12% + Mancozeb 63%)',
    summaryMr: 'कांद्यावरील करपा, डाऊनी आणि विविध पिकांतील बुरशीजन्य रोगांवर दुहेरी संरक्षण देणारे विश्वासार्ह बुरशीनाशक.',
    recommendedCrops: ['कांदा (Onion)', 'बटाटा (Potato)', 'भाजीपाला (Vegetables)', 'तूर (Tur)', 'द्राक्ष (Grapes)'],
    packSizes: ['100g', '250g', '500g', '1 kg'],
    dosageGuide: [
      {
        stageMr: 'रोग प्रतिबंधात्मक फवारणी (Preventive)',
        recommendation: 'स्वच्छ पाण्यात योग्य द्रावण तयार करून फवारणी',
        dosage: '2g per Liter water'
      },
      {
        stageMr: 'कीड व रोग नियंत्रण (Curative Control)',
        recommendation: 'UPL / Sumitomo / Bayer / Dhanuka सल्ल्यानुसार',
        dosage: '2 - 2.5g per Liter water'
      }
    ],
    inStock: true,
    featured: true,
    image: '/images/cat_pesticides.jpg'
  },
  {
    id: 'prod-upl-ulala',
    slug: 'upl-ulala-sucking-pest-control',
    nameMr: 'यूपीएल उलाला (UPL Ulala) कीटकनाशक',
    nameEn: 'UPL Ulala Flonicamid 50% WG Insecticide',
    brandId: 'upl',
    categorySlug: 'pesticides',
    formulation: 'WG (Flonicamid 50%)',
    summaryMr: 'मावा, तुडतुडे व पांढऱ्या माशीच्या नियंत्रणासाठी आंतरप्रवाही कीटकनाशक.',
    recommendedCrops: ['कापूस (Cotton)', 'मिरची (Chilli)', 'कांदा (Onion)', 'भाजीपाला (Vegetables)'],
    packSizes: ['60g', '150g', '300g'],
    dosageGuide: [
      {
        stageMr: 'कीड व रोग नियंत्रण (Pest Control)',
        recommendation: 'रसशोषक किडींचा प्रादुर्भाव दिसताच फवारणी',
        dosage: '0.4 - 0.5g per Liter water'
      }
    ],
    inStock: true,
    featured: false,
    image: '/images/cat_pesticides.jpg'
  },
  {
    id: 'prod-sumitomo-danitol',
    slug: 'sumitomo-crop-protection-insecticide',
    nameMr: 'सुमितोमो कीटकनाशक व पीक संरक्षण श्रेणी',
    nameEn: 'Sumitomo Chemical Insecticide & Miticide Range',
    brandId: 'sumitomo',
    categorySlug: 'pesticides',
    formulation: 'EC / SC Broad-Spectrum Crop Protection',
    summaryMr: 'अळी, कोळी आणि रसशोषक किडींवर वेगवान नियंत्रण मिळवणारी सुमितोमो केमिकल इंडियाची अस्सल उत्पादने.',
    recommendedCrops: ['मिरची (Chilli)', 'कांदा (Onion)', 'तूर (Tur)', 'सोयाबीन (Soybean)', 'ऊस (Sugarcane)'],
    packSizes: ['250 ml', '500 ml', '1 Liter'],
    dosageGuide: [
      {
        stageMr: 'कीड व रोग नियंत्रण (Pest Control)',
        recommendation: 'Sumitomo Chemical India शिफारशीप्रमाणे',
        dosage: '1.5 - 2 ml per Liter water'
      },
      {
        stageMr: 'फुलोरा अवस्था (Flowering Safety)',
        recommendation: 'सकाळी किंवा सायंकाळी थंड वेळेत फवारणी करावी',
        dosage: '1.5 ml per Liter water'
      }
    ],
    inStock: true,
    featured: true,
    image: '/images/cat_pesticides.jpg'
  },
  {
    id: 'prod-dhanuka-targa-super',
    slug: 'dhanuka-selective-herbicide-range',
    nameMr: 'धनुका निवडक तणनाशक व कीटकनाशक',
    nameEn: 'Dhanuka Selective Herbicide & Pesticide Range',
    brandId: 'dhanuka',
    categorySlug: 'pesticides',
    formulation: 'EC / SL Post-Emergence Herbicide',
    summaryMr: 'सोयाबीन, कांदा आणि इतर पिकांतील गवतवर्गीय तणांचे पिकास हानी न पोहोचवता प्रभावी नियंत्रण.',
    recommendedCrops: ['सोयाबीन (Soybean)', 'कांदा (Onion)', 'उडीद/मूग (Pulses)', 'कापूस (Cotton)'],
    packSizes: ['250 ml', '500 ml', '1 Liter'],
    dosageGuide: [
      {
        stageMr: 'तण २-४ पानांवर असताना (Early Post-Emergence)',
        recommendation: 'जमिनीत पुरेसा ओलावा असताना फवारणी करावी',
        dosage: '1.5 - 2 ml per Liter water'
      }
    ],
    inStock: true,
    featured: false,
    image: '/images/cat_pesticides.jpg'
  },
  {
    id: 'prod-bayer-confidor',
    slug: 'bayer-crop-protection-systemic',
    nameMr: 'बायर आंतरप्रवाही कीटकनाशक व बुरशीनाशक',
    nameEn: 'Bayer CropScience Systemic Protection',
    brandId: 'bayer',
    categorySlug: 'pesticides',
    formulation: 'SL / SC Advanced Systemic Formulation',
    summaryMr: 'फुलकिडे (थ्रिप्स), मावा व अळीसाठी बायर क्रॉपसायन्सची दीर्घकाळ टिकणारी अस्सल संरक्षण प्रणाली.',
    recommendedCrops: ['कांदा (Onion)', 'द्राक्ष (Grapes)', 'मिरची (Chilli)', 'ऊस (Sugarcane)'],
    packSizes: ['100 ml', '250 ml', '500 ml'],
    dosageGuide: [
      {
        stageMr: 'कीड व रोग नियंत्रण (Pest Control)',
        recommendation: 'UPL / Sumitomo / Bayer / Dhanuka',
        dosage: '1.5 - 2 ml per Liter water'
      }
    ],
    inStock: true,
    featured: false,
    image: '/images/cat_pesticides.jpg'
  },
  {
    id: 'prod-gsp-fungicide',
    slug: 'gsp-crop-science-fungicide-control',
    nameMr: 'जीएसपी (GSP) क्रॉप सायन्स बुरशीनाशक',
    nameEn: 'GSP Crop Science Broad-Spectrum Fungicide',
    brandId: 'gsp',
    categorySlug: 'pesticides',
    formulation: 'SC / WG Systemic Fungicide',
    summaryMr: 'करपा, भूरी व कुज रोगांपासून पिकांचे संरक्षण करणारे GSP क्रॉप सायन्सचे प्रभावी बुरशीनाशक.',
    recommendedCrops: ['कांदा (Onion)', 'तूर (Tur)', 'भाजीपाला (Vegetables)', 'डाळिंब (Pomegranate)'],
    packSizes: ['250 ml', '500 ml', '1 kg'],
    dosageGuide: [
      {
        stageMr: 'फुलोरा व रोग नियंत्रणासाठी',
        recommendation: 'स्टीकरसह स्वच्छ पाण्यात फवारणी',
        dosage: '1.5 - 2 ml per Liter water'
      }
    ],
    inStock: true,
    featured: false,
    image: '/images/gsp-fungicide.svg'
  },

  // --- GSP Crop Science: Insecticides ---
  {
    id: 'prod-gsp-lead',
    slug: 'gsp-lead-insecticide',
    nameMr: 'जीएसपी लीड (GSP Lead) कीटकनाशक',
    nameEn: 'GSP Lead Triple-Action Insecticide',
    brandId: 'gsp',
    categorySlug: 'pesticides',
    formulation: 'SC (Cyantraniliprole 7.20% + Tolfenpyrad 12.60% + Abamectin 1.35% W/W)',
    summaryMr: 'फुलकिडे (थ्रिप्स), कोळी, पांढरी माशी व अळीच्या एकाच वेळी प्रभावी नियंत्रणासाठी तिहेरी शक्ती असलेले प्रगत कीटकनाशक.',
    recommendedCrops: ['मिरची (Chilli)', 'कांदा (Onion)', 'टोमॅटो (Tomato)', 'कापूस (Cotton)', 'द्राक्ष (Grapes)'],
    packSizes: ['100 ml', '250 ml', '500 ml'],
    dosageGuide: [
      {
        stageMr: 'कीड व कोळी नियंत्रण (Pest & Mite Control)',
        recommendation: 'थ्रिप्स, माइट्स व अळीचा प्रादुर्भाव दिसताच फवारणी',
        dosage: '1.5 - 2 ml per Liter water'
      }
    ],
    inStock: true,
    featured: true,
    image: '/images/gsp-insecticide.svg'
  },
  {
    id: 'prod-gsp-raavan',
    slug: 'gsp-raavan-insecticide',
    nameMr: 'जीएसपी रावण (GSP Raavan) कीटकनाशक',
    nameEn: 'GSP Raavan Broad-Spectrum Insecticide',
    brandId: 'gsp',
    categorySlug: 'pesticides',
    formulation: 'SE (Tolfenpyrad 15% + Bifenthrin 7.5%)',
    summaryMr: 'थ्रिप्स, तुडतुडे, पांढरी माशी आणि पाने खाणाऱ्या अळीवर जलद व दीर्घकाळ नियंत्रण देणारे प्रभावी कीटकनाशक.',
    recommendedCrops: ['मिरची (Chilli)', 'कापूस (Cotton)', 'कांदा (Onion)', 'भाजीपाला (Vegetables)'],
    packSizes: ['100 ml', '250 ml', '500 ml', '1 Liter'],
    dosageGuide: [
      {
        stageMr: 'रसशोषक कीड व अळी नियंत्रण',
        recommendation: 'सकाळी किंवा सायंकाळी स्वच्छ पाण्यात फवारणी',
        dosage: '1.5 - 2 ml per Liter water'
      }
    ],
    inStock: true,
    featured: false,
    image: '/images/gsp-insecticide.svg'
  },
  {
    id: 'prod-gsp-slr-525',
    slug: 'gsp-slr-525-insecticide',
    nameMr: 'जीएसपी एसएलआर ५२५ (GSP SLR 525) कीटकनाशक',
    nameEn: 'GSP SLR 525 Whitefly & Sucking Pest Control',
    brandId: 'gsp',
    categorySlug: 'pesticides',
    formulation: 'SE (Pyriproxyfen 5% + Diafenthiuron 25%)',
    summaryMr: 'पांढरी माशी (Whitefly), मावा, तुडतुडे व कोळी यांच्या सर्व अवस्थांवर (अंडी, पिल्ले व प्रौढ) प्रभावी नियंत्रण.',
    recommendedCrops: ['कापूस (Cotton)', 'मिरची (Chilli)', 'टोमॅटो (Tomato)', 'वांगी (Brinjal)'],
    packSizes: ['250 ml', '500 ml', '1 Liter'],
    dosageGuide: [
      {
        stageMr: 'पांढरी माशी व रसशोषक कीड नियंत्रण',
        recommendation: 'प्रादुर्भाव दिसताच संपूर्ण पिकावर फवारणी',
        dosage: '1.5 - 2 ml per Liter water'
      }
    ],
    inStock: true,
    featured: true,
    image: '/images/gsp-insecticide.svg'
  },
  {
    id: 'prod-gsp-liger',
    slug: 'gsp-liger-larvicide',
    nameMr: 'जीएसपी लायगर (GSP Liger) अळीनाशक',
    nameEn: 'GSP Liger Dual-Mode Larvicide',
    brandId: 'gsp',
    categorySlug: 'pesticides',
    formulation: 'SC (Methoxyfenozide 20% + Chlorantraniliprole 5%)',
    summaryMr: 'शेंगा पोखरणारी अळी, फळ पोखरणारी अळी आणि खोडकिडीच्या दीर्घकाळ नियंत्रणासाठी दुहेरी कार्यक्षमतेचे अळीनाशक.',
    recommendedCrops: ['तूर (Tur)', 'हरभरा (Gram)', 'सोयाबीन (Soybean)', 'टोमॅटो (Tomato)', 'मका (Maize)'],
    packSizes: ['100 ml', '250 ml', '500 ml'],
    dosageGuide: [
      {
        stageMr: 'अळी नियंत्रण (Larval Control)',
        recommendation: 'अळीची सुरुवातीची अवस्था असताना फवारणी',
        dosage: '1 - 1.5 ml per Liter water'
      }
    ],
    inStock: true,
    featured: false,
    image: '/images/gsp-insecticide.svg'
  },
  {
    id: 'prod-gsp-fighter',
    slug: 'gsp-fighter-larvicide',
    nameMr: 'जीएसपी फायटर (GSP Fighter) अळीनाशक',
    nameEn: 'GSP Fighter Caterpillar & Bollworm Control',
    brandId: 'gsp',
    categorySlug: 'pesticides',
    formulation: 'SC (Methoxyfenozide 18% + Emamectin Benzoate 1.8%)',
    summaryMr: 'बोंडअळी, लष्करी अळी व हिरव्या अळीचे खाणे त्वरित थांबवून पिकाचे नुकसान टाळणारे प्रभावी अळीनाशक.',
    recommendedCrops: ['कापूस (Cotton)', 'सोयाबीन (Soybean)', 'तूर (Tur)', 'मका (Maize)', 'कोबी (Cabbage)'],
    packSizes: ['100 ml', '250 ml', '500 ml'],
    dosageGuide: [
      {
        stageMr: 'अळी प्रादुर्भाव अवस्था',
        recommendation: 'स्वच्छ पाण्यात योग्य द्रावण करून फवारणी',
        dosage: '1.5 - 2 ml per Liter water'
      }
    ],
    inStock: true,
    featured: false,
    image: '/images/gsp-insecticide.svg'
  },
  {
    id: 'prod-gsp-aurthor',
    slug: 'gsp-aurthor-granular-insecticide',
    nameMr: 'जीएसपी ऑर्थर (GSP Aurthor) दाणेदार कीटकनाशक',
    nameEn: 'GSP Aurthor Granular Soil & Stem Insecticide',
    brandId: 'gsp',
    categorySlug: 'pesticides',
    formulation: 'GR (Thiocyclam Hydrogen Oxalate 3.0% + Clothianidin 1.2%)',
    summaryMr: 'खोडकीड, पोंगा मर आणि जमिनीतील रसशोषक किडींपासून पिकाचे संरक्षण करणारे दाणेदार कीटकनाशक.',
    recommendedCrops: ['ऊस (Sugarcane)', 'मका (Maize)', 'भात (Paddy)', 'भाजीपाला (Vegetables)'],
    packSizes: ['1 kg', '4 kg', '5 kg'],
    dosageGuide: [
      {
        stageMr: 'जमिनीतून वापर (Soil / Whorl Application)',
        recommendation: 'लागवडीनंतर ओलावा असताना मुळाजवळ किंवा पोंग्यात टाकावे',
        dosage: '4 - 5 kg per Acre'
      }
    ],
    inStock: true,
    featured: false,
    image: '/images/gsp-granular.svg'
  },
  {
    id: 'prod-gsp-batter',
    slug: 'gsp-batter-soil-foliar-insecticide',
    nameMr: 'जीएसपी बॅटर (GSP Batter) कीटकनाशक',
    nameEn: 'GSP Batter Termite & Sucking Pest Control',
    brandId: 'gsp',
    categorySlug: 'pesticides',
    formulation: 'SC (Bifenthrin 8% + Clothianidin 10%)',
    summaryMr: 'वाळवी (Termite), हुमणी व रसशोषक किडींच्या प्रभावी नियंत्रणासाठी आळवणी (Drenching) व फवारणीसाठी उपयुक्त.',
    recommendedCrops: ['ऊस (Sugarcane)', 'कांदा (Onion)', 'भुईमूग (Groundnut)', 'गहू (Wheat)'],
    packSizes: ['250 ml', '500 ml', '1 Liter'],
    dosageGuide: [
      {
        stageMr: 'आळवणी / ठिबक द्वारे (Drenching / Drip)',
        recommendation: 'हुमणी व वाळवी नियंत्रणासाठी मुळाशी आळवणी',
        dosage: '300 - 400 ml per Acre'
      }
    ],
    inStock: true,
    featured: false,
    image: '/images/gsp-insecticide.svg'
  },
  {
    id: 'prod-gsp-runway',
    slug: 'gsp-runway-insecticide-fungicide',
    nameMr: 'जीएसपी रनवे (GSP Runway) कीटक-बुरशीनाशक',
    nameEn: 'GSP Runway Hopper & Sheath Blight Control',
    brandId: 'gsp',
    categorySlug: 'pesticides',
    formulation: 'WG (Pymetrozine 30% + Tebuconazole 37%)',
    summaryMr: 'तुडतुडे आणि बुरशीजन्य करपा/शीथ ब्लाईट रोगावर एकाच फवारणीत दुहेरी संरक्षण देणारे संयुक्त उत्पादन.',
    recommendedCrops: ['भात (Paddy)', 'सोयाबीन (Soybean)', 'भाजीपाला (Vegetables)'],
    packSizes: ['120g', '250g', '500g'],
    dosageGuide: [
      {
        stageMr: 'कीड व रोग नियंत्रण',
        recommendation: 'लक्षणे दिसताच स्वच्छ पाण्यात फवारणी',
        dosage: '1 - 1.2g per Liter water'
      }
    ],
    inStock: true,
    featured: false,
    image: '/images/gsp-insecticide.svg'
  },
  {
    id: 'prod-gsp-afford',
    slug: 'gsp-afford-triple-combination',
    nameMr: 'जीएसपी अफोर्ड (GSP Afford) तिहेरी संरक्षण',
    nameEn: 'GSP Afford Triple-Action Crop Protection',
    brandId: 'gsp',
    categorySlug: 'pesticides',
    formulation: 'WG (Pymetrozine 25% + Thiamethoxam 17.5% + Hexaconazole 12.5%)',
    summaryMr: 'तुडतुडे, मावा व बुरशीजन्य रोगांवर एकाच वेळी नियंत्रण ठेवणारे आधुनिक तीन-घटकीय उत्पादन.',
    recommendedCrops: ['भात (Paddy)', 'कापूस (Cotton)', 'भाजीपाला (Vegetables)'],
    packSizes: ['100g', '250g', '500g'],
    dosageGuide: [
      {
        stageMr: 'रसशोषक कीड व बुरशी नियंत्रण',
        recommendation: 'पिकाच्या वाढीच्या अवस्थेत फवारणी',
        dosage: '1 - 1.5g per Liter water'
      }
    ],
    inStock: true,
    featured: false,
    image: '/images/gsp-insecticide.svg'
  },
  {
    id: 'prod-gsp-helipro',
    slug: 'gsp-helipro-chlorantraniliprole',
    nameMr: 'जीएसपी हेलिप्रो (GSP Helipro) अळीनाशक',
    nameEn: 'GSP Helipro Chlorantraniliprole 18.5% SC',
    brandId: 'gsp',
    categorySlug: 'pesticides',
    formulation: 'SC (Chlorantraniliprole 18.5% w/w)',
    summaryMr: 'घाटेअळी, शेंगा पोखरणारी अळी, खोडकीड व फळ पोखरणारी अळीवर दीर्घकाळ टिकणारे विश्वासार्ह नियंत्रण.',
    recommendedCrops: ['तूर (Tur)', 'हरभरा (Gram)', 'सोयाबीन (Soybean)', 'ऊस (Sugarcane)', 'टोमॅटो (Tomato)'],
    packSizes: ['30 ml', '60 ml', '150 ml'],
    dosageGuide: [
      {
        stageMr: 'फुलोरा व शेंगा भरण्याची अवस्था',
        recommendation: 'अळीचा प्रादुर्भाव दिसताच फवारणी',
        dosage: '0.3 - 0.4 ml per Liter water'
      }
    ],
    inStock: true,
    featured: true,
    image: '/images/gsp-insecticide.svg'
  },
  {
    id: 'prod-gsp-indotop',
    slug: 'gsp-indotop-clothianidin',
    nameMr: 'जीएसपी इंडोटॉप (GSP Indotop) कीटकनाशक',
    nameEn: 'GSP Indotop Clothianidin 50% WDG',
    brandId: 'gsp',
    categorySlug: 'pesticides',
    formulation: 'WDG (Clothianidin 50%)',
    summaryMr: 'मावा, तुडतुडे, पांढरी माशी व हुमणी नियंत्रणासाठी जलद कार्य करणारे आंतरप्रवाही कीटकनाशक.',
    recommendedCrops: ['ऊस (Sugarcane)', 'कापूस (Cotton)', 'कांदा (Onion)', 'मिरची (Chilli)'],
    packSizes: ['20g', '40g', '100g'],
    dosageGuide: [
      {
        stageMr: 'फवारणी किंवा आळवणी',
        recommendation: 'रसशोषक कीड व मुळातील किडींवर वापर',
        dosage: '0.25 - 0.5g per Liter water'
      }
    ],
    inStock: true,
    featured: false,
    image: '/images/gsp-insecticide.svg'
  },
  {
    id: 'prod-gsp-slayer',
    slug: 'gsp-slayer-thiamethoxam',
    nameMr: 'जीएसपी स्लेयर (GSP Slayer) कीटकनाशक',
    nameEn: 'GSP Slayer Thiamethoxam 25% WDG',
    brandId: 'gsp',
    categorySlug: 'pesticides',
    formulation: 'WDG (Thiamethoxam 25%)',
    summaryMr: 'मावा, तुडतुडे, फुलकिडे व पांढऱ्या माशीच्या नियंत्रणासाठी पाण्यात पूर्ण विरघळणारे आंतरप्रवाही कीटकनाशक.',
    recommendedCrops: ['कांदा (Onion)', 'कापूस (Cotton)', 'टोमॅटो (Tomato)', 'मिरची (Chilli)', 'सोयाबीन (Soybean)'],
    packSizes: ['100g', '250g', '500g', '1 kg'],
    dosageGuide: [
      {
        stageMr: 'रसशोषक कीड नियंत्रण',
        recommendation: 'स्वच्छ पाण्यात विरघळवून फवारणी किंवा आळवणी',
        dosage: '0.5g per Liter water'
      }
    ],
    inStock: true,
    featured: false,
    image: '/images/gsp-insecticide.svg'
  },

  // --- GSP Crop Science: Fungicides ---
  {
    id: 'prod-gsp-element',
    slug: 'gsp-element-fungicide',
    nameMr: 'जीएसपी एलिमेंट (GSP Element) बुरशीनाशक',
    nameEn: 'GSP Element Systemic Fungicide',
    brandId: 'gsp',
    categorySlug: 'pesticides',
    formulation: 'SC (Thifluzamide 15% + Difenoconazole 20%)',
    summaryMr: 'जांभळा करपा, ठिपके रोग आणि शीथ ब्लाईट यांसारख्या बुरशीजन्य रोगांवर प्रतिबंधात्मक व उपचारात्मक नियंत्रण.',
    recommendedCrops: ['कांदा (Onion)', 'टोमॅटो (Tomato)', 'मिरची (Chilli)', 'भात (Paddy)'],
    packSizes: ['100 ml', '250 ml', '500 ml'],
    dosageGuide: [
      {
        stageMr: 'रोग नियंत्रण फवारणी',
        recommendation: 'रोगाची लक्षणे दिसताच फवारणी',
        dosage: '1 - 1.5 ml per Liter water'
      }
    ],
    inStock: true,
    featured: false,
    image: '/images/gsp-fungicide.svg'
  },
  {
    id: 'prod-gsp-felicio-super',
    slug: 'gsp-felicio-super-fungicide',
    nameMr: 'जीएसपी फेलिसिओ सुपर (GSP Felicio Super) बुरशीनाशक',
    nameEn: 'GSP Felicio Super Downy & Blight Fungicide',
    brandId: 'gsp',
    categorySlug: 'pesticides',
    formulation: 'WG (Dimethomorph 12% + Pyraclostrobin 6.7%)',
    summaryMr: 'डाऊनी मिल्ड्यू (केवडा) आणि उशिरा येणाऱ्या करप्यावर (Late Blight) दुहेरी संरक्षण देणारे प्रगत बुरशीनाशक.',
    recommendedCrops: ['द्राक्ष (Grapes)', 'कांदा (Onion)', 'टोमॅटो (Tomato)', 'बटाटा (Potato)'],
    packSizes: ['100g', '250g', '500g', '1 kg'],
    dosageGuide: [
      {
        stageMr: 'डाऊनी व करपा नियंत्रण',
        recommendation: 'ढगाळ हवामानात किंवा लक्षणे दिसताच फवारणी',
        dosage: '2 - 2.5g per Liter water'
      }
    ],
    inStock: true,
    featured: true,
    image: '/images/gsp-fungicide.svg'
  },
  {
    id: 'prod-gsp-trustar',
    slug: 'gsp-trustar-fungicide',
    nameMr: 'जीएसपी ट्रस्टार (GSP Trustar) बुरशीनाशक',
    nameEn: 'GSP Trustar Dual-Action Fungicide',
    brandId: 'gsp',
    categorySlug: 'pesticides',
    formulation: 'SC (Tricyclazole 18.0% + Tebuconazole 14.4%)',
    summaryMr: 'करपा, पानांवरील ठिपके आणि ब्लास्ट रोगावर प्रभावी आंतरप्रवाही बुरशीनाशक.',
    recommendedCrops: ['भात (Paddy)', 'कांदा (Onion)', 'मिरची (Chilli)', 'तूर (Tur)'],
    packSizes: ['250 ml', '500 ml', '1 Liter'],
    dosageGuide: [
      {
        stageMr: 'रोग प्रतिबंधात्मक व उपचारात्मक फवारणी',
        recommendation: '१५ दिवसांच्या अंतराने आवश्यकतेनुसार फवारणी',
        dosage: '1.5 - 2 ml per Liter water'
      }
    ],
    inStock: true,
    featured: false,
    image: '/images/gsp-fungicide.svg'
  },
  {
    id: 'prod-gsp-atal-g',
    slug: 'gsp-atal-g-fungicide',
    nameMr: 'जीएसपी अटल जी (GSP Atal G) बुरशीनाशक',
    nameEn: 'GSP Atal G Thifluzamide 24% SC Fungicide',
    brandId: 'gsp',
    categorySlug: 'pesticides',
    formulation: 'SC (Thifluzamide 24%)',
    summaryMr: 'मूळकुज, खोडकुज आणि शीथ ब्लाईट रोगांवर दीर्घकाळ टिकणारे विशेष बुरशीनाशक.',
    recommendedCrops: ['बटाटा (Potato)', 'भात (Paddy)', 'टोमॅटो (Tomato)', 'भाजीपाला (Vegetables)'],
    packSizes: ['100 ml', '250 ml', '500 ml'],
    dosageGuide: [
      {
        stageMr: 'रोग नियंत्रण फवारणी / आळवणी',
        recommendation: 'रोगाची सुरुवात होताच फवारणी',
        dosage: '0.75 - 1 ml per Liter water'
      }
    ],
    inStock: true,
    featured: false,
    image: '/images/gsp-fungicide.svg'
  },
  {
    id: 'prod-gsp-dronex',
    slug: 'gsp-dronex-fungicide',
    nameMr: 'जीएसपी ड्रोनेक्स (GSP DroneX) बुरशीनाशक',
    nameEn: 'GSP DroneX Broad-Spectrum Fungicide',
    brandId: 'gsp',
    categorySlug: 'pesticides',
    formulation: 'SC (Azoxystrobin 18.2% + Difenoconazole 11.4%)',
    summaryMr: 'करपा, भूरी, अँथ्रॅकनोज आणि पानांवरील ठिपके रोगांवर पिकास निरोगी व हिरवेगार ठेवणारे बुरशीनाशक.',
    recommendedCrops: ['कांदा (Onion)', 'मिरची (Chilli)', 'टोमॅटो (Tomato)', 'डाळिंब (Pomegranate)', 'सोयाबीन (Soybean)'],
    packSizes: ['100 ml', '250 ml', '500 ml', '1 Liter'],
    dosageGuide: [
      {
        stageMr: 'फुलोरा व फळधारणा अवस्था',
        recommendation: 'स्वच्छ पाण्यात समप्रमाणात फवारणी',
        dosage: '1 ml per Liter water'
      }
    ],
    inStock: true,
    featured: true,
    image: '/images/gsp-fungicide.svg'
  },

  // --- GSP Crop Science: Herbicides ---
  {
    id: 'prod-gsp-platform',
    slug: 'gsp-platform-herbicide',
    nameMr: 'जीएसपी प्लॅटफॉर्म (GSP Platform) तणनाशक',
    nameEn: 'GSP Platform Pre-Emergence Herbicide',
    brandId: 'gsp',
    categorySlug: 'pesticides',
    formulation: 'SE (Pendimethalin 35% + Metribuzin 3.5%)',
    summaryMr: 'सोयाबीन व कडधान्य पिकांमध्ये उगवणीपूर्वी गवतवर्गीय आणि रुंद पानांच्या तणांचे प्रभावी नियंत्रण.',
    recommendedCrops: ['सोयाबीन (Soybean)', 'तूर (Tur)', 'ऊस (Sugarcane)'],
    packSizes: ['500 ml', '1 Liter'],
    dosageGuide: [
      {
        stageMr: 'पेरणी नंतर ४८ तासांच्या आत (Pre-Emergence)',
        recommendation: 'जमिनीत ओलावा असताना एकसमान फवारणी',
        dosage: '1 - 1.25 Liter per Acre'
      }
    ],
    inStock: true,
    featured: false,
    image: '/images/gsp-herbicide.svg'
  },
  {
    id: 'prod-gsp-style',
    slug: 'gsp-style-imazethapyr-herbicide',
    nameMr: 'जीएसपी स्टाईल (GSP Style) तणनाशक',
    nameEn: 'GSP Style Imazethapyr 10% SL Herbicide',
    brandId: 'gsp',
    categorySlug: 'pesticides',
    formulation: 'SL (Imazethapyr 10%)',
    summaryMr: 'सोयाबीन व तूर पिकातील उगवणीनंतरचे गवत आणि रुंद पानांचे तण नष्ट करणारे निवडक तणनाशक.',
    recommendedCrops: ['सोयाबीन (Soybean)', 'तूर (Tur)', 'भुईमूग (Groundnut)', 'उडीद/मूग (Pulses)'],
    packSizes: ['250 ml', '500 ml', '1 Liter'],
    dosageGuide: [
      {
        stageMr: 'तण २-४ पानांवर असताना (Post-Emergence)',
        recommendation: 'पेरणी नंतर १५-२१ दिवसांनी ओलावा असताना फवारणी',
        dosage: '300 - 400 ml per Acre'
      }
    ],
    inStock: true,
    featured: false,
    image: '/images/gsp-herbicide.svg'
  },
  {
    id: 'prod-gsp-style-plus',
    slug: 'gsp-style-plus-herbicide',
    nameMr: 'जीएसपी स्टाईल प्लस (GSP Style Plus) तणनाशक',
    nameEn: 'GSP Style Plus Broad-Spectrum Herbicide',
    brandId: 'gsp',
    categorySlug: 'pesticides',
    formulation: 'EC (Pendimethalin 30% + Imazethapyr 2%)',
    summaryMr: 'सोयाबीन व कडधान्यातील विविध तणांच्या दीर्घकाळ नियंत्रणासाठी दुहेरी शक्तीचे तणनाशक.',
    recommendedCrops: ['सोयाबीन (Soybean)', 'तूर (Tur)', 'उडीद/मूग (Pulses)'],
    packSizes: ['500 ml', '1 Liter'],
    dosageGuide: [
      {
        stageMr: 'पेरणी नंतर त्वरित (Pre-Emergence)',
        recommendation: 'पेरणी नंतर ४८ तासांच्या आत जमिनीवर फवारणी',
        dosage: '1 - 1.2 Liter per Acre'
      }
    ],
    inStock: true,
    featured: false,
    image: '/images/gsp-herbicide.svg'
  },
  {
    id: 'prod-gsp-baji',
    slug: 'gsp-baji-pyroxasulfone-herbicide',
    nameMr: 'जीएसपी बाजी (GSP Baji) तणनाशक',
    nameEn: 'GSP Baji Pyroxasulfone 85% WG Herbicide',
    brandId: 'gsp',
    categorySlug: 'pesticides',
    formulation: 'WG (Pyroxasulfone 85%)',
    summaryMr: 'गहू, सोयाबीन व मका पिकांमधील कठीण गवतवर्गीय तणांचे उगवणीपूर्वीच प्रभावी नियंत्रण करणारे आधुनिक तणनाशक.',
    recommendedCrops: ['सोयाबीन (Soybean)', 'गहू (Wheat)', 'मका (Maize)'],
    packSizes: ['60g', '120g'],
    dosageGuide: [
      {
        stageMr: 'उगवणीपूर्वी (Pre-Emergence)',
        recommendation: 'पेरणी नंतर ०-३ दिवसांत ओलावा असताना फवारणी',
        dosage: '60g per Acre'
      }
    ],
    inStock: true,
    featured: false,
    image: '/images/gsp-herbicide.svg'
  },
  {
    id: 'prod-gsp-topkill',
    slug: 'gsp-topkill-tembotrione-herbicide',
    nameMr: 'जीएसपी टॉपकिल (GSP Topkill) मका तणनाशक',
    nameEn: 'GSP Topkill Tembotrione 34.4% SC Maize Herbicide',
    brandId: 'gsp',
    categorySlug: 'pesticides',
    formulation: 'SC (Tembotrione 34.4% W/W)',
    summaryMr: 'मका पिकातील गवत आणि रुंद पानांच्या तणांचे पिकास कोणतीही इजा न करता संपूर्ण नियंत्रण.',
    recommendedCrops: ['खरीप मका (Kharif Maize)', 'रब्बी मका (Rabi Maize)'],
    packSizes: ['115 ml', '230 ml'],
    dosageGuide: [
      {
        stageMr: 'उगवणीनंतर (Post-Emergence)',
        recommendation: 'मका १५-२५ दिवसांचा व तण २-४ पानांवर असताना सर्फक्टंटसह फवारणी',
        dosage: '115 ml per Acre'
      }
    ],
    inStock: true,
    featured: false,
    image: '/images/gsp-herbicide.svg'
  },
  {
    id: 'prod-gsp-torch',
    slug: 'gsp-torch-topramezone-herbicide',
    nameMr: 'जीएसपी टॉर्च (GSP Torch) तणनाशक',
    nameEn: 'GSP Torch Topramezone 336 g/L SC Herbicide',
    brandId: 'gsp',
    categorySlug: 'pesticides',
    formulation: 'SC (Topramezone 336 g/L)',
    summaryMr: 'मका आणि ऊस पिकातील हट्टी तणांवर वेगवान व सुरक्षित नियंत्रण देणारे तणनाशक.',
    recommendedCrops: ['मका (Maize)', 'ऊस (Sugarcane)'],
    packSizes: ['30 ml', '60 ml'],
    dosageGuide: [
      {
        stageMr: 'उगवणीनंतर (Post-Emergence)',
        recommendation: 'तण लहान अवस्थेत असताना शिफारस केलेल्या अ‍ॅडजुव्हंटसह फवारणी',
        dosage: '30 - 40 ml per Acre'
      }
    ],
    inStock: true,
    featured: false,
    image: '/images/gsp-herbicide.svg'
  },
  {
    id: 'prod-gsp-xtrazine',
    slug: 'gsp-xtrazine-atrazine-herbicide',
    nameMr: 'जीएसपी एक्सट्राझीन (GSP Xtrazine) तणनाशक',
    nameEn: 'GSP Xtrazine Atrazine 50% WP Herbicide',
    brandId: 'gsp',
    categorySlug: 'pesticides',
    formulation: 'WP (Atrazine 50%)',
    summaryMr: 'ऊस आणि मका पिकांमधील रुंद पानांच्या व गवतवर्गीय तणांच्या नियंत्रणासाठी किफायतशीर व प्रभावी तणनाशक.',
    recommendedCrops: ['ऊस (Sugarcane)', 'मका (Maize)'],
    packSizes: ['500g', '1 kg'],
    dosageGuide: [
      {
        stageMr: 'उगवणीपूर्वी / सुरुवातीच्या अवस्थेत',
        recommendation: 'लागवडीनंतर ओलावा असताना जमिनीवर फवारणी',
        dosage: '500g - 1 kg per Acre'
      }
    ],
    inStock: true,
    featured: false,
    image: '/images/gsp-herbicide.svg'
  },
  {
    id: 'prod-gsp-verdict',
    slug: 'gsp-verdict-metribuzin-herbicide',
    nameMr: 'जीएसपी व्हर्डिक्ट (GSP Verdict) तणनाशक',
    nameEn: 'GSP Verdict Metribuzin 70% WP Herbicide',
    brandId: 'gsp',
    categorySlug: 'pesticides',
    formulation: 'WP (Metribuzin 70%)',
    summaryMr: 'ऊस, सोयाबीन, गहू व बटाटा पिकांतील तणांचे प्रभावी नियंत्रण करणारे तणनाशक.',
    recommendedCrops: ['ऊस (Sugarcane)', 'सोयाबीन (Soybean)', 'गहू (Wheat)', 'बटाटा (Potato)'],
    packSizes: ['100g', '250g', '500g'],
    dosageGuide: [
      {
        stageMr: 'उगवणीपूर्वी (Pre-Emergence)',
        recommendation: 'पिकानुसार योग्य मात्रेत जमिनीत ओलावा असताना फवारणी',
        dosage: '100 - 300g per Acre (crop dependent)'
      }
    ],
    inStock: true,
    featured: false,
    image: '/images/gsp-herbicide.svg'
  },
  {
    id: 'prod-gsp-runout-71',
    slug: 'gsp-runout-71-glyphosate-herbicide',
    nameMr: 'जीएसपी रनआउट ७१ (GSP RunOut-71) तणनाशक',
    nameEn: 'GSP RunOut-71 Glyphosate 71% SG Herbicide',
    brandId: 'gsp',
    categorySlug: 'pesticides',
    formulation: 'SG (Ammonium Salt of Glyphosate 71%)',
    summaryMr: 'बांधावरील व बिगर-पीक क्षेत्रातील हरळी, लव्हाळा व सर्व प्रकारचे तण मुळासकट नष्ट करणारे सर्वसमावेशक तणनाशक.',
    recommendedCrops: ['बांधावरील तण (Field Bunds)', 'फळबाग मोकळी जागा (Orchard Inter-row)'],
    packSizes: ['100g', '500g', '1 kg'],
    dosageGuide: [
      {
        stageMr: 'फक्त तणांवर फवारणी (Non-Crop / Directed Spray)',
        recommendation: 'मुख्य पिकावर उडू नये म्हणून हुड वापरून फवारणी करावी',
        dosage: '5 - 7g per Liter water'
      }
    ],
    inStock: true,
    featured: false,
    image: '/images/gsp-herbicide.svg'
  },
  {
    id: 'prod-gsp-pendi-rich',
    slug: 'gsp-pendi-rich-pendimethalin-cs',
    nameMr: 'जीएसपी पेंडी रिच (GSP Pendi Rich) तणनाशक',
    nameEn: 'GSP Pendi Rich Pendimethalin 38.7% CS',
    brandId: 'gsp',
    categorySlug: 'pesticides',
    formulation: 'CS (Pendimethalin 38.7% Capsule Suspension)',
    summaryMr: 'कांदा, कापूस व सोयाबीन पिकांमध्ये उगवणीपूर्वीच तण रोखणारे आधुनिक कॅप्सूल सस्पेन्शन तणनाशक.',
    recommendedCrops: ['कांदा (Onion)', 'कापूस (Cotton)', 'सोयाबीन (Soybean)', 'मिरची (Chilli)'],
    packSizes: ['350 ml', '700 ml', '1 Liter'],
    dosageGuide: [
      {
        stageMr: 'लागवडीपूर्वी / पेरणी नंतर (Pre-Emergence)',
        recommendation: 'कांदा पुनर्लागवडीपूर्वी किंवा पेरणीनंतर ४८ तासांत फवारणी',
        dosage: '600 - 700 ml per Acre'
      }
    ],
    inStock: true,
    featured: true,
    image: '/images/gsp-herbicide.svg'
  },
  {
    id: 'prod-gsp-pendifix',
    slug: 'gsp-pendifix-pendimethalin-ec',
    nameMr: 'जीएसपी पेंडीफिक्स (GSP Pendifix) तणनाशक',
    nameEn: 'GSP Pendifix Pendimethalin 30% EC',
    brandId: 'gsp',
    categorySlug: 'pesticides',
    formulation: 'EC (Pendimethalin 30%)',
    summaryMr: 'हंगामी गवत व रुंद पानांच्या तणांची उगवण रोखणारे विश्वासार्ह उगवणीपूर्व तणनाशक.',
    recommendedCrops: ['कांदा (Onion)', 'सोयाबीन (Soybean)', 'गहू (Wheat)', 'कापूस (Cotton)'],
    packSizes: ['500 ml', '1 Liter', '5 Liter'],
    dosageGuide: [
      {
        stageMr: 'पेरणी नंतर ४८ तासांत (Pre-Emergence)',
        recommendation: 'ओलावा असलेल्या जमिनीवर एकसमान फवारणी',
        dosage: '1 - 1.3 Liter per Acre'
      }
    ],
    inStock: true,
    featured: false,
    image: '/images/gsp-herbicide.svg'
  },
  {
    id: 'prod-gsp-all-rounder',
    slug: 'gsp-all-rounder-granular-herbicide',
    nameMr: 'जीएसपी ऑल राउंडर (GSP All Rounder) दाणेदार तणनाशक',
    nameEn: 'GSP All Rounder Granular Pre-Emergence Herbicide',
    brandId: 'gsp',
    categorySlug: 'pesticides',
    formulation: 'GR (Pendimethalin 15% + Pyrazosulfuron Ethyl 0.15%)',
    summaryMr: 'पाण्यातील व ओलाव्यातील तणांचे सुरुवातीपासून नियंत्रण करणारे सोपे व प्रभावी दाणेदार तणनाशक.',
    recommendedCrops: ['भात (Paddy)', 'ऊस (Sugarcane)'],
    packSizes: ['4 kg', '5 kg'],
    dosageGuide: [
      {
        stageMr: 'लागवडीनंतर ०-५ दिवसांत',
        recommendation: 'शेतात समप्रमाणात फोकून द्यावे',
        dosage: '4 - 5 kg per Acre'
      }
    ],
    inStock: true,
    featured: false,
    image: '/images/gsp-granular.svg'
  },
  {
    id: 'prod-gsp-chlorocil',
    slug: 'gsp-chlorocil-chlorpyrifos-20',
    nameMr: 'जीएसपी क्लोरोसिल (GSP Chlorocil) कीटकनाशक',
    nameEn: 'GSP Chlorocil Chlorpyrifos 20% EC',
    brandId: 'gsp',
    categorySlug: 'pesticides',
    formulation: 'EC (Chlorpyrifos 20%)',
    summaryMr: 'वाळवी, हुमणी, खोडकीड व जमिनीतील किडींच्या नियंत्रणासाठी प्रभावी व विश्वासार्ह कीटकनाशक.',
    recommendedCrops: ['ऊस (Sugarcane)', 'भुईमूग (Groundnut)', 'गहू (Wheat)', 'कापूस (Cotton)'],
    packSizes: ['250 ml', '500 ml', '1 Liter', '5 Liter'],
    dosageGuide: [
      {
        stageMr: 'आळवणी / फवारणी',
        recommendation: 'वाळवी व मुळातील किडींसाठी जमिनीतून आळवणी किंवा फवारणी',
        dosage: '2 - 2.5 ml per Liter water'
      }
    ],
    inStock: true,
    featured: false,
    image: '/images/gsp-insecticide.svg'
  },
  {
    id: 'prod-gsp-bosh',
    slug: 'gsp-bosh-chlorpyrifos-50',
    nameMr: 'जीएसपी बॉश (GSP Bosh) कीटकनाशक',
    nameEn: 'GSP Bosh Chlorpyrifos 50% EC',
    brandId: 'gsp',
    categorySlug: 'pesticides',
    formulation: 'EC (Chlorpyrifos 50%)',
    summaryMr: 'बोंडअळी, पाने खाणारी अळी व वाळवीवर जलद नियंत्रण देणारे उच्च क्षमतेचे कीटकनाशक.',
    recommendedCrops: ['कापूस (Cotton)', 'ऊस (Sugarcane)', 'भात (Paddy)', 'सोयाबीन (Soybean)'],
    packSizes: ['250 ml', '500 ml', '1 Liter'],
    dosageGuide: [
      {
        stageMr: 'कीड नियंत्रण फवारणी / आळवणी',
        recommendation: 'शिफारस केलेल्या मात्रेत स्वच्छ पाण्यातून वापर',
        dosage: '1.5 - 2 ml per Liter water'
      }
    ],
    inStock: true,
    featured: false,
    image: '/images/gsp-insecticide.svg'
  },
  {
    id: 'prod-gsp-mercury',
    slug: 'gsp-mercury-carbendazim-mancozeb',
    nameMr: 'जीएसपी मर्क्युरी (GSP Mercury) बुरशीनाशक',
    nameEn: 'GSP Mercury Carbendazim 12% + Mancozeb 63% WP',
    brandId: 'gsp',
    categorySlug: 'pesticides',
    formulation: 'WP (Carbendazim 12% + Mancozeb 63%)',
    summaryMr: 'करपा, पानांवरील ठिपके, मूळकुज व बुरशीजन्य रोगांवर दुहेरी (आंतरप्रवाही + स्पर्शजन्य) संरक्षण देणारे बुरशीनाशक.',
    recommendedCrops: ['कांदा (Onion)', 'बटाटा (Potato)', 'भाजीपाला (Vegetables)', 'द्राक्ष (Grapes)', 'भुईमूग (Groundnut)'],
    packSizes: ['100g', '250g', '500g', '1 kg'],
    dosageGuide: [
      {
        stageMr: 'रोग नियंत्रण फवारणी / बीजप्रक्रिया',
        recommendation: 'स्वच्छ पाण्यात विरघळवून फवारणी किंवा आळवणी',
        dosage: '2 - 2.5g per Liter water'
      }
    ],
    inStock: true,
    featured: false,
    image: '/images/gsp-fungicide.svg'
  },
  {
    id: 'prod-gsp-esteem',
    slug: 'gsp-esteem-azoxystrobin-tebuconazole',
    nameMr: 'जीएसपी इस्टीम (GSP Esteem) बुरशीनाशक',
    nameEn: 'GSP Esteem Azoxystrobin 11% + Tebuconazole 18.3% SC',
    brandId: 'gsp',
    categorySlug: 'pesticides',
    formulation: 'SC (Azoxystrobin 11% + Tebuconazole 18.3% w/w)',
    summaryMr: 'जांभळा करपा, भूरी, फळकुज आणि पानांवरील ठिपके रोगांवर पिकाचे संरक्षण व चमक वाढवणारे प्रगत बुरशीनाशक.',
    recommendedCrops: ['कांदा (Onion)', 'मिरची (Chilli)', 'टोमॅटो (Tomato)', 'द्राक्ष (Grapes)', 'गहू (Wheat)'],
    packSizes: ['100 ml', '250 ml', '500 ml', '1 Liter'],
    dosageGuide: [
      {
        stageMr: 'रोग प्रतिबंधात्मक व उपचारात्मक फवारणी',
        recommendation: 'फुलोरा व फळधारणा अवस्थेत फवारणी',
        dosage: '1 - 1.5 ml per Liter water'
      }
    ],
    inStock: true,
    featured: true,
    image: '/images/gsp-fungicide.svg'
  },
  {
    id: 'prod-gsp-seizure',
    slug: 'gsp-seizure-paraquat-herbicide',
    nameMr: 'जीएसपी सीझर (GSP Seizure) तणनाशक',
    nameEn: 'GSP Seizure Paraquat Dichloride 24% SL',
    brandId: 'gsp',
    categorySlug: 'pesticides',
    formulation: 'SL (Paraquat Dichloride 24%)',
    summaryMr: 'फळबागेतील ओळीनंतरची जागा व बांधावरील हिरवे तण काही तासांतच वाळवणारे जलद स्पर्शजन्य तणनाशक.',
    recommendedCrops: ['फळबाग (Orchards)', 'ऊस ओळ (Sugarcane Inter-row)', 'बांधावरील तण (Field Bunds)'],
    packSizes: ['500 ml', '1 Liter', '5 Liter'],
    dosageGuide: [
      {
        stageMr: 'हुड वापरून तणांवर फवारणी',
        recommendation: 'मुख्य पिकावर न उडता फक्त तणावर फवारणी करावी',
        dosage: '4 - 5 ml per Liter water'
      }
    ],
    inStock: true,
    featured: false,
    image: '/images/gsp-herbicide.svg'
  },

  // --- GSP Crop Science: PGRs, Biostimulants & Seed Treatments ---
  {
    id: 'prod-gsp-flute',
    slug: 'gsp-flute-paclobutrazol-pgr',
    nameMr: 'जीएसपी फ्लुट (GSP Flute) पीक वाढ नियंत्रक',
    nameEn: 'GSP Flute Paclobutrazol 23% SC (PGR)',
    brandId: 'gsp',
    categorySlug: 'pesticides',
    formulation: 'SC (Paclobutrazol 23% w/w)',
    summaryMr: 'अतिरिक्त शाखीय वाढ रोखून फुलोरा, फळधारणा व फळांचा आकार सुधारणारे विश्वासार्ह प्लांट ग्रोथ रेग्युलेटर (PGR).',
    recommendedCrops: ['आंबा (Mango)', 'डाळिंब (Pomegranate)', 'कांदा (Onion)', 'भुईमूग (Groundnut)'],
    packSizes: ['100 ml', '250 ml', '500 ml', '1 Liter'],
    dosageGuide: [
      {
        stageMr: 'वाढ नियंत्रण व फुलोरा अवस्था',
        recommendation: 'पिकानुसार जमिनीतून आळवणी किंवा फवारणी',
        dosage: '1 - 2 ml per Liter water (or crop specific)'
      }
    ],
    inStock: true,
    featured: false,
    image: '/images/gsp-pgr-seed.svg'
  },
  {
    id: 'prod-gsp-crazy-pro',
    slug: 'gsp-crazy-pro-biostimulant',
    nameMr: 'जीएसपी क्रेझी प्रो (GSP Crazy Pro) टॉनिक',
    nameEn: 'GSP Crazy Pro Amino & Protein Bio-Stimulant',
    brandId: 'gsp',
    categorySlug: 'pesticides',
    formulation: 'Liquid Bio-Stimulant (Protein Hydrolysate & Amino Acids)',
    summaryMr: 'फूलगळ थांबवण्यासाठी, फुलांची संख्या वाढवण्यासाठी आणि हवामानाच्या ताणापासून पिकाचे संरक्षण करण्यासाठी जैविक टॉनिक.',
    recommendedCrops: ['कांदा (Onion)', 'मिरची (Chilli)', 'टोमॅटो (Tomato)', 'तूर (Tur)', 'कापूस (Cotton)'],
    packSizes: ['100 ml', '250 ml', '500 ml', '1 Liter'],
    dosageGuide: [
      {
        stageMr: 'फुलोरा व फळधारणा अवस्था',
        recommendation: 'सकाळी किंवा सायंकाळी पानांवर फवारणी',
        dosage: '2 ml per Liter water'
      }
    ],
    inStock: true,
    featured: false,
    image: '/images/gsp-pgr-seed.svg'
  },
  {
    id: 'prod-gsp-gold-coin',
    slug: 'gsp-gold-coin-granules',
    nameMr: 'जीएसपी गोल्ड कॉइन (GSP Gold Coin) दाणेदार',
    nameEn: 'GSP Gold Coin Granular Crop Growth Promoter',
    brandId: 'gsp',
    categorySlug: 'pesticides',
    formulation: 'Granular Bio-Stimulant & Soil Conditioner',
    summaryMr: 'मुळांची सखोल वाढ, फुटवे वाढवणे आणि पिकाची प्रतिकारशक्ती मजबूत करणारे दाणेदार वाढ प्रवर्तक.',
    recommendedCrops: ['ऊस (Sugarcane)', 'कांदा (Onion)', 'भात (Paddy)', 'सोयाबीन (Soybean)'],
    packSizes: ['1 kg', '4 kg', '10 kg'],
    dosageGuide: [
      {
        stageMr: 'बेसल डोस किंवा पहिला खत हप्ता',
        recommendation: 'खतासोबत मिसळून जमिनीत द्यावे',
        dosage: '4 - 5 kg per Acre'
      }
    ],
    inStock: true,
    featured: false,
    image: '/images/gsp-granular.svg'
  },
  {
    id: 'prod-gsp-pct-410',
    slug: 'gsp-pct-410-seed-treatment',
    nameMr: 'जीएसपी पीसीटी ४१० (GSP PCT 410) बीजप्रक्रिया',
    nameEn: 'GSP PCT 410 Multi-Action Seed Treatment',
    brandId: 'gsp',
    categorySlug: 'pesticides',
    formulation: 'FS (Pyraclostrobin 3.5% + Thiram 15% + Clothianidin 22.5%)',
    summaryMr: 'पेरणीपूर्वी बियाण्यास बीजप्रक्रिया करून रोपवाटिका व उगवण अवस्थेतील बुरशी आणि जमिनीतील किडींपासून संरक्षण.',
    recommendedCrops: ['सोयाबीन (Soybean)', 'भुईमूग (Groundnut)', 'हरभरा (Gram)', 'मका (Maize)', 'कापूस (Cotton)'],
    packSizes: ['50 ml', '100 ml', '250 ml', '500 ml'],
    dosageGuide: [
      {
        stageMr: 'पेरणीपूर्वी बीजप्रक्रिया (Seed Treatment)',
        recommendation: 'बियाण्यावर एकसमान चोळून सावलीत सुकवावे',
        dosage: '2 - 3 ml per kg Seed'
      }
    ],
    inStock: true,
    featured: false,
    image: '/images/gsp-pgr-seed.svg'
  },
  {
    id: 'prod-gsp-slayer-pro',
    slug: 'gsp-slayer-pro-seed-treatment',
    nameMr: 'जीएसपी स्लेयर प्रो (GSP Slayer Pro) बीजप्रक्रिया',
    nameEn: 'GSP Slayer Pro Systemic Seed Treatment',
    brandId: 'gsp',
    categorySlug: 'pesticides',
    formulation: 'FS (Thiamethoxam Systemic Seed Dressing)',
    summaryMr: 'सुरुवातीच्या २५-३० दिवसांपर्यंत रसशोषक किडी व मातीतील किडींपासून कोवळ्या रोपांचे रक्षण करणारी बीजप्रक्रिया.',
    recommendedCrops: ['सोयाबीन (Soybean)', 'मका (Maize)', 'कापूस (Cotton)', 'गहू (Wheat)'],
    packSizes: ['100 ml', '250 ml', '500 ml'],
    dosageGuide: [
      {
        stageMr: 'पेरणीपूर्वी बीजप्रक्रिया (Seed Treatment)',
        recommendation: 'बियाण्यास हलक्या हाताने चोळून पेरणी करावी',
        dosage: '3 - 5 ml per kg Seed'
      }
    ],
    inStock: true,
    featured: false,
    image: '/images/gsp-pgr-seed.svg'
  },
  {
    id: 'prod-ideal-crop-nutrition',
    slug: 'ideal-crop-protection-nutrition',
    nameMr: 'आयडियल (Ideal) पीक संरक्षण व पोषण टॉनिक',
    nameEn: 'Ideal Crop Protection & Plant Nutrition',
    brandId: 'ideal',
    categorySlug: 'pesticides',
    formulation: 'Bio-Nutrition & Specialty Protection Grade',
    summaryMr: 'पिकाची रोगप्रतिकारक शक्ती, फूलगळ थांबवणे आणि उत्पादनाचा दर्जा सुधारण्यासाठी Ideal चे विशेष उत्पादन.',
    recommendedCrops: ['कांदा (Onion)', 'ऊस (Sugarcane)', 'तूर (Tur)', 'भाजीपाला (Vegetables)'],
    packSizes: ['250 ml', '500 ml', '1 Liter'],
    dosageGuide: [
      {
        stageMr: 'सुरुवातीची वाढ (Vegetative)',
        recommendation: 'आवश्यकतेनुसार १५ दिवसांच्या अंतराने',
        dosage: '1.5 - 2 ml per Liter water'
      },
      {
        stageMr: 'फुलोरा अवस्था (Flowering)',
        recommendation: 'फूलधारणा सुधारण्यासाठी फवारणी',
        dosage: '2 ml per Liter water'
      }
    ],
    inStock: true,
    featured: false,
    image: '/images/cat_pesticides.jpg'
  },

  // --- Battery Sprayers & Agri Tools ---
  {
    id: 'prod-16l-battery-sprayer',
    slug: '16l-battery-sprayer-pump',
    nameMr: '१६ लिटर बॅटरी फवारणी पंप (हेवी ड्युटी)',
    nameEn: '16L Heavy-Duty Battery Sprayer Pump',
    brandId: 'ideal',
    categorySlug: 'sprayers',
    formulation: '16 Liter Tank | 12V Rechargeable Battery | Dual/Single Motor Options',
    summaryMr: 'एका चार्जवर मोठ्या क्षेत्रावर एकसमान फवारणीसाठी टिकाऊ १६ लिटर बॅटरी पंप, अ‍ॅडजस्टेबल नोझल आणि आरामदायी पट्ट्यांसह.',
    recommendedCrops: ['सर्व शेती पिके (All Field Crops)', 'कांदा (Onion)', 'तूर (Tur)', 'भाजीपाला (Vegetables)'],
    packSizes: ['16L Single Motor', '16L Double Motor'],
    dosageGuide: [
      {
        stageMr: 'वापरापूर्वी तपासणी (Before Use)',
        recommendation: 'बॅटरी पूर्ण चार्ज करा व पाण्याने प्रेशर तपासा',
        dosage: '16 Liter Tank Capacity'
      },
      {
        stageMr: 'देखभाल (Maintenance)',
        recommendation: 'वापरानंतर स्वच्छ पाण्याने टँक व नोझल धुवून ठेवा',
        dosage: 'Regular Flushing'
      }
    ],
    inStock: true,
    featured: true,
    image: '/images/cat_sprayer.jpg'
  },
  {
    id: 'prod-manual-knapsack-pump',
    slug: 'manual-knapsack-sprayer-pump',
    nameMr: 'मॅन्युअल नॅपसॅक फवारणी पंप व सुटे भाग',
    nameEn: 'Manual Knapsack Sprayer Pump & Spare Parts',
    brandId: 'ideal',
    categorySlug: 'sprayers',
    formulation: '16 Liter Heavy Plastic Tank | Brass Lance & Trigger',
    summaryMr: 'विजेची गरज नसलेला टिकाऊ मॅन्युअल फवारणी पंप. तणनाशक व नियमित फवारणीसाठी सर्व सुट्या भागांसह उपलब्ध.',
    recommendedCrops: ['तणनाशक फवारणी (Herbicide Spray)', 'भाजीपाला (Vegetables)', 'बागायती पिके (Horticulture)'],
    packSizes: ['16L Standard Unit', 'Spare Nozzle Kit'],
    dosageGuide: [
      {
        stageMr: 'तणनाशक फवारणी (Herbicide)',
        recommendation: 'फ्लॅट फॅन / फ्लड जेट नोझल वापरावा',
        dosage: '15 - 16 Liter Tank'
      },
      {
        stageMr: 'कीटकनाशक फवारणी (Insecticide)',
        recommendation: 'होलो कोन नोझलने एकसमान फवारणी',
        dosage: '15 - 16 Liter Tank'
      }
    ],
    inStock: true,
    featured: false,
    image: '/images/cat_sprayer.jpg'
  },
  ...EXTRA_COMPANY_PRODUCTS,
  ...STORE_INVENTORY_PRODUCTS,
  ...COMPANY_CATALOG_UPDATES,
  ...EXCEL_CATALOG_PRODUCTS,
  ...FERTILIZER_CATALOG_PRODUCTS
];

function hydrateProduct(product) {
  if (!product) return null;
  const brand = getBrandById(product.brandId);
  const category = getCategoryBySlug(product.categorySlug);
  return {
    ...product,
    brand,
    category
  };
}

export function getProducts({ category, brand, search, featured } = {}) {
  let list = PRODUCTS;

  if (category && category !== 'all') {
    list = list.filter((p) => p.categorySlug === category);
  }
  if (brand && brand !== 'all') {
    list = list.filter((p) => p.brandId === brand);
  }
  if (featured === true || featured === 'true') {
    list = list.filter((p) => p.featured);
  }
  if (search && String(search).trim() !== '') {
    const q = String(search).trim().toLowerCase();
    list = list.filter(
      (p) =>
        p.nameMr.toLowerCase().includes(q) ||
        p.nameEn.toLowerCase().includes(q) ||
        p.brandId.toLowerCase().includes(q) ||
        p.categorySlug.toLowerCase().includes(q) ||
        p.summaryMr.toLowerCase().includes(q) ||
        p.recommendedCrops.some((c) => c.toLowerCase().includes(q))
    );
  }

  return list.map(hydrateProduct);
}

export function getProductBySlug(slug) {
  const found = PRODUCTS.find((p) => p.slug === slug);
  return hydrateProduct(found);
}

export function getRelatedProducts(product, limit = 3) {
  if (!product) return [];
  return PRODUCTS.filter(
    (p) =>
      p.slug !== product.slug &&
      (p.categorySlug === product.categorySlug || p.brandId === product.brandId)
  )
    .slice(0, limit)
    .map(hydrateProduct);
}
