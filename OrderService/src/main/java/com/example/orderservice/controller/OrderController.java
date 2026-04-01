package com.example.orderservice.controller;

import com.example.orderservice.model.CartDTO;
import com.example.orderservice.model.Order;
import com.example.orderservice.model.ProductDTO;
import com.example.orderservice.repository.OrderRepository;

import jakarta.servlet.http.HttpServletRequest;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.client.RestTemplate;

import java.util.List;

@RestController
@RequestMapping("/orders")
public class OrderController {

    @Autowired
    private OrderRepository repo;

    @Autowired
    private RestTemplate restTemplate;

    // View all orders
    @GetMapping("/view")
    public List<Order> viewOrders() {
        return repo.findAll();
    }

    // Checkout
    @PostMapping("/checkout/{userId}")
    public ResponseEntity<String> checkout(@PathVariable Integer userId,
                                           HttpServletRequest request) {

        // 🔐 Get JWT token from request
        String token = request.getHeader("Authorization");

        if (token == null || token.isEmpty()) {
            return ResponseEntity.status(401).body("Missing Authorization token");
        }

        HttpHeaders headers = new HttpHeaders();
        headers.set("Authorization", token);

        HttpEntity<String> entity = new HttpEntity<>(headers);

        String cartServiceUrl = "http://localhost:8084/cart/" + userId;
        String userServiceUrl = "http://localhost:8082/users/searchuser/" + userId;
        String productServiceUrl = "http://localhost:8081/products/";

        try {

            System.out.println("STEP 1: Validate user");

            // ✅ 1. Validate user
            restTemplate.exchange(
                    userServiceUrl,
                    HttpMethod.GET,
                    entity,
                    Void.class
            );

            System.out.println("STEP 2: Fetch cart");

            // ✅ 2. Get cart
            ResponseEntity<CartDTO> cartResponse =
                    restTemplate.exchange(
                            cartServiceUrl,
                            HttpMethod.GET,
                            entity,
                            CartDTO.class
                    );

            CartDTO cart = cartResponse.getBody();

            if (cart == null || cart.getProductIds() == null || cart.getProductIds().isEmpty()) {
                return ResponseEntity.badRequest().body("Cart is empty!");
            }

            System.out.println("STEP 3: Process products");

            // ✅ 3. Validate products + reduce stock
            for (String productId : cart.getProductIds()) {

                System.out.println("Checking product: " + productId);

                ResponseEntity<ProductDTO> productResponse =
                        restTemplate.exchange(
                                productServiceUrl + productId,
                                HttpMethod.GET,
                                entity,
                                ProductDTO.class
                        );

                ProductDTO product = productResponse.getBody();

                if (product == null) {
                    System.out.println("❌ Product not found");
                    return ResponseEntity.badRequest()
                            .body("Product not found: " + productId);
                }

                System.out.println("Product stock: " + product.getStock());

                if (product.getStock() <= 0) {
                    System.out.println("❌ Out of stock");
                    return ResponseEntity.badRequest()
                            .body("Out of stock: " + productId);
                }

                System.out.println("Reducing stock...");

                try {
                    restTemplate.exchange(
                            productServiceUrl + "reduce/" + productId,
                            HttpMethod.PUT,
                            entity,
                            Void.class
                    );
                    System.out.println("✅ Stock reduced!");
                } catch (Exception e) {
                    System.out.println("❌ ERROR reducing stock");
                    e.printStackTrace();
                    return ResponseEntity.status(500)
                            .body("Error reducing stock: " + e.getMessage());
                }
            }
            System.out.println("STEP 4: Save order");

            // ✅ 4. Save order
            Order order = new Order();
            order.setUserId(userId);
            order.setProductIds(cart.getProductIds());

            repo.save(order);

            System.out.println("STEP 5: Clear cart");

            // ✅ 5. Clear cart
            restTemplate.exchange(
                    "http://localhost:8084/cart/clear/" + userId,
                    HttpMethod.DELETE,
                    entity,
                    Void.class
            );

            return ResponseEntity.ok("✅ Checkout successful! Order placed.");

        } catch (Exception e) {
            e.printStackTrace(); // 🔥 prints real error
            return ResponseEntity.status(500)
                    .body("❌ Checkout failed: " + e.getMessage());
        }
    }
}