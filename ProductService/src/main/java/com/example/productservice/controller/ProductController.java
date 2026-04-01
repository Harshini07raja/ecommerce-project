package com.example.productservice.controller;

import com.example.productservice.model.Product;
import com.example.productservice.repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/products")
public class ProductController {

    @Autowired
    private ProductRepository repo;

    // 🔹 Get all products
    @GetMapping("/view")
    public ResponseEntity<List<Product>> getAllProducts() {
        return ResponseEntity.ok(repo.findAll());
    }

    @PostMapping("/add")
    public ResponseEntity<Product> addProduct(@RequestBody Product product) {

        if (product.getProductName() == null || product.getProductName().isEmpty()) {
            return ResponseEntity.badRequest().body(null);
        }

        if (product.getStock() < 0) {
            return ResponseEntity.badRequest().body(null);
        }

        return ResponseEntity.ok(repo.save(product));
    }

    // 🔹 Get product by ID
    @GetMapping("/{id}")
    public ResponseEntity<Product> getProductById(@PathVariable String id) {
        return repo.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // 🔹 Delete product
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteProduct(@PathVariable String id) {
        if (repo.existsById(id)) {
            repo.deleteById(id);
            return ResponseEntity.ok("Product deleted successfully");
        } else {
            return ResponseEntity.notFound().build();
        }
    }
    @PutMapping("/reduce/{id}")
    public ResponseEntity<String> reduceStock(@PathVariable String id) {

        Product product = repo.findById(id).orElse(null);

        if (product == null) {
            return ResponseEntity.badRequest().body("Product not found");
        }

        if (product.getStock() <= 0) {
            return ResponseEntity.badRequest().body("Out of stock");
        }

        product.setStock(product.getStock() - 1);
        repo.save(product);

        return ResponseEntity.ok("Stock reduced");
    }
}