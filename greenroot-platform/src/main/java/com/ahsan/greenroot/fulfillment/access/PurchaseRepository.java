package com.ahsan.greenroot.fulfillment.access;

import com.ahsan.greenroot.fulfillment.domain.Purchase;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

/**
 * Repository for Purchase (order) entity operations.
 * @author Ahsan
 */
@Repository
public interface PurchaseRepository extends JpaRepository<Purchase, Long> {
    List<Purchase> findByUserIdOrderByCreatedAtDesc(Long userId);
    List<Purchase> findAllByOrderByCreatedAtDesc();
}
