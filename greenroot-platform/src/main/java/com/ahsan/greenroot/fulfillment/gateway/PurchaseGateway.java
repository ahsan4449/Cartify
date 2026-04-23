package com.ahsan.greenroot.fulfillment.gateway;

import com.ahsan.greenroot.foundation.dto.ApiResponse;
import com.ahsan.greenroot.fulfillment.domain.Purchase;
import com.ahsan.greenroot.fulfillment.logic.PurchaseService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

/**
 * Purchase gateway — REST endpoints for order management.
 * @author Ahsan
 */
@RestController
@RequestMapping("/api/fulfillment")
@RequiredArgsConstructor
public class PurchaseGateway {

    private final PurchaseService purchaseService;

    @PostMapping("/checkout")
    public ResponseEntity<ApiResponse> checkout(Authentication auth, @RequestBody Map<String, String> body) {
        String shippingAddress = body.get("shippingAddress");
        String paymentMethod = body.getOrDefault("paymentMethod", "COD");
        Purchase purchase = purchaseService.checkout(auth.getName(), shippingAddress, paymentMethod);
        return ResponseEntity.ok(ApiResponse.ok("Order placed successfully", purchase));
    }

    @GetMapping("/orders")
    public ResponseEntity<ApiResponse> getUserOrders(Authentication auth) {
        List<Purchase> orders = purchaseService.getUserOrders(auth.getName());
        return ResponseEntity.ok(ApiResponse.ok("Orders fetched", orders));
    }

    @GetMapping("/orders/{id}")
    public ResponseEntity<ApiResponse> getOrderById(@PathVariable Long id) {
        Purchase order = purchaseService.getOrderById(id);
        return ResponseEntity.ok(ApiResponse.ok("Order details fetched", order));
    }

    // Admin endpoints
    @GetMapping("/admin/orders")
    public ResponseEntity<ApiResponse> getAllOrders() {
        List<Purchase> orders = purchaseService.getAllOrders();
        return ResponseEntity.ok(ApiResponse.ok("All orders fetched", orders));
    }

    @PutMapping("/admin/orders/{id}")
    public ResponseEntity<ApiResponse> updateOrderStatus(@PathVariable Long id,
                                                          @RequestBody Map<String, String> body) {
        Purchase updated = purchaseService.updateOrderStatus(id, body.get("status"));
        return ResponseEntity.ok(ApiResponse.ok("Order status updated", updated));
    }
}
