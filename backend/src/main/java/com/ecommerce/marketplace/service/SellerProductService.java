package com.ecommerce.marketplace.service;

import com.ecommerce.marketplace.dto.*;
import com.ecommerce.marketplace.exception.BadRequestException;
import com.ecommerce.marketplace.exception.ResourceNotFoundException;
import com.ecommerce.marketplace.model.*;
import com.ecommerce.marketplace.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.HashSet;
import java.util.List;
import java.util.stream.Collectors;

@Service
@Transactional
public class SellerProductService {
    
    @Autowired
    private ProductRepository productRepository;
    
    @Autowired
    private SellerRepository sellerRepository;
    
    @Autowired
    private CategoryRepository categoryRepository;
    
    public ProductDto createProduct(Long userId, CreateProductRequest request) {
        Seller seller = sellerRepository.findByUserId(userId)
                .orElseThrow(() -> new BadRequestException("Seller profile not found. Please complete your seller registration."));
        
        Category category = categoryRepository.findById(request.getCategoryId())
                .orElseThrow(() -> new ResourceNotFoundException("Category", "id", request.getCategoryId()));
        
        Product product = Product.builder()
                .name(request.getName())
                .description(request.getDescription())
                .price(request.getPrice())
                .stockQuantity(request.getStockQuantity() != null ? request.getStockQuantity() : 0)
                .sku(request.getSku())
                .category(category)
                .seller(seller)
                .active(true)
                .rating(0.0)
                .reviewCount(0)
                .build();
        
        product = productRepository.save(product);
        
        // Add images
        if (request.getImages() != null && !request.getImages().isEmpty()) {
            List<ProductImage> images = new ArrayList<>();
            for (int i = 0; i < request.getImages().size(); i++) {
                ProductImage image = ProductImage.builder()
                        .product(product)
                        .imageUrl(request.getImages().get(i))
                        .isPrimary(i == 0)
                        .displayOrder(i)
                        .build();
                images.add(image);
            }
            product.setImages(new HashSet<>(images));
        }
        
        // Add variants
        if (request.getVariants() != null && !request.getVariants().isEmpty()) {
            List<ProductVariant> variants = new ArrayList<>();
            for (CreateProductRequest.ProductVariantRequest variantReq : request.getVariants()) {
                ProductVariant variant = ProductVariant.builder()
                        .product(product)
                        .name(variantReq.getName())
                        .value(variantReq.getValue())
                        .price(variantReq.getPrice() != null ? variantReq.getPrice() : product.getPrice())
                        .stockQuantity(variantReq.getStockQuantity() != null ? variantReq.getStockQuantity() : 0)
                        .sku(variantReq.getSku())
                        .build();
                variants.add(variant);
            }
            product.setVariants(new HashSet<>(variants));
        }
        
        product = productRepository.save(product);
        return convertToDto(product);
    }
    
    public ProductDto updateProduct(Long userId, Long productId, UpdateProductRequest request) {
        Seller seller = sellerRepository.findByUserId(userId)
                .orElseThrow(() -> new BadRequestException("Seller profile not found"));
        
        Product product = productRepository.findById(productId)
                .orElseThrow(() -> new ResourceNotFoundException("Product", "id", productId));
        
        // Check if product belongs to seller
        if (!product.getSeller().getId().equals(seller.getId())) {
            throw new BadRequestException("You don't have permission to update this product");
        }
        
        // Update basic fields
        product.setName(request.getName());
        product.setDescription(request.getDescription());
        if (request.getPrice() != null) {
            product.setPrice(request.getPrice());
        }
        if (request.getStockQuantity() != null) {
            product.setStockQuantity(request.getStockQuantity());
        }
        if (request.getSku() != null) {
            product.setSku(request.getSku());
        }
        if (request.getActive() != null) {
            product.setActive(request.getActive());
        }
        if (request.getCategoryId() != null) {
            Category category = categoryRepository.findById(request.getCategoryId())
                    .orElseThrow(() -> new ResourceNotFoundException("Category", "id", request.getCategoryId()));
            product.setCategory(category);
        }
        product.setUpdatedAt(LocalDateTime.now());
        
        // Update images
        if (request.getImages() != null) {
            product.getImages().clear();
            for (int i = 0; i < request.getImages().size(); i++) {
                ProductImage image = ProductImage.builder()
                        .product(product)
                        .imageUrl(request.getImages().get(i))
                        .isPrimary(i == 0)
                        .displayOrder(i)
                        .build();
                product.getImages().add(image);
            }
        }
        
        // Update variants
        if (request.getVariants() != null) {
            product.getVariants().clear();
            for (UpdateProductRequest.ProductVariantRequest variantReq : request.getVariants()) {
                ProductVariant variant;
                if (variantReq.getId() != null) {
                    variant = product.getVariants().stream()
                            .filter(v -> v.getId().equals(variantReq.getId()))
                            .findFirst()
                            .orElse(ProductVariant.builder().product(product).build());
                } else {
                    variant = ProductVariant.builder().product(product).build();
                }
                variant.setName(variantReq.getName());
                variant.setValue(variantReq.getValue());
                variant.setPrice(variantReq.getPrice() != null ? variantReq.getPrice() : product.getPrice());
                variant.setStockQuantity(variantReq.getStockQuantity() != null ? variantReq.getStockQuantity() : 0);
                variant.setSku(variantReq.getSku());
                product.getVariants().add(variant);
            }
        }
        
        product = productRepository.save(product);
        return convertToDto(product);
    }
    
    public void deleteProduct(Long userId, Long productId) {
        Seller seller = sellerRepository.findByUserId(userId)
                .orElseThrow(() -> new BadRequestException("Seller profile not found"));
        
        Product product = productRepository.findById(productId)
                .orElseThrow(() -> new ResourceNotFoundException("Product", "id", productId));
        
        // Check if product belongs to seller
        if (!product.getSeller().getId().equals(seller.getId())) {
            throw new BadRequestException("You don't have permission to delete this product");
        }
        
        productRepository.delete(product);
    }
    
    public Page<ProductDto> getSellerProducts(Long userId, Pageable pageable) {
        Seller seller = sellerRepository.findByUserId(userId)
                .orElseThrow(() -> new BadRequestException("Seller profile not found"));
        
        return productRepository.findBySellerId(seller.getId(), pageable)
                .map(this::convertToDto);
    }
    
    public ProductDto getSellerProduct(Long userId, Long productId) {
        Seller seller = sellerRepository.findByUserId(userId)
                .orElseThrow(() -> new BadRequestException("Seller profile not found"));
        
        Product product = productRepository.findByIdWithRelations(productId)
                .orElseThrow(() -> new ResourceNotFoundException("Product", "id", productId));
        
        // Check if product belongs to seller
        if (!product.getSeller().getId().equals(seller.getId())) {
            throw new BadRequestException("You don't have permission to access this product");
        }
        
        return convertToDto(product);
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
        
        List<ProductVariantDto> variants = product.getVariants().stream()
                .map(v -> ProductVariantDto.builder()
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
}





