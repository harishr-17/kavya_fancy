import api from './axios';

// Public config
export const fetchPublicConfig = () => api.get('/config').then((r) => r.data.data);

// Products
export const fetchProducts = (params = {}) => api.get('/products', { params }).then((r) => r.data);
export const fetchProductById = (id) => api.get(`/products/${id}`).then((r) => r.data.data);
export const createProduct = (data) => api.post('/products', data).then((r) => r.data);
export const updateProduct = (id, data) => api.put(`/products/${id}`, data).then((r) => r.data);
export const deleteProduct = (id) => api.delete(`/products/${id}`).then((r) => r.data);

// Categories
export const fetchCategories = () => api.get('/categories').then((r) => r.data.data);
export const createCategory = (data) => api.post('/categories', data).then((r) => r.data);
export const updateCategory = (id, data) => api.put(`/categories/${id}`, data).then((r) => r.data);
export const deleteCategory = (id) => api.delete(`/categories/${id}`).then((r) => r.data);

// Banners
export const fetchBanners = (params = {}) => api.get('/banners', { params }).then((r) => r.data.data);
export const createBanner = (data) => api.post('/banners', data).then((r) => r.data);
export const updateBanner = (id, data) => api.put(`/banners/${id}`, data).then((r) => r.data);
export const deleteBanner = (id) => api.delete(`/banners/${id}`).then((r) => r.data);

// Admin Auth
export const loginAdmin = (credentials) => api.post('/auth/login', credentials).then((r) => r.data.data);
export const fetchAdminProfile = () => api.get('/auth/me').then((r) => r.data.data.admin);
export const logoutAdmin = () => api.post('/auth/logout').then((r) => r.data);

// Stats
export const fetchDashboardStats = () => api.get('/stats').then((r) => r.data.data);

// Local Image Upload
export const uploadImage = (file) => {
  const formData = new FormData();
  formData.append('image', file);
  return api
    .post('/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    })
    .then((r) => r.data.data);
};
