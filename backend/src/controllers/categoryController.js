const categoryRepository = require('../repositories/categoryRepository');
const productRepository = require('../repositories/productRepository');
const { validateCategoryPayload } = require('../middleware/validate');

async function getCategories(_req, res, next) {
  try {
    const [categories, counts] = await Promise.all([
      categoryRepository.findAll(),
      productRepository.countByCategory(),
    ]);

    const enriched = categories.map((cat) => ({
      ...cat,
      productCount: counts[cat.name] || 0,
    }));

    return res.json({
      success: true,
      count: enriched.length,
      data: enriched,
    });
  } catch (err) {
    return next(err);
  }
}

async function createCategory(req, res, next) {
  try {
    const errors = validateCategoryPayload(req.body || {}, false);
    if (errors.length) {
      return res.status(400).json({
        success: false,
        message: errors[0],
        errors,
      });
    }

    const existing = await categoryRepository.findByName(req.body.name);
    if (existing) {
      return res.status(409).json({
        success: false,
        message: 'A category with that name already exists.',
      });
    }

    const created = await categoryRepository.create(req.body);
    return res.status(201).json({
      success: true,
      message: 'Category created successfully.',
      data: { ...created, productCount: 0 },
    });
  } catch (err) {
    return next(err);
  }
}

async function updateCategory(req, res, next) {
  try {
    const errors = validateCategoryPayload(req.body || {}, true);
    if (errors.length) {
      return res.status(400).json({
        success: false,
        message: errors[0],
        errors,
      });
    }

    const existing = await categoryRepository.findById(req.params.id);
    if (!existing) {
      return res.status(404).json({
        success: false,
        message: 'Category not found.',
      });
    }

    if (req.body.name && req.body.name.trim().toLowerCase() !== existing.name.toLowerCase()) {
      const duplicate = await categoryRepository.findByName(req.body.name);
      if (duplicate) {
        return res.status(409).json({
          success: false,
          message: 'Another category with that name already exists.',
        });
      }
    }

    const updated = await categoryRepository.update(req.params.id, req.body);

    // Keep products synced if category name changed
    if (req.body.name && req.body.name.trim() !== existing.name) {
      const relatedProducts = await productRepository.findAll({ category: existing.name });
      for (const prod of relatedProducts) {
        await productRepository.update(prod.id, { category: updated.name });
      }
    }

    return res.json({
      success: true,
      message: 'Category updated successfully.',
      data: updated,
    });
  } catch (err) {
    return next(err);
  }
}

async function deleteCategory(req, res, next) {
  try {
    const existing = await categoryRepository.findById(req.params.id);
    if (!existing) {
      return res.status(404).json({
        success: false,
        message: 'Category not found.',
      });
    }

    const counts = await productRepository.countByCategory();
    if ((counts[existing.name] || 0) > 0) {
      return res.status(400).json({
        success: false,
        message: `Cannot delete "${existing.name}" because ${counts[existing.name]} product(s) still belong to it. Move or delete those products first.`,
      });
    }

    const removed = await categoryRepository.remove(req.params.id);
    return res.json({
      success: true,
      message: 'Category deleted successfully.',
      data: removed,
    });
  } catch (err) {
    return next(err);
  }
}

module.exports = {
  getCategories,
  createCategory,
  updateCategory,
  deleteCategory,
};
