// src/services/carService.js
import axios from 'axios';

const API = import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000/api';

// Configure axios to include JWT on every request if present, except for /users/
axios.interceptors.request.use(config => {
  // Exclure les requêtes vers '/users/' pour l'inscription
  if (!config.url.includes('/users/')) {
    const token = localStorage.getItem('access_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
});

// Authentification
export const login = async ({ username, password }) => {
  const response = await axios.post(`${API}/token/`, { username, password });
  localStorage.setItem('access_token', response.data.access);
  localStorage.setItem('refresh_token', response.data.refresh);
  return response.data;
};

export const refreshToken = async () => {
  const refresh = localStorage.getItem('refresh_token');
  if (!refresh) throw new Error('Pas de refresh token');
  const response = await axios.post(`${API}/token/refresh/`, { refresh });
  localStorage.setItem('access_token', response.data.access);
  return response.data;
};

export const logout = () => {
  localStorage.removeItem('access_token');
  localStorage.removeItem('refresh_token');
};
// Marques
export const fetchBrands = () => axios.get(`${API}/brands/`).then(res => res.data);
export const createBrand = (brandData) => axios.post(`${API}/brands/`, brandData).then(res => res.data);
export const deleteBrand = (brandId) => axios.delete(`${API}/brands/${brandId}/`).then(() => ({ success: true }));

// Modèles
export const fetchModels = (brandId) => axios.get(`${API}/models/`, { params: { brand: brandId } }).then(res => res.data);
export const createModel = ({ brand, name }) => axios.post(`${API}/models/`, { brand_id: brand, name }).then(res => res.data);
export const deleteModel = (modelId) => axios.delete(`${API}/models/${modelId}/`).then(() => ({ success: true }));

// Voitures
export const fetchCars = (filters = {}) => axios.get(`${API}/cars/`, { params: filters }).then(res => res.data);
export const fetchCar = (id) => axios.get(`${API}/cars/${id}/`).then(res => res.data);
export const createCar = (carData) => axios.post(`${API}/cars/`, carData).then(res => res.data);
export const updateCar = (id, carData) => axios.patch(`${API}/cars/${id}/`, carData).then(res => res.data);
export const deleteCar = (id) => axios.delete(`${API}/cars/${id}/`).then(() => ({ success: true }));
