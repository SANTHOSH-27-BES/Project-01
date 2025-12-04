package com.example.ecommerce.controller;

import com.example.ecommerce.model.CartItem;
import com.example.ecommerce.service.CartService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/cart")
public class CartController {

    private final CartService cartService;

    public CartController(CartService cartService) { this.cartService = cartService; }

    record AddRequest(Long userId, Long productId, int quantity) {}

    @PostMapping("/add")
    public ResponseEntity<CartItem> add(@RequestBody AddRequest req) {
        return ResponseEntity.ok(cartService.addToCart(req.userId(), req.productId(), req.quantity()));
    }

    @GetMapping("/{userId}")
    public List<CartItem> get(@PathVariable Long userId) { return cartService.getCart(userId); }

    @DeleteMapping("/item/{id}")
    public ResponseEntity<?> remove(@PathVariable Long id) {
        cartService.removeFromCart(id);
        return ResponseEntity.ok("Removed");
    }
}

