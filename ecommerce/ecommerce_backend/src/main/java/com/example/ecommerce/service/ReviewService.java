package com.example.ecommerce.service;

import com.example.ecommerce.model.Review;
import com.example.ecommerce.model.Product;
import com.example.ecommerce.model.User;
import com.example.ecommerce.repository.ReviewRepository;
import com.example.ecommerce.repository.ProductRepository;
import com.example.ecommerce.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ReviewService {
    private final ReviewRepository reviewRepo;
    private final ProductRepository productRepo;
    private final UserRepository userRepo;

    public ReviewService(ReviewRepository reviewRepo, ProductRepository productRepo, UserRepository userRepo) {
        this.reviewRepo = reviewRepo;
        this.productRepo = productRepo;
        this.userRepo = userRepo;
    }

    public Review addReview(Long userId, Long productId, int rating, String comment) {
        User user = userRepo.findById(userId).orElseThrow();
        Product product = productRepo.findById(productId).orElseThrow();
        Review review = new Review();
        review.setUser(user);
        review.setProduct(product);
        review.setRating(rating);
        review.setComment(comment);
        review = reviewRepo.save(review);

        double total = product.getAvgRating() * product.getRatingCount();
        total += rating;
        int newCount = product.getRatingCount() + 1;
        product.setRatingCount(newCount);
        product.setAvgRating(total / newCount);
        productRepo.save(product);

        return review;
    }

    public List<Review> getByProduct(Long productId) { return reviewRepo.findByProductId(productId); }
}

