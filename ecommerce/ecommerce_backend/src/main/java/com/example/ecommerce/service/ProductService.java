package com.example.ecommerce.service;

import com.example.ecommerce.model.Product;
import com.example.ecommerce.repository.ProductRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class ProductService {
    private final ProductRepository productRepository;
    private final CloudinaryService cloudinaryService;

    public ProductService(ProductRepository productRepository, CloudinaryService cloudinaryService) {
        this.productRepository = productRepository;
        this.cloudinaryService = cloudinaryService;
    }

    public Product createProduct(Product p) { return productRepository.save(p); }

    public Product createProductWithImage(Product p, byte[] imageBytes, String filename) {
        String url = cloudinaryService.uploadFile(imageBytes, filename);
        p.setImageUrl(url);
        return productRepository.save(p);
    }

    public Optional<Product> getById(Long id) { return productRepository.findById(id); }

    public List<Product> search(String q) {
        if (q == null || q.isBlank()) return productRepository.findAll();
        return productRepository.searchProducts(q);
    }
    public Product updateProduct(Product updated) { return productRepository.save(updated); }

    public void delete(Long id) { productRepository.deleteById(id); }
}

