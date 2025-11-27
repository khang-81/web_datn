package com.ecommerce.marketplace.dto;

import com.ecommerce.marketplace.model.enums.PaymentMethod;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.math.BigDecimal;

@Data
public class CreateOrderRequest {
    @NotBlank(message = "Shipping address is required")
    private String shippingAddress;
    
    @NotBlank(message = "Shipping name is required")
    private String shippingName;
    
    @NotBlank(message = "Shipping phone is required")
    private String shippingPhone;
    
    @NotNull(message = "Payment method is required")
    private PaymentMethod paymentMethod;
    
    private BigDecimal shippingFee;
}

