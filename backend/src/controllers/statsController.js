const productRepository = require('../repositories/productRepository');
const categoryRepository = require('../repositories/categoryRepository');
const bannerRepository = require('../repositories/bannerRepository');

async function getDashboardStats(_req, res, next) {
  try {
    const [products, categories, banners, countsByCategory] = await Promise.all([
      productRepository.findAll({}),
      categoryRepository.findAll(),
      bannerRepository.findAll(false),
      productRepository.countByCategory(),
    ]);

    const inStockCount = products.filter((p) => p.inStock).length;
    const outOfStockCount = products.length - inStockCount;
    const featuredCount = products.filter((p) => p.isFeatured).length;
    const newArrivalsCount = products.filter((p) => p.isNewArrival).length;
    const activeBannersCount = banners.filter((b) => b.isActive).length;

    const categoryBreakdown = categories.map((cat) => ({
      id: cat.id,
      name: cat.name,
      slug: cat.slug,
      accentColor: cat.accentColor,
      productCount: countsByCategory[cat.name] || 0,
    }));

    return res.json({
      success: true,
      data: {
        totals: {
          products: products.length,
          categories: categories.length,
          inStock: inStockCount,
          outOfStock: outOfStockCount,
          featured: featuredCount,
          newArrivals: newArrivalsCount,
          banners: banners.length,
          activeBanners: activeBannersCount,
        },
        categoryBreakdown,
        recentProducts: products.slice(0, 6),
      },
    });
  } catch (err) {
    return next(err);
  }
}

module.exports = { getDashboardStats };
