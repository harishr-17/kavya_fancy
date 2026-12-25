const path = require('path');
const crypto = require('crypto');
const env = require('../config/env');
const JsonStore = require('./jsonStore');

const store = new JsonStore(path.join(env.dataDir, 'banners.json'), []);

const bannerRepository = {
  async findAll(onlyActive = false) {
    let items = [...store.readAll()];
    if (onlyActive) {
      items = items.filter((b) => Boolean(b.isActive));
    }
    return items.sort((a, b) => (a.displayOrder ?? 99) - (b.displayOrder ?? 99));
  },

  async findById(id) {
    return store.readAll().find((b) => b.id === id) || null;
  },

  async create(payload) {
    const items = store.readAll();
    const now = new Date().toISOString();

    const newBanner = {
      id: `ban_${crypto.randomBytes(5).toString('hex')}`,
      title: payload.title.trim(),
      subtitle: (payload.subtitle || '').trim(),
      eyebrow: (payload.eyebrow || '').trim(),
      ctaText: (payload.ctaText || 'Shop Now').trim(),
      ctaLink: (payload.ctaLink || '/shop').trim(),
      image: payload.image || '',
      placement: payload.placement || 'hero', // 'hero' | 'offer'
      discountLabel: (payload.discountLabel || '').trim(),
      isActive: payload.isActive !== undefined ? Boolean(payload.isActive) : true,
      displayOrder: payload.displayOrder !== undefined ? Number(payload.displayOrder) : items.length + 1,
      createdAt: now,
      updatedAt: now,
    };

    items.push(newBanner);
    store.writeAll(items);
    return newBanner;
  },

  async update(id, payload) {
    const items = store.readAll();
    const index = items.findIndex((b) => b.id === id);
    if (index === -1) return null;

    const existing = items[index];
    const updated = {
      ...existing,
      ...payload,
      id: existing.id,
      title: payload.title !== undefined ? payload.title.trim() : existing.title,
      subtitle: payload.subtitle !== undefined ? payload.subtitle.trim() : existing.subtitle,
      eyebrow: payload.eyebrow !== undefined ? payload.eyebrow.trim() : existing.eyebrow,
      ctaText: payload.ctaText !== undefined ? payload.ctaText.trim() : existing.ctaText,
      ctaLink: payload.ctaLink !== undefined ? payload.ctaLink.trim() : existing.ctaLink,
      isActive: payload.isActive !== undefined ? Boolean(payload.isActive) : existing.isActive,
      displayOrder: payload.displayOrder !== undefined ? Number(payload.displayOrder) : existing.displayOrder,
      updatedAt: new Date().toISOString(),
    };

    items[index] = updated;
    store.writeAll(items);
    return updated;
  },

  async remove(id) {
    const items = store.readAll();
    const index = items.findIndex((b) => b.id === id);
    if (index === -1) return null;
    const [removed] = items.splice(index, 1);
    store.writeAll(items);
    return removed;
  },
};

module.exports = bannerRepository;
