package com.ecommerce.marketplace.repository;

import com.ecommerce.marketplace.model.ProductImage;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ProductImageRepository extends JpaRepository<ProductImage, Long> {
    List<ProductImage> findByProductId(Long productId);
    
    @Query("SELECT pi FROM ProductImage pi LEFT JOIN FETCH pi.product WHERE pi.product.id IN :productIds")
    List<ProductImage> findByProductIdIn(@Param("productIds") List<Long> productIds);
}

