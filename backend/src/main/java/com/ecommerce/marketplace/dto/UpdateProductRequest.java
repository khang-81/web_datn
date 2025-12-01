package com.ecommerce.marketplace.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.PositiveOrZero;
import lombok.Data;

import java.math.BigDecimal;
import java.util.List;

@Data
public class UpdateProductRequest {
    @NotBlank(message = "Product name is required")
    private String name;
    
    private String description;
    
    @Positive(message = "Price must be positive")
    private BigDecimal price;
    
    @PositiveOrZero(message = "Stock quantity must be zero or positive")
    private Integer stockQuantity;
    
    private String sku;
    
    private Long categoryId;
    
    private Boolean active;
    
    private List<String> images;
    
    private List<ProductVariantRequest> variants;
    
    @Data
    public static class ProductVariantRequest {
        private Long id;
        private String name;
        private String value;
        private BigDecimal price;
        private Integer stockQuantity;
        private String sku;
    }
}





