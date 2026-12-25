const path = require('path');
const crypto = require('crypto');
const env = require('../config/env');
const JsonStore = require('./jsonStore');

const store = new JsonStore(path.join(env.dataDir, 'products.json'), []);

const slugify = (text = '') =>
  String(text)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

const productRepository = {
  async findAll(filters = {}) {
    let items = [...store.readAll()];

    if (filters.search) {
      const q = String(filters.search).toLowerCase().trim();
      items = items.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          (p.description && p.description.toLowerCase().includes(q)) ||
          (p.category && p.category.toLowerCase().includes(q)) ||
          (Array.isArray(p.tags) && p.tags.some((t) => t.toLowerCase().includes(q)))
      );
    }

    if (filters.category && filters.category.toLowerCase() !== 'all') {
      const cat = String(filters.category).toLowerCase().trim();
      items = items.filter(
        (p) =>
          p.category.toLowerCase() === cat ||
          (p.categorySlug && p.categorySlug.toLowerCase() === cat)
      );
    }

    if (filters.featured !== undefined && filters.featured !== '') {
      const flag = filters.featured === true || filters.featured === 'true';
      items = items.filter((p) => Boolean(p.isFeatured) === flag);
    }

    if (filters.newArrival !== undefined && filters.newArrival !== '') {
      const flag = filters.newArrival === true || filters.newArrival === 'true';
      items = items.filter((p) => Boolean(p.isNewArrival) === flag);
    }

    if (filters.inStock !== undefined && filters.inStock !== '') {
      const flag = filters.inStock === true || filters.inStock === 'true';
      items = items.filter((p) => Boolean(p.inStock) === flag);
    }

    if (filters.minPrice !== undefined && filters.minPrice !== '') {
      const min = Number(filters.minPrice);
      if (!Number.isNaN(min)) {
        items = items.filter((p) => Number(p.price) >= min);
      }
    }

    if (filters.maxPrice !== undefined && filters.maxPrice !== '') {
      const max = Number(filters.maxPrice);
      if (!Number.isNaN(max)) {
        items = items.filter((p) => Number(p.price) <= max);
      }
    }

    switch (filters.sort) {
      case 'price_asc':
        items.sort((a, b) => Number(a.price) - Number(b.price));
        break;
      case 'price_desc':
        items.sort((a, b) => Number(b.price) - Number(a.price));
        break;
      case 'name_asc':
        items.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'newest':
      default:
        items.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        break;
    }

    return items;
  },

  async findById(id) {
    return store.readAll().find((p) => p.id === id) || null;
  },

  async findBySlug(slug) {
    return store.readAll().find((p) => p.slug === slug) || null;
  },

  async create(payload) {
    const items = store.readAll();
    const now = new Date().toISOString();
    const baseSlug = slugify(payload.name);
    let uniqueSlug = baseSlug || `product-${Date.now()}`;
    let counter = 1;
    while (items.some((p) => p.slug === uniqueSlug)) {
      uniqueSlug = `${baseSlug}-${counter++}`;
    }

    const newProduct = {
      id: `prod_${crypto.randomBytes(6).toString('hex')}`,
      name: payload.name.trim(),
      slug: uniqueSlug,
      description: (payload.description || '').trim(),
      shortDescription: (payload.shortDescription || payload.description || '').trim().slice(0, 140),
      price: Number(payload.price),
      originalPrice: payload.originalPrice ? Number(payload.originalPrice) : null,
      category: payload.category.trim(),
      categorySlug: slugify(payload.category),
      image: payload.image || '',
      images: Array.isArray(payload.images) && payload.images.length
        ? payload.images
        : payload.image
        ? [payload.image]
        : [],
      inStock: payload.inStock !== undefined ? Boolean(payload.inStock) : true,
      stockCount: payload.stockCount !== undefined && payload.stockCount !== '' ? Number(payload.stockCount) : 15,
      isFeatured: Boolean(payload.isFeatured),
      isNewArrival: Boolean(payload.isNewArrival),
      badge: (payload.badge || '').trim(),
      sku: (payload.sku || `KF-${Math.floor(1000 + Math.random() * 9000)}`).trim(),
      material: (payload.material || '').trim(),
      color: (payload.color || '').trim(),
      tags: Array.isArray(payload.tags) ? payload.tags : [],
      rating: payload.rating !== undefined ? Number(payload.rating) : 4.8,
      createdAt: now,
      updatedAt: now,
    };

    items.unshift(newProduct);
    store.writeAll(items);
    return newProduct;
  },

  async update(id, payload) {
    const items = store.readAll();
    const index = items.findIndex((p) => p.id === id);
    if (index === -1) return null;

    const existing = items[index];
    const updatedCategory = payload.category !== undefined ? payload.category.trim() : existing.category;
    const updatedImage = payload.image !== undefined ? payload.image : existing.image;
    const updatedImages =
      Array.isArray(payload.images) && payload.images.length
        ? payload.images
        : payload.image !== undefined
        ? [payload.image, ...(existing.images || []).slice(1)].filter(Boolean)
        : existing.images;

    const updated = {
      ...existing,
      ...payload,
      id: existing.id,
      slug: payload.name && payload.name !== existing.name ? `${slugify(payload.name)}-${existing.id.slice(-4)}` : existing.slug,
      name: payload.name !== undefined ? payload.name.trim() : existing.name,
      description: payload.description !== undefined ? payload.description.trim() : existing.description,
      shortDescription:
        payload.shortDescription !== undefined
          ? payload.shortDescription.trim()
          : payload.description !== undefined
          ? payload.description.trim().slice(0, 140)
          : existing.shortDescription,
      price: payload.price !== undefined ? Number(payload.price) : existing.price,
      originalPrice:
        payload.originalPrice !== undefined
          ? payload.originalPrice === '' || payload.originalPrice === null
            ? null
            : Number(payload.originalPrice)
          : existing.originalPrice,
      category: updatedCategory,
      categorySlug: slugify(updatedCategory),
      image: updatedImage,
      images: updatedImages,
      inStock: payload.inStock !== undefined ? Boolean(payload.inStock) : existing.inStock,
      stockCount:
        payload.stockCount !== undefined && payload.stockCount !== ''
          ? Number(payload.stockCount)
          : existing.stockCount,
      isFeatured: payload.isFeatured !== undefined ? Boolean(payload.isFeatured) : existing.isFeatured,
      isNewArrival: payload.isNewArrival !== undefined ? Boolean(payload.isNewArrival) : existing.isNewArrival,
      updatedAt: new Date().toISOString(),
    };

    items[index] = updated;
    store.writeAll(items);
    return updated;
  },

  async remove(id) {
    const items = store.readAll();
    const index = items.findIndex((p) => p.id === id);
    if (index === -1) return null;
    const [removed] = items.splice(index, 1);
    store.writeAll(items);
    return removed;
  },

  async countByCategory() {
    const counts = {};
    for (const p of store.readAll()) {
      const key = p.category;
      counts[key] = (counts[key] || 0) + 1;
    }
    return counts;
  },
};

module.exports = productRepository;
