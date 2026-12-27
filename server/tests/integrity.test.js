import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { AUTHORIZED_BRANDS, getBrandById } from '../src/models/BrandModel.js';
import { CATEGORIES, getCategoryBySlug } from '../src/models/CategoryModel.js';
import { PRODUCTS, getProducts, getProductBySlug, getRelatedProducts } from '../src/models/ProductModel.js';
import { SPRAY_SCHEDULE_META, SPRAY_SCHEDULE_ROWS } from '../src/data/spraySchedule.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '../..');
const publicDir = path.join(rootDir, 'client', 'public');

test('All brands have unique IDs and required fields', () => {
  const ids = new Set();
  for (const brand of AUTHORIZED_BRANDS) {
    assert.ok(brand.id, 'Brand id is required');
    assert.ok(brand.name, `Brand ${brand.id} name is required`);
    assert.ok(!ids.has(brand.id), `Duplicate brand id: ${brand.id}`);
    ids.add(brand.id);
  }
});

test('All categories have unique slugs and existing images', () => {
  const slugs = new Set();
  for (const cat of CATEGORIES) {
    assert.ok(cat.slug, 'Category slug is required');
    assert.ok(!slugs.has(cat.slug), `Duplicate category slug: ${cat.slug}`);
    slugs.add(cat.slug);
    assert.ok(cat.image, `Category ${cat.slug} image is required`);
    const imgPath = path.join(publicDir, cat.image.replace(/^\//, ''));
    assert.ok(fs.existsSync(imgPath), `Missing category image: ${imgPath}`);
  }
});

test('All products have unique id/slug, valid brand/category, packSizes, and existing images', () => {
  const ids = new Set();
  const slugs = new Set();

  assert.ok(PRODUCTS.length > 0, 'PRODUCTS should not be empty');

  for (const p of PRODUCTS) {
    assert.ok(p.id, 'Product id is required');
    assert.ok(!ids.has(p.id), `Duplicate product id: ${p.id}`);
    ids.add(p.id);

    assert.ok(p.slug, `Product ${p.id} slug is required`);
    assert.ok(!slugs.has(p.slug), `Duplicate product slug: ${p.slug}`);
    slugs.add(p.slug);

    assert.ok(p.nameMr, `Product ${p.id} nameMr is required`);
    assert.ok(p.nameEn, `Product ${p.id} nameEn is required`);
    assert.ok(getBrandById(p.brandId), `Product ${p.id} has unknown brandId: ${p.brandId}`);
    assert.ok(getCategoryBySlug(p.categorySlug), `Product ${p.id} has unknown categorySlug: ${p.categorySlug}`);
    assert.ok(Array.isArray(p.packSizes) && p.packSizes.length > 0, `Product ${p.id} must have packSizes`);

    assert.ok(p.image, `Product ${p.id} image is required`);
    const imgPath = path.join(publicDir, p.image.replace(/^\//, ''));
    assert.ok(fs.existsSync(imgPath), `Missing product image for ${p.id}: ${imgPath}`);
  }
});

test('ProductModel query helpers work properly', () => {
  const all = getProducts();
  assert.equal(all.length, PRODUCTS.length);

  const gsp = getProducts({ brand: 'gsp' });
  assert.ok(gsp.length >= 40, 'Expected at least 40 GSP products');
  assert.ok(gsp.every((p) => p.brandId === 'gsp'));

  const seeds = getProducts({ category: 'seeds' });
  assert.ok(seeds.length > 0);
  assert.ok(seeds.every((p) => p.categorySlug === 'seeds'));

  const first = getProductBySlug(PRODUCTS[0].slug);
  assert.ok(first);
  assert.ok(first.brand);
  assert.ok(first.category);

  const related = getRelatedProducts(first, 3);
  assert.ok(related.length <= 3);
  assert.ok(related.every((r) => r.slug !== first.slug));
});

test('Spray schedule has 64 sequential days with valid fields', () => {
  assert.equal(SPRAY_SCHEDULE_ROWS.length, SPRAY_SCHEDULE_META.totalDays);
  const days = new Set();

  SPRAY_SCHEDULE_ROWS.forEach((row, index) => {
    assert.equal(row.day, index + 1, `Expected sequential day ${index + 1}, got ${row.day}`);
    assert.ok(!days.has(row.day), `Duplicate schedule day: ${row.day}`);
    days.add(row.day);
    assert.ok(row.disease && row.disease.trim() !== '', `Day ${row.day} disease/stage is required`);
  });
});
