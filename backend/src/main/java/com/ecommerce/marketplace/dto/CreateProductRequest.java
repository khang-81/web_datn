package com.ecommerce.marketplace.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.PositiveOrZero;
import lombok.Data;

import java.math.BigDecimal;
import java.util.List;

@Data
public class CreateProductRequest {
    @NotBlank(message = "Product name is required")
    private String name;
    
    private String description;
    
    @NotNull(message = "Price is required")
    @Positive(message = "Price must be positive")
    private BigDecimal price;
    
    @NotNull(message = "Stock quantity is required")
    @PositiveOrZero(message = "Stock quantity must be zero or positive")
    private Integer stockQuantity;
    
    private String sku;
    
    @NotNull(message = "Category ID is required")
    private Long categoryId;
    
    private List<String> images;
    
    private List<ProductVariantRequest> variants;
    
    @Data
    public static class ProductVariantRequest {
        private String name;
        private String value;
        private BigDecimal price;
        private Integer stockQuantity;
        private String sku;
    }
}





