package com.ecommerce.marketplace.controller;

import com.ecommerce.marketplace.dto.CategoryDto;
import com.ecommerce.marketplace.dto.CreateCategoryRequest;
import com.ecommerce.marketplace.dto.UpdateCategoryRequest;
import com.ecommerce.marketplace.service.AdminService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/admin/categories")
public class AdminCategoryController {
    
    @Autowired
    private AdminService adminService;
    
    @PostMapping
    public ResponseEntity<CategoryDto> createCategory(@Valid @RequestBody CreateCategoryRequest request) {
        CategoryDto category = adminService.createCategory(request);
        return new ResponseEntity<>(category, HttpStatus.CREATED);
    }
    
    @PutMapping("/{id}")
    public ResponseEntity<CategoryDto> updateCategory(
            @PathVariable Long id,
            @Valid @RequestBody UpdateCategoryRequest request) {
        return ResponseEntity.ok(adminService.updateCategory(id, request));
    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteCategory(@PathVariable Long id) {
        adminService.deleteCategory(id);
        return ResponseEntity.noContent().build();
    }
}





