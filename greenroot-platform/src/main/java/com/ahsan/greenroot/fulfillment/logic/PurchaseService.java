package com.ahsan.greenroot.fulfillment.logic;

import com.ahsan.greenroot.basket.domain.Cart;
import com.ahsan.greenroot.basket.domain.CartItem;
import com.ahsan.greenroot.basket.logic.CartService;
import com.ahsan.greenroot.catalog.domain.Product;
import com.ahsan.greenroot.catalog.logic.ProductService;
import com.ahsan.greenroot.foundation.exception.ResourceNotFoundException;
import com.ahsan.greenroot.fulfillment.access.PurchaseRepository;
import com.ahsan.greenroot.fulfillment.domain.Purchase;
import com.ahsan.greenroot.fulfillment.domain.PurchaseItem;
import com.ahsan.greenroot.identity.access.AppUserRepository;
import com.ahsan.greenroot.identity.domain.AppUser;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;
import java.util.Map;

/**
 * Purchase service — handles order placement and management.
 * @author Ahsan
 */
@Service
@RequiredArgsConstructor
public class PurchaseService {

    private final PurchaseRepository purchaseRepository;
    private final CartService cartService;
    private final ProductService productService;
    private final AppUserRepository userRepository;

    @Transactional
    public Purchase checkout(String email, String shippingAddress, String paymentMethod) {
        AppUser user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        Cart cart = cartService.getCartByUserEmail(email);

        if (cart.getItems().isEmpty()) {
            throw new IllegalArgumentException("Cart is empty. Add items before checkout.");
        }

        Purchase purchase = Purchase.builder()
                .user(user)
                .shippingAddress(shippingAddress)
                .paymentMethod(paymentMethod)
                .status(Purchase.OrderStatus.PENDING)
                .build();

        BigDecimal total = BigDecimal.ZERO;

        for (CartItem cartItem : cart.getItems()) {
            Product product = cartItem.getProduct();
            BigDecimal unitPrice = product.getPrice();

            // Apply discount if any
            if (product.getDiscountPercent() != null && product.getDiscountPercent() > 0) {
                BigDecimal discount = unitPrice.multiply(BigDecimal.valueOf(product.getDiscountPercent()))
                        .divide(BigDecimal.valueOf(100));
                unitPrice = unitPrice.subtract(discount);
            }

            PurchaseItem purchaseItem = PurchaseItem.builder()
                    .purchase(purchase)
                    .product(product)
                    .quantity(cartItem.getQuantity())
                    .unitPrice(unitPrice)
                    .build();

            purchase.getItems().add(purchaseItem);
            total = total.add(unitPrice.multiply(BigDecimal.valueOf(cartItem.getQuantity())));

            // Reduce stock
            product.setStockQuantity(product.getStockQuantity() - cartItem.getQuantity());
            productService.updateProduct(product.getId(), product);
        }

        purchase.setTotalAmount(total);
        Purchase savedPurchase = purchaseRepository.save(purchase);

        // Clear the cart after checkout
        cartService.clearCart(email);

        return savedPurchase;
    }

    public List<Purchase> getUserOrders(String email) {
        AppUser user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        return purchaseRepository.findByUserIdOrderByCreatedAtDesc(user.getId());
    }

    public Purchase getOrderById(Long id) {
        return purchaseRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Order not found with id: " + id));
    }

    public List<Purchase> getAllOrders() {
        return purchaseRepository.findAllByOrderByCreatedAtDesc();
    }

    @Transactional
    public Purchase updateOrderStatus(Long id, String status) {
        Purchase purchase = getOrderById(id);
        purchase.setStatus(Purchase.OrderStatus.valueOf(status.toUpperCase()));
        return purchaseRepository.save(purchase);
    }
}
