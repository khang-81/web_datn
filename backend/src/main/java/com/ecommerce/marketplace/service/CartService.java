package com.ecommerce.marketplace.service;

import com.ecommerce.marketplace.dto.CartDto;
import com.ecommerce.marketplace.dto.CartItemDto;
import com.ecommerce.marketplace.exception.BadRequestException;
import com.ecommerce.marketplace.exception.ResourceNotFoundException;
import com.ecommerce.marketplace.model.*;
import com.ecommerce.marketplace.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.Collections;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
@Transactional
public class CartService {
    
    @Autowired
    private CartRepository cartRepository;
    
    @Autowired
    private CartItemRepository cartItemRepository;
    
    @Autowired
    private ProductRepository productRepository;
    
    @Autowired
    private UserRepository userRepository;
    
    @Autowired
    private ProductImageRepository productImageRepository;
    
    public CartDto getCart(Long userId) {
        Cart cart = cartRepository.findByUserId(userId)
                .orElseGet(() -> {
                    User user = userRepository.findById(userId)
                            .orElseThrow(() -> new ResourceNotFoundException("User", "id", userId));
                    Cart newCart = Cart.builder().user(user).build();
                    Cart savedCart = cartRepository.save(newCart);
                    // Force fetch items after save
                    return cartRepository.findByUserId(userId)
                            .orElse(savedCart);
                });
        return convertToDto(cart);
    }
    
    public CartDto addItemToCart(Long userId, Long productId, Long variantId, Integer quantity) {
        Cart cart = cartRepository.findByUserId(userId)
                .orElseGet(() -> {
                    User user = userRepository.findById(userId)
                            .orElseThrow(() -> new ResourceNotFoundException("User", "id", userId));
                    return cartRepository.save(Cart.builder().user(user).build());
                });
        
        Product product = productRepository.findByIdWithRelations(productId)
                .orElseThrow(() -> new ResourceNotFoundException("Product", "id", productId));
        
        if (!product.getActive()) {
            throw new BadRequestException("Product is not available");
        }
        
        if (product.getStockQuantity() < quantity) {
            throw new BadRequestException("Insufficient stock");
        }
        
        BigDecimal itemPrice = product.getPrice();
        ProductVariant variant = null;
        if (variantId != null) {
            variant = product.getVariants().stream()
                    .filter(v -> v.getId().equals(variantId))
                    .findFirst()
                    .orElseThrow(() -> new ResourceNotFoundException("ProductVariant", "id", variantId));
            itemPrice = variant.getPrice();
            if (variant.getStockQuantity() < quantity) {
                throw new BadRequestException("Insufficient stock for variant");
            }
        }
        
        Optional<CartItem> existingItem = cartItemRepository.findByCartIdAndProductIdAndVariantId(
                cart.getId(), productId, variantId);
        
        if (existingItem.isPresent()) {
            CartItem item = existingItem.get();
            item.setQuantity(item.getQuantity() + quantity);
            cartItemRepository.save(item);
        } else {
            CartItem newItem = CartItem.builder()
                    .cart(cart)
                    .product(product)
                    .variant(variant)
                    .quantity(quantity)
                    .price(itemPrice)
                    .build();
            cartItemRepository.save(newItem);
        }
        
        return getCart(userId);
    }
    
    public CartDto updateCartItem(Long userId, Long cartItemId, Integer quantity) {
        CartItem item = cartItemRepository.findById(cartItemId)
                .orElseThrow(() -> new ResourceNotFoundException("CartItem", "id", cartItemId));
        
        if (!item.getCart().getUser().getId().equals(userId)) {
            throw new BadRequestException("Cart item does not belong to user");
        }
        
        if (quantity <= 0) {
            cartItemRepository.delete(item);
        } else {
            item.setQuantity(quantity);
            cartItemRepository.save(item);
        }
        
        return getCart(userId);
    }
    
    public CartDto removeCartItem(Long userId, Long cartItemId) {
        CartItem item = cartItemRepository.findById(cartItemId)
                .orElseThrow(() -> new ResourceNotFoundException("CartItem", "id", cartItemId));
        
        if (!item.getCart().getUser().getId().equals(userId)) {
            throw new BadRequestException("Cart item does not belong to user");
        }
        
        cartItemRepository.delete(item);
        return getCart(userId);
    }
    
    public void clearCart(Long userId) {
        Cart cart = cartRepository.findByUserId(userId)
                .orElseThrow(() -> new ResourceNotFoundException("Cart", "userId", userId));
        cartItemRepository.deleteByCartId(cart.getId());
    }
    
    private CartDto convertToDto(Cart cart) {
        // Fetch product images separately to avoid circular reference
        List<Long> productIds = cart.getItems().stream()
                .map(item -> item.getProduct().getId())
                .distinct()
                .collect(Collectors.toList());
        
        Map<Long, List<ProductImage>> imagesMap = Collections.emptyMap();
        if (!productIds.isEmpty()) {
            imagesMap = productImageRepository.findByProductIdIn(productIds).stream()
                    .collect(Collectors.groupingBy(img -> img.getProduct().getId()));
        }
        
        final Map<Long, List<ProductImage>> finalImagesMap = imagesMap;
        
        List<CartItemDto> items = cart.getItems().stream()
                .map(item -> {
                    String productImage = finalImagesMap.getOrDefault(item.getProduct().getId(), Collections.emptyList()).stream()
                            .filter(ProductImage::getIsPrimary)
                            .findFirst()
                            .map(ProductImage::getImageUrl)
                            .orElse("");
                    
                    return CartItemDto.builder()
                            .id(item.getId())
                            .productId(item.getProduct().getId())
                            .productName(item.getProduct().getName())
                            .productImage(productImage)
                            .variantId(item.getVariant() != null ? item.getVariant().getId() : null)
                            .variantName(item.getVariant() != null ? item.getVariant().getName() : null)
                            .quantity(item.getQuantity())
                            .price(item.getPrice())
                            .subtotal(item.getPrice().multiply(BigDecimal.valueOf(item.getQuantity())))
                            .build();
                })
                .collect(Collectors.toList());
        
        BigDecimal totalAmount = items.stream()
                .map(CartItemDto::getSubtotal)
                .reduce(BigDecimal.ZERO, BigDecimal::add);
        
        Integer totalItems = items.stream()
                .mapToInt(CartItemDto::getQuantity)
                .sum();
        
        return CartDto.builder()
                .id(cart.getId())
                .items(items)
                .totalAmount(totalAmount)
                .totalItems(totalItems)
                .build();
    }
}









