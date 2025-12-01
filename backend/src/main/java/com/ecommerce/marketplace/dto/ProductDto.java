package com.ecommerce.marketplace.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ProductDto {
    private Long id;
    private String name;
    private String description;
    private BigDecimal price;
    private Integer stockQuantity;
    private String sku;
    private Long categoryId;
    private String categoryName;
    private Long sellerId;
    private String sellerName;
    private Double rating;
    private Integer reviewCount;
    private Boolean active;
    private List<String> images;
    private List<ProductVariantDto> variants;
    private LocalDateTime createdAt;
}













