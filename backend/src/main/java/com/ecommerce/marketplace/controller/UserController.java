package com.ecommerce.marketplace.controller;

import com.ecommerce.marketplace.dto.UpdateProfileRequest;
import com.ecommerce.marketplace.model.User;
import com.ecommerce.marketplace.security.UserPrincipal;
import com.ecommerce.marketplace.service.UserService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/users")
public class UserController {
    
    @Autowired
    private UserService userService;
    
    @GetMapping("/profile")
    public ResponseEntity<User> getProfile(@AuthenticationPrincipal UserPrincipal userPrincipal) {
        User user = userService.getProfile(userPrincipal.getId());
        // Clear sensitive information
        user.setPassword(null);
        return ResponseEntity.ok(user);
    }
    
    @PutMapping("/profile")
    public ResponseEntity<User> updateProfile(
            @AuthenticationPrincipal UserPrincipal userPrincipal,
            @Valid @RequestBody UpdateProfileRequest request) {
        User user = userService.updateProfile(userPrincipal.getId(), request);
        user.setPassword(null); // Clear password from response
        return ResponseEntity.ok(user);
    }
}





