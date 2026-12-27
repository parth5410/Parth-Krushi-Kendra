import { getAllBrands } from '../models/BrandModel.js';
import { getAllCategories } from '../models/CategoryModel.js';
import { getProductBySlug, getProducts, getRelatedProducts } from '../models/ProductModel.js';
import { buildWhatsappUrl } from '../config/storeConfig.js';

export const ProductController = {
  listCatalog(req, res) {
    const { category = 'all', brand = 'all', search = '' } = req.query;
    const allProducts = getProducts();
    const brandCounts = {};
    for (const p of allProducts) {
      brandCounts[p.brandId] = (brandCounts[p.brandId] || 0) + 1;
    }

    const products = getProducts({ category, brand, search });
    const categories = getAllCategories();
    const brands = getAllBrands()
      .map((b) => ({ ...b, productCount: brandCounts[b.id] || 0 }))
      .filter((b) => b.productCount > 0);

    res.json({
      success: true,
      filters: { category, brand, search },
      total: products.length,
      categories,
      brands,
      products
    });
  },

  showDetail(req, res) {
    const { slug } = req.params;
    const product = getProductBySlug(slug);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'उत्पादन आढळले नाही (Product not found).'
      });
    }

    const relatedProducts = getRelatedProducts(product, 3);
    const whatsappMessage = `नमस्कार मे. पार्थ कृषी केंद्र, मला "${product.nameMr}" (${product.nameEn}) बद्दल उपलब्धता, पॅक साईज आणि योग्य वापराचे मार्गदर्शन हवे आहे.`;

    res.json({
      success: true,
      product,
      relatedProducts,
      whatsappUrl: buildWhatsappUrl(whatsappMessage)
    });
  }
};
