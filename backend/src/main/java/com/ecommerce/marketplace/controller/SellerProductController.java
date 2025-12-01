package com.ecommerce.marketplace.controller;

import com.ecommerce.marketplace.dto.CreateProductRequest;
import com.ecommerce.marketplace.dto.ProductDto;
import com.ecommerce.marketplace.dto.UpdateProductRequest;
import com.ecommerce.marketplace.security.UserPrincipal;
import com.ecommerce.marketplace.service.SellerProductService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/seller/products")
public class SellerProductController {
    
    @Autowired
    private SellerProductService sellerProductService;
    
    @PostMapping
    public ResponseEntity<ProductDto> createProduct(
            @AuthenticationPrincipal UserPrincipal userPrincipal,
            @Valid @RequestBody CreateProductRequest request) {
        ProductDto product = sellerProductService.createProduct(userPrincipal.getId(), request);
        return new ResponseEntity<>(product, HttpStatus.CREATED);
    }
    
    @PutMapping("/{id}")
    public ResponseEntity<ProductDto> updateProduct(
            @AuthenticationPrincipal UserPrincipal userPrincipal,
            @PathVariable Long id,
            @Valid @RequestBody UpdateProductRequest request) {
        ProductDto product = sellerProductService.updateProduct(userPrincipal.getId(), id, request);
        return ResponseEntity.ok(product);
    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteProduct(
            @AuthenticationPrincipal UserPrincipal userPrincipal,
            @PathVariable Long id) {
        sellerProductService.deleteProduct(userPrincipal.getId(), id);
        return ResponseEntity.noContent().build();
    }
    
    @GetMapping
    public ResponseEntity<Page<ProductDto>> getSellerProducts(
            @AuthenticationPrincipal UserPrincipal userPrincipal,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size) {
        Pageable pageable = PageRequest.of(page, size);
        return ResponseEntity.ok(sellerProductService.getSellerProducts(userPrincipal.getId(), pageable));
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<ProductDto> getSellerProduct(
            @AuthenticationPrincipal UserPrincipal userPrincipal,
            @PathVariable Long id) {
        return ResponseEntity.ok(sellerProductService.getSellerProduct(userPrincipal.getId(), id));
    }
}





