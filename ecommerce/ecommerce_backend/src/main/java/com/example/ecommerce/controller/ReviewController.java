package com.example.ecommerce.controller;

import com.example.ecommerce.model.Review;
import com.example.ecommerce.service.ReviewService;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;

import java.util.List;

@RestController
@RequestMapping("/api/reviews")
public class ReviewController {

    private final ReviewService reviewService;

    public ReviewController(ReviewService reviewService) { this.reviewService = reviewService; }

    record AddReview(Long userId, Long productId, int rating, String comment) {}


    @PostMapping("/add")
    public ResponseEntity<?> add(@RequestBody AddReview req) {
        if (req.rating() < 1 || req.rating() > 5) {
            return ResponseEntity.badRequest().body("Rating must be between 1 and 5");
        }

        Review r = reviewService.addReview(
                req.userId(),
                req.productId(),
                req.rating(),
                req.comment()
        );

        return ResponseEntity.ok(r);
    }

    @GetMapping("/product/{productId}")
    public List<Review> byProduct(@PathVariable Long productId) { return reviewService.getByProduct(productId); }
}

