package com.ecommerce.marketplace.repository;

import com.ecommerce.marketplace.model.ProductVariant;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ProductVariantRepository extends JpaRepository<ProductVariant, Long> {
    List<ProductVariant> findByProductId(Long productId);
    
    @Query("SELECT pv FROM ProductVariant pv LEFT JOIN FETCH pv.product WHERE pv.product.id IN :productIds")
    List<ProductVariant> findByProductIdIn(@Param("productIds") List<Long> productIds);
}

