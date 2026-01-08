/**
 * productService.js - Backend API ile iletişim için servis katmanı
 * Tüm HTTP istekleri burada toplanır
 */

const API_URL = 'http://localhost:8080/api/products';

/**
 * Tüm ürünleri getir
 */
export const getAllProducts = async () => {
  const response = await fetch(API_URL);
  if (!response.ok) {
    throw new Error('Ürünler yüklenemedi');
  }
  return response.json();
};

/**
 * ID'ye göre ürün getir
 */
export const getProductById = async (id) => {
  const response = await fetch(`${API_URL}/${id}`);
  if (!response.ok) {
    throw new Error('Ürün bulunamadı');
  }
  return response.json();
};

/**
 * Yeni ürün ekle
 */
export const createProduct = async (product) => {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(product),
  });
  if (!response.ok) {
    throw new Error('Ürün eklenemedi');
  }
  return response.json();
};

/**
 * Ürün güncelle
 */
export const updateProduct = async (id, product) => {
  const response = await fetch(`${API_URL}/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(product),
  });
  if (!response.ok) {
    throw new Error('Ürün güncellenemedi');
  }
  return response.json();
};

/**
 * Ürün sil
 */
export const deleteProduct = async (id) => {
  const response = await fetch(`${API_URL}/${id}`, {
    method: 'DELETE',
  });
  if (!response.ok) {
    throw new Error('Ürün silinemedi');
  }
};

