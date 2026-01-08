package com.example.example.repository;

import com.example.example.model.Product;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

/**
 * ProductRepository - Veritabanı işlemleri için interface
 * JpaRepository'den extend edilerek otomatik CRUD metodları sağlanır
 * Spring Data JPA tarafından otomatik implement edilir
 */
@Repository
public interface ProductRepository extends JpaRepository<Product, Long> {
    // JpaRepository zaten şu metodları sağlıyor:
    // - findAll() - Tüm ürünleri getir
    // - findById(id) - ID'ye göre ürün bul
    // - save(product) - Ürün kaydet/güncelle
    // - deleteById(id) - ID'ye göre ürün sil
}

