package com.example.expensetracker.service;

import com.example.expensetracker.entity.Category;
import com.example.expensetracker.entity.User;
import com.example.expensetracker.repository.CategoryRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class CategoryService {
    @Autowired
    private CategoryRepository categoryRepository;
    
    @Autowired
    private AuthService authService;

    public List<Category> getAllCategories() {
        User user = authService.getCurrentUser();
        return categoryRepository.findByUserOrUserIsNull(user);
    }

    public Category createCategory(String name, String type) {
        User user = authService.getCurrentUser();
        Category category = Category.builder()
                .name(name)
                .type(type)
                .user(user)
                .build();
        return categoryRepository.save(category);
    }

    public void deleteCategory(Long id) {
        User user = authService.getCurrentUser();
        Category category = categoryRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Category not found"));
        
        if (category.getUser() == null || !category.getUser().getId().equals(user.getId())) {
            throw new RuntimeException("Unauthorized to delete this category");
        }
        categoryRepository.delete(category);
    }
}
