import { Router } from 'express';
import { HomeController } from '../controllers/HomeController.js';
import { ProductController } from '../controllers/ProductController.js';
import { ContactController } from '../controllers/ContactController.js';
import { getAllBrands } from '../models/BrandModel.js';
import { getAllCategories } from '../models/CategoryModel.js';
import { SPRAY_SCHEDULE_META, SPRAY_SCHEDULE_ROWS } from '../data/spraySchedule.js';

const router = Router();

router.get('/health', (_req, res) => {
  res.json({ status: 'ok', service: 'parth-krushi-kendra-api' });
});

router.get('/home', HomeController.index);
router.get('/brands', (_req, res) => res.json({ success: true, brands: getAllBrands() }));
router.get('/categories', (_req, res) => res.json({ success: true, categories: getAllCategories() }));

router.get('/products', ProductController.listCatalog);
router.get('/products/:slug', ProductController.showDetail);

router.get('/schedule', (_req, res) => {
  res.json({
    success: true,
    meta: SPRAY_SCHEDULE_META,
    rows: SPRAY_SCHEDULE_ROWS
  });
});

router.get('/contact', ContactController.showStore);
router.get('/inquiries', ContactController.listInquiries);
router.post('/inquiries', ContactController.submitInquiry);

export default router;
