package com.ahsan.greenroot.basket.logic;

import com.ahsan.greenroot.basket.access.CartItemRepository;
import com.ahsan.greenroot.basket.access.CartRepository;
import com.ahsan.greenroot.basket.domain.Cart;
import com.ahsan.greenroot.basket.domain.CartItem;
import com.ahsan.greenroot.catalog.domain.Product;
import com.ahsan.greenroot.catalog.logic.ProductService;
import com.ahsan.greenroot.foundation.exception.ResourceNotFoundException;
import com.ahsan.greenroot.identity.access.AppUserRepository;
import com.ahsan.greenroot.identity.domain.AppUser;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Optional;

/**
 * Cart service — manages shopping cart operations.
 * @author Ahsan
 */
@Service
@RequiredArgsConstructor
public class CartService {

    private final CartRepository cartRepository;
    private final CartItemRepository cartItemRepository;
    private final AppUserRepository userRepository;
    private final ProductService productService;

    public Cart getCartByUserEmail(String email) {
        AppUser user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        return cartRepository.findByUserId(user.getId())
                .orElseGet(() -> {
                    Cart newCart = Cart.builder().user(user).build();
                    return cartRepository.save(newCart);
                });
    }

    @Transactional
    public Cart addItemToCart(String email, Long productId, Integer quantity) {
        Cart cart = getCartByUserEmail(email);
        Product product = productService.getProductById(productId);

        // Check if item already exists in cart
        Optional<CartItem> existingItem = cart.getItems().stream()
                .filter(item -> item.getProduct().getId().equals(productId))
                .findFirst();

        if (existingItem.isPresent()) {
            existingItem.get().setQuantity(existingItem.get().getQuantity() + quantity);
            cartItemRepository.save(existingItem.get());
        } else {
            CartItem newItem = CartItem.builder()
                    .cart(cart)
                    .product(product)
                    .quantity(quantity)
                    .build();
            cart.getItems().add(newItem);
            cartItemRepository.save(newItem);
        }

        return cartRepository.findById(cart.getId()).orElse(cart);
    }

    @Transactional
    public Cart updateCartItemQuantity(String email, Long itemId, Integer quantity) {
        Cart cart = getCartByUserEmail(email);

        CartItem item = cartItemRepository.findById(itemId)
                .orElseThrow(() -> new ResourceNotFoundException("Cart item not found"));

        if (!item.getCart().getId().equals(cart.getId())) {
            throw new IllegalArgumentException("Cart item does not belong to this user");
        }

        if (quantity <= 0) {
            cart.getItems().remove(item);
            cartItemRepository.delete(item);
        } else {
            item.setQuantity(quantity);
            cartItemRepository.save(item);
        }

        return cartRepository.findById(cart.getId()).orElse(cart);
    }

    @Transactional
    public Cart removeCartItem(String email, Long itemId) {
        Cart cart = getCartByUserEmail(email);

        CartItem item = cartItemRepository.findById(itemId)
                .orElseThrow(() -> new ResourceNotFoundException("Cart item not found"));

        if (!item.getCart().getId().equals(cart.getId())) {
            throw new IllegalArgumentException("Cart item does not belong to this user");
        }

        cart.getItems().remove(item);
        cartItemRepository.delete(item);

        return cartRepository.findById(cart.getId()).orElse(cart);
    }

    @Transactional
    public void clearCart(String email) {
        Cart cart = getCartByUserEmail(email);
        cart.getItems().clear();
        cartRepository.save(cart);
    }
}
