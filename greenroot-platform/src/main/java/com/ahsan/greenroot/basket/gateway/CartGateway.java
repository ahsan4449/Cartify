package com.ahsan.greenroot.basket.gateway;

import com.ahsan.greenroot.basket.domain.Cart;
import com.ahsan.greenroot.basket.logic.CartService;
import com.ahsan.greenroot.foundation.dto.ApiResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

/**
 * Cart gateway — REST endpoints for shopping cart operations.
 * @author Ahsan
 */
@RestController
@RequestMapping("/api/basket")
@RequiredArgsConstructor
public class CartGateway {

    private final CartService cartService;

    @GetMapping
    public ResponseEntity<ApiResponse> getCart(Authentication auth) {
        Cart cart = cartService.getCartByUserEmail(auth.getName());
        return ResponseEntity.ok(ApiResponse.ok("Cart fetched", cart));
    }

    @PostMapping("/items")
    public ResponseEntity<ApiResponse> addItem(Authentication auth, @RequestBody Map<String, Object> body) {
        Long productId = Long.valueOf(body.get("productId").toString());
        Integer quantity = body.get("quantity") != null ? Integer.valueOf(body.get("quantity").toString()) : 1;
        Cart cart = cartService.addItemToCart(auth.getName(), productId, quantity);
        return ResponseEntity.ok(ApiResponse.ok("Item added to cart", cart));
    }

    @PutMapping("/items/{itemId}")
    public ResponseEntity<ApiResponse> updateItem(Authentication auth,
                                                    @PathVariable Long itemId,
                                                    @RequestBody Map<String, Integer> body) {
        Cart cart = cartService.updateCartItemQuantity(auth.getName(), itemId, body.get("quantity"));
        return ResponseEntity.ok(ApiResponse.ok("Cart item updated", cart));
    }

    @DeleteMapping("/items/{itemId}")
    public ResponseEntity<ApiResponse> removeItem(Authentication auth, @PathVariable Long itemId) {
        Cart cart = cartService.removeCartItem(auth.getName(), itemId);
        return ResponseEntity.ok(ApiResponse.ok("Item removed from cart", cart));
    }
}
