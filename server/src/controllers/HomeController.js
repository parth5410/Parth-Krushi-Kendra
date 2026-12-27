import { STORE_CONFIG } from '../config/storeConfig.js';
import { getAllBrands } from '../models/BrandModel.js';
import { getAllCategories } from '../models/CategoryModel.js';
import { getProducts } from '../models/ProductModel.js';

export const HomeController = {
  index(_req, res) {
    const categories = getAllCategories();
    const brands = getAllBrands();
    const featuredProducts = getProducts({ featured: true });

    res.json({
      success: true,
      store: STORE_CONFIG,
      categories,
      brands,
      featuredProducts,
      stats: {
        brandCount: brands.length,
        categoryCount: categories.length,
        productCount: getProducts().length
      }
    });
  }
};
