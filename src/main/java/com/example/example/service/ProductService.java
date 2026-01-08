package com.example.example.service;

import com.example.example.model.Product;
import com.example.example.repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

/**
 * ProductService - İş mantığı (business logic) katmanı
 * Controller ile Repository arasında köprü görevi görür
 * İş kuralları ve validasyonlar burada yapılır
 */
@Service
public class ProductService {
    
    @Autowired
    private ProductRepository productRepository;
    
    /**
     * Tüm ürünleri getir
     */
    public List<Product> getAllProducts() {
        return productRepository.findAll();
    }
    
    /**
     * ID'ye göre ürün getir
     */
    public Optional<Product> getProductById(Long id) {
        return productRepository.findById(id);
    }
    
    /**
     * Yeni ürün ekle
     */
    public Product createProduct(Product product) {
        return productRepository.save(product);
    }
    
    /**
     * Ürün güncelle
     */
    public Product updateProduct(Long id, Product productDetails) {
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Ürün bulunamadı: " + id));
        
        product.setName(productDetails.getName());
        product.setDescription(productDetails.getDescription());
        product.setPrice(productDetails.getPrice());
        product.setStock(productDetails.getStock());
        
        return productRepository.save(product);
    }
    
    /**
     * Ürün sil
     */
    public void deleteProduct(Long id) {
        productRepository.deleteById(id);
    }
}

