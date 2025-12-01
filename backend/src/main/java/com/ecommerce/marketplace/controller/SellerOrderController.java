package com.ecommerce.marketplace.controller;

import com.ecommerce.marketplace.dto.OrderDto;
import com.ecommerce.marketplace.dto.UpdateOrderStatusRequest;
import com.ecommerce.marketplace.security.UserPrincipal;
import com.ecommerce.marketplace.service.SellerOrderService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/seller/orders")
public class SellerOrderController {
    
    @Autowired
    private SellerOrderService sellerOrderService;
    
    @GetMapping
    public ResponseEntity<Page<OrderDto>> getSellerOrders(
            @AuthenticationPrincipal UserPrincipal userPrincipal,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size) {
        Pageable pageable = PageRequest.of(page, size);
        return ResponseEntity.ok(sellerOrderService.getSellerOrders(userPrincipal.getId(), pageable));
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<OrderDto> getSellerOrder(
            @AuthenticationPrincipal UserPrincipal userPrincipal,
            @PathVariable Long id) {
        return ResponseEntity.ok(sellerOrderService.getSellerOrder(userPrincipal.getId(), id));
    }
    
    @PutMapping("/{id}/status")
    public ResponseEntity<OrderDto> updateOrderStatus(
            @AuthenticationPrincipal UserPrincipal userPrincipal,
            @PathVariable Long id,
            @Valid @RequestBody UpdateOrderStatusRequest request) {
        return ResponseEntity.ok(sellerOrderService.updateOrderStatus(userPrincipal.getId(), id, request.getStatus()));
    }
}





