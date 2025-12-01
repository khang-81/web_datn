package com.ecommerce.marketplace.service;

import com.ecommerce.marketplace.dto.CreateReviewRequest;
import com.ecommerce.marketplace.dto.ReviewDto;
import com.ecommerce.marketplace.exception.BadRequestException;
import com.ecommerce.marketplace.exception.ResourceNotFoundException;
import com.ecommerce.marketplace.model.Product;
import com.ecommerce.marketplace.model.Review;
import com.ecommerce.marketplace.model.User;
import com.ecommerce.marketplace.repository.ProductRepository;
import com.ecommerce.marketplace.repository.ReviewRepository;
import com.ecommerce.marketplace.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@Transactional
public class ReviewService {
    
    @Autowired
    private ReviewRepository reviewRepository;
    
    @Autowired
    private ProductRepository productRepository;
    
    @Autowired
    private UserRepository userRepository;
    
    public ReviewDto createReview(Long userId, CreateReviewRequest request) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", userId));
        
        Product product = productRepository.findById(request.getProductId())
                .orElseThrow(() -> new ResourceNotFoundException("Product", "id", request.getProductId()));
        
        // Check if user already reviewed this product
        reviewRepository.findByProductIdAndUserId(product.getId(), userId)
                .ifPresent(review -> {
                    throw new BadRequestException("You have already reviewed this product");
                });
        
        Review review = Review.builder()
                .product(product)
                .user(user)
                .rating(request.getRating())
                .comment(request.getComment())
                .build();
        
        review = reviewRepository.save(review);
        
        // Update product rating and review count
        updateProductRating(product.getId());
        
        return convertToDto(review);
    }
    
    public List<ReviewDto> getProductReviews(Long productId) {
        return reviewRepository.findByProductId(productId).stream()
                .map(this::convertToDto)
                .collect(Collectors.toList());
    }
    
    private void updateProductRating(Long productId) {
        Double avgRating = reviewRepository.calculateAverageRating(productId);
        Long reviewCount = reviewRepository.countByProductId(productId);
        
        Product product = productRepository.findById(productId)
                .orElseThrow(() -> new ResourceNotFoundException("Product", "id", productId));
        
        product.setRating(avgRating != null ? avgRating : 0.0);
        product.setReviewCount(reviewCount != null ? reviewCount.intValue() : 0);
        
        productRepository.save(product);
    }
    
    private ReviewDto convertToDto(Review review) {
        return ReviewDto.builder()
                .id(review.getId())
                .productId(review.getProduct().getId())
                .userId(review.getUser().getId())
                .username(review.getUser().getUsername())
                .rating(review.getRating())
                .comment(review.getComment())
                .createdAt(review.getCreatedAt())
                .updatedAt(review.getUpdatedAt())
                .build();
    }
}





