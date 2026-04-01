package com.example.cartservice.controller;

import com.example.cartservice.model.Cart;
import com.example.cartservice.repository.CartRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;
import java.util.Optional;

@RestController
@RequestMapping("/cart")
public class CartController {

    @Autowired
    private CartRepository repo;

    // 🔹 Add product to cart
    @PostMapping("/add")
    public ResponseEntity<Cart> addToCart(
            @RequestParam Integer userId,
            @RequestParam String productId) {

        Cart cart = repo.findByUserId(userId)
                .orElseGet(() -> {
                    Cart newCart = new Cart();
                    newCart.setUserId(userId);
                    newCart.setProductIds(new ArrayList<>());
                    return newCart;
                });

        cart.getProductIds().add(productId);

        return ResponseEntity.ok(repo.save(cart));
    }

    // 🔹 View cart
    @GetMapping("/{userId}")
    public ResponseEntity<Cart> getCart(@PathVariable Integer userId) {

        return repo.findByUserId(userId)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // 🔹 Remove product from cart (CORRECT FIX)
    @DeleteMapping("/remove/{userId}/{productId}")
    public ResponseEntity<String> removeFromCart(
            @PathVariable Integer userId,
            @PathVariable String productId) {

        Optional<Cart> cartOpt = repo.findByUserId(userId);

        if (cartOpt.isEmpty()) {
            return ResponseEntity.badRequest().body("Cart not found");
        }

        Cart cart = cartOpt.get(); // ✅ extract value

        cart.getProductIds().remove(productId);

        repo.save(cart);

        return ResponseEntity.ok("Removed from cart");
    }

    // 🔹 Clear cart
    @DeleteMapping("/clear/{userId}")
    public ResponseEntity<String> clearCart(@PathVariable Integer userId) {

        repo.findByUserId(userId).ifPresent(repo::delete);

        return ResponseEntity.ok("Cart cleared");
    }
}