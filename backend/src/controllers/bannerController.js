const bannerRepository = require('../repositories/bannerRepository');
const { validateBannerPayload } = require('../middleware/validate');

async function getBanners(req, res, next) {
  try {
    const onlyActive = req.query.active === 'true';
    const placement = req.query.placement;
    let banners = await bannerRepository.findAll(onlyActive);

    if (placement) {
      banners = banners.filter((b) => b.placement === placement);
    }

    return res.json({
      success: true,
      count: banners.length,
      data: banners,
    });
  } catch (err) {
    return next(err);
  }
}

async function createBanner(req, res, next) {
  try {
    const errors = validateBannerPayload(req.body || {}, false);
    if (errors.length) {
      return res.status(400).json({
        success: false,
        message: errors[0],
        errors,
      });
    }

    const created = await bannerRepository.create(req.body);
    return res.status(201).json({
      success: true,
      message: 'Banner created successfully.',
      data: created,
    });
  } catch (err) {
    return next(err);
  }
}

async function updateBanner(req, res, next) {
  try {
    const errors = validateBannerPayload(req.body || {}, true);
    if (errors.length) {
      return res.status(400).json({
        success: false,
        message: errors[0],
        errors,
      });
    }

    const updated = await bannerRepository.update(req.params.id, req.body);
    if (!updated) {
      return res.status(404).json({
        success: false,
        message: 'Banner not found.',
      });
    }

    return res.json({
      success: true,
      message: 'Banner updated successfully.',
      data: updated,
    });
  } catch (err) {
    return next(err);
  }
}

async function deleteBanner(req, res, next) {
  try {
    const removed = await bannerRepository.remove(req.params.id);
    if (!removed) {
      return res.status(404).json({
        success: false,
        message: 'Banner not found.',
      });
    }

    return res.json({
      success: true,
      message: 'Banner deleted successfully.',
      data: removed,
    });
  } catch (err) {
    return next(err);
  }
}

module.exports = {
  getBanners,
  createBanner,
  updateBanner,
  deleteBanner,
};
