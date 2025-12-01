package com.ecommerce.marketplace.dto;

import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class ToggleProductStatusRequest {
    @NotNull(message = "Active status is required")
    private Boolean active;
}





