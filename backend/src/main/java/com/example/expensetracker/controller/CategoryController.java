package com.example.expensetracker.controller;

import com.example.expensetracker.entity.Category;
import com.example.expensetracker.service.CategoryService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/categories")
public class CategoryController {
    @Autowired
    private CategoryService categoryService;

    @GetMapping
    public ResponseEntity<com.example.expensetracker.dto.ApiResponse<List<Category>>> getAllCategories() {
        return ResponseEntity.ok(com.example.expensetracker.dto.ApiResponse.success(
                categoryService.getAllCategories(), "Categories fetched successfully"));
    }

    @PostMapping
    public ResponseEntity<com.example.expensetracker.dto.ApiResponse<Category>> createCategory(@RequestParam String name, @RequestParam String type) {
        return ResponseEntity.ok(com.example.expensetracker.dto.ApiResponse.success(
                categoryService.createCategory(name, type), "Category created successfully"));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<com.example.expensetracker.dto.ApiResponse<String>> deleteCategory(@PathVariable Long id) {
        categoryService.deleteCategory(id);
        return ResponseEntity.ok(com.example.expensetracker.dto.ApiResponse.success(null, "Category deleted successfully"));
    }
}
