package com.ecommerce.marketplace.service;

import com.ecommerce.marketplace.dto.ProductDto;
import com.ecommerce.marketplace.dto.ProductVariantDto;
import com.ecommerce.marketplace.exception.ResourceNotFoundException;
import com.ecommerce.marketplace.model.*;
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
public class ProductService {
    
    @Autowired
    private ProductRepository productRepository;
    
    @Autowired
    private CategoryRepository categoryRepository;
    
    @Autowired
    private SellerRepository sellerRepository;
    
    public Page<ProductDto> getAllProducts(Pageable pageable) {
        return productRepository.findByActiveTrue(pageable)
                .map(this::convertToDto);
    }
    
    public Page<ProductDto> getProductsByCategory(Long categoryId, Pageable pageable) {
        return productRepository.findByCategoryIdAndActiveTrue(categoryId, pageable)
                .map(this::convertToDto);
    }
    
    public Page<ProductDto> searchProducts(String keyword, Pageable pageable) {
        return productRepository.searchProducts(keyword, pageable)
                .map(this::convertToDto);
    }
    
    public ProductDto getProductById(Long id) {
        Product product = productRepository.findByIdWithRelations(id)
                .orElseThrow(() -> new ResourceNotFoundException("Product", "id", id));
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

