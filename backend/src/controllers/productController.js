const productRepository = require('../repositories/productRepository');
const { validateProductPayload } = require('../middleware/validate');

async function getProducts(req, res, next) {
  try {
    const { search, category, featured, newArrival, inStock, minPrice, maxPrice, sort } = req.query;
    const products = await productRepository.findAll({
      search,
      category,
      featured,
      newArrival,
      inStock,
      minPrice,
      maxPrice,
      sort,
    });

    return res.json({
      success: true,
      count: products.length,
      data: products,
    });
  } catch (err) {
    return next(err);
  }
}

async function getProductById(req, res, next) {
  try {
    const { id } = req.params;
    let product = await productRepository.findById(id);
    if (!product) {
      product = await productRepository.findBySlug(id);
    }

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found.',
      });
    }

    return res.json({
      success: true,
      data: product,
    });
  } catch (err) {
    return next(err);
  }
}

async function createProduct(req, res, next) {
  try {
    const errors = validateProductPayload(req.body || {}, false);
    if (errors.length) {
      return res.status(400).json({
        success: false,
        message: errors[0],
        errors,
      });
    }

    const product = await productRepository.create(req.body);
    return res.status(201).json({
      success: true,
      message: 'Product created successfully.',
      data: product,
    });
  } catch (err) {
    return next(err);
  }
}

async function updateProduct(req, res, next) {
  try {
    const errors = validateProductPayload(req.body || {}, true);
    if (errors.length) {
      return res.status(400).json({
        success: false,
        message: errors[0],
        errors,
      });
    }

    const updated = await productRepository.update(req.params.id, req.body);
    if (!updated) {
      return res.status(404).json({
        success: false,
        message: 'Product not found.',
      });
    }

    return res.json({
      success: true,
      message: 'Product updated successfully.',
      data: updated,
    });
  } catch (err) {
    return next(err);
  }
}

async function deleteProduct(req, res, next) {
  try {
    const removed = await productRepository.remove(req.params.id);
    if (!removed) {
      return res.status(404).json({
        success: false,
        message: 'Product not found.',
      });
    }

    return res.json({
      success: true,
      message: 'Product deleted successfully.',
      data: removed,
    });
  } catch (err) {
    return next(err);
  }
}

module.exports = {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
};
