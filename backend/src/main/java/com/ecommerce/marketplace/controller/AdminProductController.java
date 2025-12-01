package com.ecommerce.marketplace.controller;

import com.ecommerce.marketplace.dto.ProductDto;
import com.ecommerce.marketplace.dto.ToggleProductStatusRequest;
import com.ecommerce.marketplace.service.AdminService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/admin/products")
public class AdminProductController {
    
    @Autowired
    private AdminService adminService;
    
    @GetMapping
    public ResponseEntity<Page<ProductDto>> getAllProducts(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size) {
        Pageable pageable = PageRequest.of(page, size);
        return ResponseEntity.ok(adminService.getAllProducts(pageable));
    }
    
    @PutMapping("/{id}/status")
    public ResponseEntity<Void> toggleProductStatus(
            @PathVariable Long id,
            @Valid @RequestBody ToggleProductStatusRequest request) {
        adminService.toggleProductStatus(id, request.getActive());
        return ResponseEntity.ok().build();
    }
}





