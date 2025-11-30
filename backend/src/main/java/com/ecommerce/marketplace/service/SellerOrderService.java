package com.ecommerce.marketplace.service;

import com.ecommerce.marketplace.dto.OrderDto;
import com.ecommerce.marketplace.exception.BadRequestException;
import com.ecommerce.marketplace.exception.ResourceNotFoundException;
import com.ecommerce.marketplace.model.*;
import com.ecommerce.marketplace.model.enums.OrderStatus;
import com.ecommerce.marketplace.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageImpl;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;

@Service
@Transactional
public class SellerOrderService {
    
    @Autowired
    private SellerRepository sellerRepository;
    
    @Autowired
    private OrderRepository orderRepository;
    
    @Autowired
    private ProductRepository productRepository;
    
    public Page<OrderDto> getSellerOrders(Long userId, Pageable pageable) {
        Seller seller = sellerRepository.findByUserId(userId)
                .orElseThrow(() -> new BadRequestException("Seller profile not found"));
        
        // Get all products of this seller
        List<Product> sellerProducts = productRepository.findBySellerId(seller.getId());
        Set<Long> productIds = sellerProducts.stream()
                .map(Product::getId)
                .collect(Collectors.toSet());
        
        if (productIds.isEmpty()) {
            return Page.empty(pageable);
        }
        
        // Get all orders that contain at least one product from this seller
        List<Order> allOrders = orderRepository.findAll();
        List<Order> sellerOrders = allOrders.stream()
                .filter(order -> order.getItems().stream()
                        .anyMatch(item -> productIds.contains(item.getProduct().getId())))
                .sorted((a, b) -> b.getCreatedAt().compareTo(a.getCreatedAt()))
                .collect(Collectors.toList());
        
        // Apply pagination
        int start = (int) pageable.getOffset();
        int end = Math.min((start + pageable.getPageSize()), sellerOrders.size());
        List<Order> pagedOrders = sellerOrders.subList(start, end);
        
        List<OrderDto> orderDtos = pagedOrders.stream()
                .map(this::convertToDto)
                .collect(Collectors.toList());
        
        return new PageImpl<>(orderDtos, pageable, sellerOrders.size());
    }
    
    public OrderDto getSellerOrder(Long userId, Long orderId) {
        Seller seller = sellerRepository.findByUserId(userId)
                .orElseThrow(() -> new BadRequestException("Seller profile not found"));
        
        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new ResourceNotFoundException("Order", "id", orderId));
        
        // Check if order contains products from this seller
        List<Product> sellerProducts = productRepository.findBySellerId(seller.getId());
        Set<Long> productIds = sellerProducts.stream()
                .map(Product::getId)
                .collect(Collectors.toSet());
        
        boolean hasSellerProduct = order.getItems().stream()
                .anyMatch(item -> productIds.contains(item.getProduct().getId()));
        
        if (!hasSellerProduct) {
            throw new BadRequestException("Order does not contain products from your store");
        }
        
        return convertToDto(order);
    }
    
    public OrderDto updateOrderStatus(Long userId, Long orderId, OrderStatus newStatus) {
        Seller seller = sellerRepository.findByUserId(userId)
                .orElseThrow(() -> new BadRequestException("Seller profile not found"));
        
        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new ResourceNotFoundException("Order", "id", orderId));
        
        // Check if order contains products from this seller
        List<Product> sellerProducts = productRepository.findBySellerId(seller.getId());
        Set<Long> productIds = sellerProducts.stream()
                .map(Product::getId)
                .collect(Collectors.toSet());
        
        boolean hasSellerProduct = order.getItems().stream()
                .anyMatch(item -> productIds.contains(item.getProduct().getId()));
        
        if (!hasSellerProduct) {
            throw new BadRequestException("Order does not contain products from your store");
        }
        
        // Update status (with business logic validation)
        if (order.getStatus() == OrderStatus.DELIVERED || order.getStatus() == OrderStatus.CANCELLED) {
            throw new BadRequestException("Cannot update status of completed or cancelled orders");
        }
        
        order.setStatus(newStatus);
        order = orderRepository.save(order);
        
        return convertToDto(order);
    }
    
    private OrderDto convertToDto(Order order) {
        List<com.ecommerce.marketplace.dto.OrderItemDto> items = order.getItems().stream()
                .map(item -> {
                    String productImage = item.getProduct().getImages().stream()
                            .filter(ProductImage::getIsPrimary)
                            .findFirst()
                            .map(ProductImage::getImageUrl)
                            .orElse("");
                    
                    return com.ecommerce.marketplace.dto.OrderItemDto.builder()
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
        
        return OrderDto.builder()
                .id(order.getId())
                .orderNumber(order.getOrderNumber())
                .totalAmount(order.getTotalAmount())
                .shippingFee(order.getShippingFee())
                .shippingAddress(order.getShippingAddress())
                .shippingName(order.getShippingName())
                .shippingPhone(order.getShippingPhone())
                .status(order.getStatus())
                .paymentMethod(order.getPaymentMethod())
                .paymentStatus(order.getPaymentStatus())
                .items(items)
                .createdAt(order.getCreatedAt())
                .updatedAt(order.getUpdatedAt())
                .build();
    }
}

