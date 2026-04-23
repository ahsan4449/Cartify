package com.ahsan.greenroot.basket.access;

import com.ahsan.greenroot.basket.domain.CartItem;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

/**
 * Repository for CartItem entity operations.
 * @author Ahsan
 */
@Repository
public interface CartItemRepository extends JpaRepository<CartItem, Long> {
}
