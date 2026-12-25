const path = require('path');
const crypto = require('crypto');
const env = require('../config/env');
const JsonStore = require('./jsonStore');

const store = new JsonStore(path.join(env.dataDir, 'categories.json'), []);

const slugify = (text = '') =>
  String(text)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

const categoryRepository = {
  async findAll() {
    return [...store.readAll()].sort((a, b) => (a.displayOrder ?? 99) - (b.displayOrder ?? 99));
  },

  async findById(id) {
    return store.readAll().find((c) => c.id === id) || null;
  },

  async findBySlug(slug) {
    return store.readAll().find((c) => c.slug === slug) || null;
  },

  async findByName(name) {
    const lower = String(name).toLowerCase().trim();
    return store.readAll().find((c) => c.name.toLowerCase() === lower) || null;
  },

  async create(payload) {
    const items = store.readAll();
    const name = payload.name.trim();
    const slug = slugify(payload.slug || name);
    const now = new Date().toISOString();

    const newCategory = {
      id: `cat_${crypto.randomBytes(5).toString('hex')}`,
      name,
      slug,
      description: (payload.description || '').trim(),
      image: payload.image || '',
      accentColor: payload.accentColor || '#F7DCE4',
      displayOrder: payload.displayOrder !== undefined ? Number(payload.displayOrder) : items.length + 1,
      isActive: payload.isActive !== undefined ? Boolean(payload.isActive) : true,
      createdAt: now,
      updatedAt: now,
    };

    items.push(newCategory);
    store.writeAll(items);
    return newCategory;
  },

  async update(id, payload) {
    const items = store.readAll();
    const index = items.findIndex((c) => c.id === id);
    if (index === -1) return null;

    const existing = items[index];
    const name = payload.name !== undefined ? payload.name.trim() : existing.name;

    const updated = {
      ...existing,
      ...payload,
      id: existing.id,
      name,
      slug: payload.slug ? slugify(payload.slug) : payload.name ? slugify(name) : existing.slug,
      description: payload.description !== undefined ? payload.description.trim() : existing.description,
      displayOrder: payload.displayOrder !== undefined ? Number(payload.displayOrder) : existing.displayOrder,
      isActive: payload.isActive !== undefined ? Boolean(payload.isActive) : existing.isActive,
      updatedAt: new Date().toISOString(),
    };

    items[index] = updated;
    store.writeAll(items);
    return updated;
  },

  async remove(id) {
    const items = store.readAll();
    const index = items.findIndex((c) => c.id === id);
    if (index === -1) return null;
    const [removed] = items.splice(index, 1);
    store.writeAll(items);
    return removed;
  },
};

module.exports = categoryRepository;
