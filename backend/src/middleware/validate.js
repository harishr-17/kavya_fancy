function validateProductPayload(body, isUpdate = false) {
  const errors = [];

  if (!isUpdate || body.name !== undefined) {
    if (!body.name || typeof body.name !== 'string' || body.name.trim().length < 2) {
      errors.push('Product name is required (at least 2 characters).');
    }
  }

  if (!isUpdate || body.price !== undefined) {
    const price = Number(body.price);
    if (Number.isNaN(price) || price <= 0) {
      errors.push('Price must be a positive number.');
    }
  }

  if (body.originalPrice !== undefined && body.originalPrice !== '' && body.originalPrice !== null) {
    const orig = Number(body.originalPrice);
    if (Number.isNaN(orig) || orig < 0) {
      errors.push('Original price must be a non-negative number.');
    }
  }

  if (!isUpdate || body.category !== undefined) {
    if (!body.category || typeof body.category !== 'string' || !body.category.trim()) {
      errors.push('Product category is required.');
    }
  }

  if (body.stockCount !== undefined && body.stockCount !== '') {
    const count = Number(body.stockCount);
    if (Number.isNaN(count) || count < 0) {
      errors.push('Stock count must be 0 or greater.');
    }
  }

  return errors;
}

function validateCategoryPayload(body, isUpdate = false) {
  const errors = [];
  if (!isUpdate || body.name !== undefined) {
    if (!body.name || typeof body.name !== 'string' || body.name.trim().length < 2) {
      errors.push('Category name is required (at least 2 characters).');
    }
  }
  return errors;
}

function validateBannerPayload(body, isUpdate = false) {
  const errors = [];
  if (!isUpdate || body.title !== undefined) {
    if (!body.title || typeof body.title !== 'string' || body.title.trim().length < 2) {
      errors.push('Banner title is required (at least 2 characters).');
    }
  }
  return errors;
}

module.exports = {
  validateProductPayload,
  validateCategoryPayload,
  validateBannerPayload,
};
