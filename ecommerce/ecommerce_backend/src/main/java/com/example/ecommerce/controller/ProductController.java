package com.example.ecommerce.controller;

import com.example.ecommerce.model.Product;
import com.example.ecommerce.service.ProductService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@RestController
@RequestMapping("/api/products")
public class ProductController {

    private final ProductService productService;

    public ProductController(ProductService productService) { this.productService = productService; }

    @GetMapping("/public")
    public List<Product> list(@RequestParam(required = false) String q) {
        return productService.search(q);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Product> get(@PathVariable Long id) {
        return productService.getById(id).map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
    }

    // Admin endpoints
    @PostMapping("/admin")
    public ResponseEntity<?> create(@RequestPart("product") Product product,
                                    @RequestPart(value = "image", required = false) MultipartFile image) throws Exception {
        if (image != null) {
            byte[] bytes = image.getBytes();
            String filename = "product_" + System.currentTimeMillis();
            product = productService.createProductWithImage(product, bytes, filename);
        } else {
            product = productService.createProduct(product);
        }
        return ResponseEntity.ok(product);
    }

    @PutMapping("/admin/{id}")
    public ResponseEntity<?> update(@PathVariable Long id, @RequestBody Product p) {
        p.setId(id);
        return ResponseEntity.ok(productService.updateProduct(p));
    }

    @DeleteMapping("/admin/{id}")
    public ResponseEntity<?> delete(@PathVariable Long id) {
        productService.delete(id);
        return ResponseEntity.ok("Deleted");
    }
}

