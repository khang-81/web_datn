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

import java.util.*;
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
    
    @Autowired
    private ProductImageRepository productImageRepository;
    
    @Autowired
    private ProductVariantRepository productVariantRepository;
    
    public Page<ProductDto> getAllProducts(Pageable pageable) {
        Page<Product> productsPage = productRepository.findByActiveTrue(pageable);
        Map<Long, List<ProductImage>> imagesMap = new HashMap<>();
        Map<Long, List<ProductVariant>> variantsMap = new HashMap<>();
        
        // Batch fetch images and variants
        if (!productsPage.getContent().isEmpty()) {
            List<Long> productIds = productsPage.getContent().stream()
                    .map(Product::getId)
                    .collect(Collectors.toList());
            
            imagesMap = productImageRepository.findByProductIdIn(productIds).stream()
                    .collect(Collectors.groupingBy(img -> img.getProduct().getId()));
            variantsMap = productVariantRepository.findByProductIdIn(productIds).stream()
                    .collect(Collectors.groupingBy(var -> var.getProduct().getId()));
        }
        
        final Map<Long, List<ProductImage>> finalImagesMap = imagesMap;
        final Map<Long, List<ProductVariant>> finalVariantsMap = variantsMap;
        
        return productsPage.map(product -> convertToDto(product, 
                finalImagesMap.getOrDefault(product.getId(), Collections.emptyList()),
                finalVariantsMap.getOrDefault(product.getId(), Collections.emptyList())));
    }
    
    public Page<ProductDto> getProductsByCategory(Long categoryId, Pageable pageable) {
        Page<Product> productsPage = productRepository.findByCategoryIdAndActiveTrue(categoryId, pageable);
        return enrichAndConvert(productsPage);
    }
    
    public Page<ProductDto> searchProducts(String keyword, Pageable pageable) {
        Page<Product> productsPage = productRepository.searchProducts(keyword, pageable);
        return enrichAndConvert(productsPage);
    }
    
    private Page<ProductDto> enrichAndConvert(Page<Product> productsPage) {
        Map<Long, List<ProductImage>> imagesMap = new HashMap<>();
        Map<Long, List<ProductVariant>> variantsMap = new HashMap<>();
        
        if (!productsPage.getContent().isEmpty()) {
            List<Long> productIds = productsPage.getContent().stream()
                    .map(Product::getId)
                    .collect(Collectors.toList());
            
            imagesMap = productImageRepository.findByProductIdIn(productIds).stream()
                    .collect(Collectors.groupingBy(img -> img.getProduct().getId()));
            variantsMap = productVariantRepository.findByProductIdIn(productIds).stream()
                    .collect(Collectors.groupingBy(var -> var.getProduct().getId()));
        }
        
        final Map<Long, List<ProductImage>> finalImagesMap = imagesMap;
        final Map<Long, List<ProductVariant>> finalVariantsMap = variantsMap;
        
        return productsPage.map(product -> convertToDto(product,
                finalImagesMap.getOrDefault(product.getId(), Collections.emptyList()),
                finalVariantsMap.getOrDefault(product.getId(), Collections.emptyList())));
    }
    
    public ProductDto getProductById(Long id) {
        Product product = productRepository.findByIdWithRelations(id)
                .orElseThrow(() -> new ResourceNotFoundException("Product", "id", id));
        return convertToDto(product);
    }
    
    private ProductDto convertToDto(Product product) {
        // For single product (getProductById), use entity's collections
        List<String> images = new ArrayList<>();
        if (product.getImages() != null && !product.getImages().isEmpty()) {
            images = product.getImages().stream()
                    .sorted((a, b) -> {
                        if (a.getIsPrimary() != null && a.getIsPrimary()) return -1;
                        if (b.getIsPrimary() != null && b.getIsPrimary()) return 1;
                        int orderA = a.getDisplayOrder() != null ? a.getDisplayOrder() : Integer.MAX_VALUE;
                        int orderB = b.getDisplayOrder() != null ? b.getDisplayOrder() : Integer.MAX_VALUE;
                        return Integer.compare(orderA, orderB);
                    })
                    .map(ProductImage::getImageUrl)
                    .collect(Collectors.toList());
        }
        
        List<ProductVariantDto> variants = new ArrayList<>();
        if (product.getVariants() != null && !product.getVariants().isEmpty()) {
            variants = product.getVariants().stream()
                    .map(v -> ProductVariantDto.builder()
                            .id(v.getId())
                            .name(v.getName())
                            .value(v.getValue())
                            .price(v.getPrice())
                            .stockQuantity(v.getStockQuantity())
                            .sku(v.getSku())
                            .build())
                    .collect(Collectors.toList());
        }
        
        return buildProductDto(product, images, variants);
    }
    
    private ProductDto convertToDto(Product product, List<ProductImage> images, List<ProductVariant> variants) {
        // For paginated queries, use batch-fetched data
        List<String> imageUrls = images.stream()
                .sorted((a, b) -> {
                    if (a.getIsPrimary() != null && a.getIsPrimary()) return -1;
                    if (b.getIsPrimary() != null && b.getIsPrimary()) return 1;
                    int orderA = a.getDisplayOrder() != null ? a.getDisplayOrder() : Integer.MAX_VALUE;
                    int orderB = b.getDisplayOrder() != null ? b.getDisplayOrder() : Integer.MAX_VALUE;
                    return Integer.compare(orderA, orderB);
                })
                .map(ProductImage::getImageUrl)
                .collect(Collectors.toList());
        
        List<ProductVariantDto> variantDtos = variants.stream()
                .map(v -> ProductVariantDto.builder()
                        .id(v.getId())
                        .name(v.getName())
                        .value(v.getValue())
                        .price(v.getPrice())
                        .stockQuantity(v.getStockQuantity())
                        .sku(v.getSku())
                        .build())
                .collect(Collectors.toList());
        
        return buildProductDto(product, imageUrls, variantDtos);
    }
    
    private ProductDto buildProductDto(Product product, List<String> images, List<ProductVariantDto> variants) {
        return ProductDto.builder()
                .id(product.getId())
                .name(product.getName())
                .description(product.getDescription())
                .price(product.getPrice())
                .stockQuantity(product.getStockQuantity())
                .sku(product.getSku())
                .categoryId(product.getCategory() != null ? product.getCategory().getId() : null)
                .categoryName(product.getCategory() != null ? product.getCategory().getName() : null)
                .sellerId(product.getSeller() != null ? product.getSeller().getId() : null)
                .sellerName(product.getSeller() != null ? product.getSeller().getStoreName() : null)
                .rating(product.getRating() != null ? product.getRating() : 0.0)
                .reviewCount(product.getReviewCount() != null ? product.getReviewCount() : 0)
                .active(product.getActive() != null ? product.getActive() : true)
                .images(images)
                .variants(variants)
                .createdAt(product.getCreatedAt())
                .build();
    }
}

