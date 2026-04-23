package com.ahsan.greenroot.catalog.logic;

import com.ahsan.greenroot.catalog.access.ProductRepository;
import com.ahsan.greenroot.catalog.access.CategoryRepository;
import com.ahsan.greenroot.catalog.domain.Category;
import com.ahsan.greenroot.catalog.domain.Product;
import com.ahsan.greenroot.foundation.exception.ResourceNotFoundException;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

/**
 * Product service — business logic for the product catalog.
 * @author Ahsan
 */
@Service
@RequiredArgsConstructor
public class ProductService {

    private final ProductRepository productRepository;
    private final CategoryRepository categoryRepository;

    public List<Product> getAllProducts() {
        return productRepository.findAll();
    }

    public Product getProductById(Long id) {
        return productRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Product not found with id: " + id));
    }

    public List<Product> getProductsByCategory(Long categoryId) {
        return productRepository.findByCategoryId(categoryId);
    }

    public List<Product> searchProducts(String query) {
        return productRepository.searchProducts(query);
    }

    public Product createProduct(Product product) {
        if (product.getCategory() != null && product.getCategory().getId() != null) {
            Category category = categoryRepository.findById(product.getCategory().getId())
                    .orElseThrow(() -> new ResourceNotFoundException("Category not found"));
            product.setCategory(category);
        }
        return productRepository.save(product);
    }

    public Product updateProduct(Long id, Product updatedData) {
        Product product = getProductById(id);

        if (updatedData.getTitle() != null) product.setTitle(updatedData.getTitle());
        if (updatedData.getDescription() != null) product.setDescription(updatedData.getDescription());
        if (updatedData.getPrice() != null) product.setPrice(updatedData.getPrice());
        if (updatedData.getDiscountPercent() != null) product.setDiscountPercent(updatedData.getDiscountPercent());
        if (updatedData.getStockQuantity() != null) product.setStockQuantity(updatedData.getStockQuantity());
        if (updatedData.getImageUrl() != null) product.setImageUrl(updatedData.getImageUrl());
        if (updatedData.getIsOrganic() != null) product.setIsOrganic(updatedData.getIsOrganic());
        if (updatedData.getWeight() != null) product.setWeight(updatedData.getWeight());

        if (updatedData.getCategory() != null && updatedData.getCategory().getId() != null) {
            Category category = categoryRepository.findById(updatedData.getCategory().getId())
                    .orElseThrow(() -> new ResourceNotFoundException("Category not found"));
            product.setCategory(category);
        }

        return productRepository.save(product);
    }

    public void deleteProduct(Long id) {
        Product product = getProductById(id);
        productRepository.delete(product);
    }
}
