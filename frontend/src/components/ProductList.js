import React, { useState, useEffect } from 'react';
import { getAllProducts, deleteProduct } from '../services/productService';
import ProductForm from './ProductForm';
import './ProductList.css';

/**
 * ProductList - Ürün listesi ve CRUD işlemlerini yöneten ana komponent
 * useState: Komponent içinde state (durum) yönetimi için
 * useEffect: Komponent yüklendiğinde ve güncellendiğinde çalışır
 */
const ProductList = () => {
  const [products, setProducts] = useState([]); // Ürün listesi
  const [loading, setLoading] = useState(true); // Yükleme durumu
  const [error, setError] = useState(null); // Hata durumu
  const [showForm, setShowForm] = useState(false); // Form görünürlüğü
  const [editingProduct, setEditingProduct] = useState(null); // Düzenlenen ürün

  // Komponent yüklendiğinde ürünleri getir
  useEffect(() => {
    loadProducts();
  }, []);

  /**
   * Backend'den tüm ürünleri yükle
   */
  const loadProducts = async () => {
    try {
      setLoading(true);
      const data = await getAllProducts();
      setProducts(data);
      setError(null);
    } catch (err) {
      setError('Ürünler yüklenirken hata oluştu');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  /**
   * Ürün silme işlemi
   */
  const handleDelete = async (id) => {
    if (window.confirm('Bu ürünü silmek istediğinize emin misiniz?')) {
      try {
        await deleteProduct(id);
        loadProducts(); // Listeyi yenile
      } catch (err) {
        alert('Ürün silinirken hata oluştu');
        console.error(err);
      }
    }
  };

  /**
   * Düzenleme formunu aç
   */
  const handleEdit = (product) => {
    setEditingProduct(product);
    setShowForm(true);
  };

  /**
   * Yeni ürün formunu aç
   */
  const handleAddNew = () => {
    setEditingProduct(null);
    setShowForm(true);
  };

  /**
   * Form kapandığında listeyi yenile
   */
  const handleFormClose = () => {
    setShowForm(false);
    setEditingProduct(null);
    loadProducts();
  };

  if (loading) {
    return <div className="loading">Yükleniyor...</div>;
  }

  return (
    <div className="product-container">
      <div className="product-header">
        <h1>Ürün Yönetimi</h1>
        <button className="btn btn-primary" onClick={handleAddNew}>
          + Yeni Ürün Ekle
        </button>
      </div>

      {error && <div className="error-message">{error}</div>}

      {showForm && (
        <ProductForm
          product={editingProduct}
          onClose={handleFormClose}
        />
      )}

      <div className="table-container">
        <table className="product-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Ürün Adı</th>
              <th>Açıklama</th>
              <th>Fiyat</th>
              <th>Stok</th>
              <th>İşlemler</th>
            </tr>
          </thead>
          <tbody>
            {products.length === 0 ? (
              <tr>
                <td colSpan="6" className="empty-message">
                  Henüz ürün eklenmemiş
                </td>
              </tr>
            ) : (
              products.map((product) => (
                <tr key={product.id}>
                  <td>{product.id}</td>
                  <td>{product.name}</td>
                  <td>{product.description || '-'}</td>
                  <td>{product.price?.toFixed(2)} ₺</td>
                  <td>{product.stock || 0}</td>
                  <td>
                    <button
                      className="btn btn-edit"
                      onClick={() => handleEdit(product)}
                    >
                      Düzenle
                    </button>
                    <button
                      className="btn btn-delete"
                      onClick={() => handleDelete(product.id)}
                    >
                      Sil
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ProductList;

