package com.ahsan.greenroot.catalog.logic;

import com.ahsan.greenroot.catalog.access.CategoryRepository;
import com.ahsan.greenroot.catalog.domain.Category;
import com.ahsan.greenroot.foundation.exception.ResourceNotFoundException;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

/**
 * Category service — business logic for product categories.
 * @author Ahsan
 */
@Service
@RequiredArgsConstructor
public class CategoryService {

    private final CategoryRepository categoryRepository;

    public List<Category> getAllCategories() {
        return categoryRepository.findAll();
    }

    public Category getCategoryById(Long id) {
        return categoryRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Category not found with id: " + id));
    }

    public Category createCategory(Category category) {
        if (categoryRepository.existsByName(category.getName())) {
            throw new IllegalArgumentException("Category with this name already exists");
        }
        return categoryRepository.save(category);
    }

    public Category updateCategory(Long id, Category updatedData) {
        Category category = getCategoryById(id);
        if (updatedData.getName() != null) category.setName(updatedData.getName());
        if (updatedData.getDescription() != null) category.setDescription(updatedData.getDescription());
        if (updatedData.getImageUrl() != null) category.setImageUrl(updatedData.getImageUrl());
        return categoryRepository.save(category);
    }

    public void deleteCategory(Long id) {
        Category category = getCategoryById(id);
        categoryRepository.delete(category);
    }
}
