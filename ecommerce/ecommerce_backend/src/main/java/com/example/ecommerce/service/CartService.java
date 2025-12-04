package com.example.ecommerce.service;

import com.example.ecommerce.model.CartItem;
import com.example.ecommerce.model.Product;
import com.example.ecommerce.model.User;
import com.example.ecommerce.repository.CartItemRepository;
import com.example.ecommerce.repository.ProductRepository;
import com.example.ecommerce.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CartService {
    private final CartItemRepository cartRepo;
    private final ProductRepository productRepo;
    private final UserRepository userRepo;

    public CartService(CartItemRepository cartRepo, ProductRepository productRepo, UserRepository userRepo) {
        this.cartRepo = cartRepo;
        this.productRepo = productRepo;
        this.userRepo = userRepo;
    }

    public CartItem addToCart(Long userId, Long productId, int qty) {
        User user = userRepo.findById(userId).orElseThrow(()->new RuntimeException("User not found"));
        Product product = productRepo.findById(productId).orElseThrow(()->new RuntimeException("Product Not Found"));
        var existing = cartRepo.findByUserIdAndProductId(userId, productId);
        if (existing.isPresent()) {
            CartItem it = existing.get();
            it.setQuantity(it.getQuantity() + qty);
            return cartRepo.save(it);
        }
        CartItem it = new CartItem();
        it.setUser(user);
        it.setProduct(product);
        it.setQuantity(qty);
        return cartRepo.save(it);
    }

    public List<CartItem> getCart(Long userId) { return cartRepo.findByUserId(userId); }

    public void removeFromCart(Long itemId) { cartRepo.deleteById(itemId); }
}
