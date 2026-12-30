export const CATEGORIES = [
  {
    slug: 'fertilizers',
    titleMr: 'खते व विद्राव्य अन्नद्रव्ये',
    titleEn: 'Fertilizers & Soluble Nutrients',
    descriptionMr: 'मातीचा पोत सुधारणारी NPK, पोटॅश, आणि ठिबक/फवारणीसाठी १००% विद्राव्य खते.',
    brands: ['Mahadhan', 'Jay Kisan', 'RCF', 'IPL', 'Fertis HYDRA', 'GSFC (Sardar)', 'Aries Agro', 'Nisarga Crop Care', 'Vanita Agro'],
    image: '/images/cat_fertilizers.jpg'
  },
  {
    slug: 'seeds',
    titleMr: 'सुधारित बियाणे',
    titleEn: 'Certified Hybrid Seeds',
    descriptionMr: 'उच्च उगवण क्षमता असलेली व बार्शी-सोलापूर परिसरास अनुकूल सुधारित संकरित बियाणे.',
    brands: ['Bayer CropScience', 'Mahabeej', 'Devgiri Seeds', 'Mahyco Seeds', 'Nuziveedu Seeds'],
    image: '/images/cat_seeds.jpg'
  },
  {
    slug: 'pesticides',
    titleMr: 'कीटकनाशके व बुरशीनाशके',
    titleEn: 'Pesticides & Fungicides',
    descriptionMr: 'रसशोषक किडी, अळी, करपा आणि तणांच्या प्रभावी नियंत्रणासाठी अधिकृत उत्पादने.',
    brands: ['UPL', 'Sumitomo Chemical India', 'Dhanuka', 'GSP', 'BASF', 'Kay Bee Bio-Organics', 'Tractor Brand (IIL)', 'Savil (Sainath Agro)', 'Manisha Agro', 'Ideal'],
    image: '/images/cat_pesticides.jpg'
  },
  {
    slug: 'sprayers',
    titleMr: 'फवारणी पंप व कृषी अवजारे',
    titleEn: 'Battery Sprayers & Agri Tools',
    descriptionMr: 'टिकाऊ १६ लिटर बॅटरी फवारणी पंप, मॅन्युअल नॅपसॅक पंप आणि अत्यावश्यक स्पेअर पार्ट्स.',
    brands: ['16L Battery Sprayer', 'Manual Pumps'],
    image: '/images/cat_sprayer.jpg'
  }
];

export function getAllCategories() {
  return CATEGORIES;
}

export function getCategoryBySlug(slug) {
  return CATEGORIES.find((c) => c.slug === slug) || null;
}
