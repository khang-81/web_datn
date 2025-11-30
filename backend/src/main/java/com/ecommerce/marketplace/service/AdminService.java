package com.ecommerce.marketplace.service;

import com.ecommerce.marketplace.dto.ProductDto;
import com.ecommerce.marketplace.dto.CategoryDto;
import com.ecommerce.marketplace.exception.ResourceNotFoundException;
import com.ecommerce.marketplace.model.*;
import com.ecommerce.marketplace.model.enums.Role;
import com.ecommerce.marketplace.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@Transactional
public class AdminService {
    
    @Autowired
    private UserRepository userRepository;
    
    @Autowired
    private ProductRepository productRepository;
    
    @Autowired
    private OrderRepository orderRepository;
    
    @Autowired
    private CategoryRepository categoryRepository;
    
    // User Management
    public Page<User> getAllUsers(Pageable pageable) {
        return userRepository.findAll(pageable);
    }
    
    public User getUserById(Long id) {
        return userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", id));
    }
    
    public User updateUserRole(Long userId, Role role) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", userId));
        user.setRole(role);
        return userRepository.save(user);
    }
    
    public void deleteUser(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", userId));
        userRepository.delete(user);
    }
    
    // Product Management
    public Page<ProductDto> getAllProducts(Pageable pageable) {
        return productRepository.findAll(pageable)
                .map(this::convertToDto);
    }
    
    public void toggleProductStatus(Long productId, Boolean active) {
        Product product = productRepository.findById(productId)
                .orElseThrow(() -> new ResourceNotFoundException("Product", "id", productId));
        product.setActive(active);
        productRepository.save(product);
    }
    
    // Order Management  
    public Page<com.ecommerce.marketplace.dto.OrderDto> getAllOrders(Pageable pageable) {
        Page<Order> ordersPage = orderRepository.findAll(pageable);
        // Convert to DTOs - initialize collections to avoid lazy loading issues
        return ordersPage.map(order -> {
            // Initialize lazy collections
            order.getItems().size(); // Force load items
            order.getItems().forEach(item -> {
                item.getProduct().getName(); // Force load product
                if (item.getProduct().getImages() != null) {
                    item.getProduct().getImages().size(); // Force load images
                }
            });
            return convertOrderToDto(order);
        });
    }
    
    // Category Management
    public CategoryDto createCategory(com.ecommerce.marketplace.dto.CreateCategoryRequest request) {
        Category category = Category.builder()
                .name(request.getName())
                .description(request.getDescription())
                .imageUrl(request.getImageUrl())
                .build();
        if (request.getParentId() != null) {
            Category parent = categoryRepository.findById(request.getParentId())
                    .orElseThrow(() -> new ResourceNotFoundException("Category", "id", request.getParentId()));
            category.setParent(parent);
        }
        category = categoryRepository.save(category);
        return convertCategoryToDto(category);
    }
    
    public CategoryDto updateCategory(Long categoryId, com.ecommerce.marketplace.dto.UpdateCategoryRequest request) {
        Category category = categoryRepository.findById(categoryId)
                .orElseThrow(() -> new ResourceNotFoundException("Category", "id", categoryId));
        if (request.getName() != null) {
            category.setName(request.getName());
        }
        if (request.getDescription() != null) {
            category.setDescription(request.getDescription());
        }
        if (request.getImageUrl() != null) {
            category.setImageUrl(request.getImageUrl());
        }
        category = categoryRepository.save(category);
        return convertCategoryToDto(category);
    }
    
    public void deleteCategory(Long categoryId) {
        Category category = categoryRepository.findById(categoryId)
                .orElseThrow(() -> new ResourceNotFoundException("Category", "id", categoryId));
        categoryRepository.delete(category);
    }
    
    private ProductDto convertToDto(Product product) {
        List<String> images = product.getImages().stream()
                .sorted((a, b) -> {
                    if (a.getIsPrimary()) return -1;
                    if (b.getIsPrimary()) return 1;
                    return a.getDisplayOrder().compareTo(b.getDisplayOrder());
                })
                .map(ProductImage::getImageUrl)
                .collect(Collectors.toList());
        
        List<com.ecommerce.marketplace.dto.ProductVariantDto> variants = product.getVariants().stream()
                .map(v -> com.ecommerce.marketplace.dto.ProductVariantDto.builder()
                        .id(v.getId())
                        .name(v.getName())
                        .value(v.getValue())
                        .price(v.getPrice())
                        .stockQuantity(v.getStockQuantity())
                        .sku(v.getSku())
                        .build())
                .collect(Collectors.toList());
        
        return ProductDto.builder()
                .id(product.getId())
                .name(product.getName())
                .description(product.getDescription())
                .price(product.getPrice())
                .stockQuantity(product.getStockQuantity())
                .sku(product.getSku())
                .categoryId(product.getCategory().getId())
                .categoryName(product.getCategory().getName())
                .sellerId(product.getSeller().getId())
                .sellerName(product.getSeller().getStoreName())
                .rating(product.getRating())
                .reviewCount(product.getReviewCount())
                .active(product.getActive())
                .images(images)
                .variants(variants)
                .createdAt(product.getCreatedAt())
                .build();
    }
    
    private com.ecommerce.marketplace.dto.OrderDto convertOrderToDto(Order order) {
        List<com.ecommerce.marketplace.dto.OrderItemDto> items = order.getItems().stream()
                .map(item -> {
                    String productImage = item.getProduct().getImages().stream()
                            .filter(ProductImage::getIsPrimary)
                            .findFirst()
                            .map(ProductImage::getImageUrl)
                            .orElse("");
                    
                    return com.ecommerce.marketplace.dto.OrderItemDto.builder()
                            .id(item.getId())
                            .productId(item.getProduct().getId())
                            .productName(item.getProduct().getName())
                            .productImage(productImage)
                            .variantId(item.getVariant() != null ? item.getVariant().getId() : null)
                            .variantName(item.getVariant() != null ? item.getVariant().getName() : null)
                            .quantity(item.getQuantity())
                            .price(item.getPrice())
                            .subtotal(item.getPrice().multiply(java.math.BigDecimal.valueOf(item.getQuantity())))
                            .build();
                })
                .collect(Collectors.toList());
        
        return com.ecommerce.marketplace.dto.OrderDto.builder()
                .id(order.getId())
                .orderNumber(order.getOrderNumber())
                .totalAmount(order.getTotalAmount())
                .shippingFee(order.getShippingFee())
                .shippingAddress(order.getShippingAddress())
                .shippingName(order.getShippingName())
                .shippingPhone(order.getShippingPhone())
                .status(order.getStatus())
                .paymentMethod(order.getPaymentMethod())
                .paymentStatus(order.getPaymentStatus())
                .items(items)
                .createdAt(order.getCreatedAt())
                .updatedAt(order.getUpdatedAt())
                .build();
    }
    
    private CategoryDto convertCategoryToDto(Category category) {
        return CategoryDto.builder()
                .id(category.getId())
                .name(category.getName())
                .description(category.getDescription())
                .imageUrl(category.getImageUrl())
                .build();
    }
}

