package com.ecommerce.marketplace.controller;

import com.ecommerce.marketplace.dto.CreateReviewRequest;
import com.ecommerce.marketplace.dto.ReviewDto;
import com.ecommerce.marketplace.security.UserPrincipal;
import com.ecommerce.marketplace.service.ReviewService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/reviews")
public class ReviewController {
    
    @Autowired
    private ReviewService reviewService;
    
    @PostMapping
    public ResponseEntity<ReviewDto> createReview(
            @AuthenticationPrincipal UserPrincipal userPrincipal,
            @Valid @RequestBody CreateReviewRequest request) {
        ReviewDto review = reviewService.createReview(userPrincipal.getId(), request);
        return new ResponseEntity<>(review, HttpStatus.CREATED);
    }
    
    @GetMapping("/product/{productId}")
    public ResponseEntity<List<ReviewDto>> getProductReviews(@PathVariable Long productId) {
        List<ReviewDto> reviews = reviewService.getProductReviews(productId);
        return ResponseEntity.ok(reviews);
    }
}





