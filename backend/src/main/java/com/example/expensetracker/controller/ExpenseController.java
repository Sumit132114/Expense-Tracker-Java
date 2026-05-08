package com.example.expensetracker.controller;

import com.example.expensetracker.dto.ExpenseDTO;
import com.example.expensetracker.service.ExpenseService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/expenses")
public class ExpenseController {
    @Autowired
    private ExpenseService expenseService;

    @GetMapping
    public ResponseEntity<com.example.expensetracker.dto.ApiResponse<org.springframework.data.domain.Page<ExpenseDTO>>> getAllExpenses(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(defaultValue = "date,desc") String[] sort) {
        
        org.springframework.data.domain.Pageable pageable = org.springframework.data.domain.PageRequest.of(page, size, 
                org.springframework.data.domain.Sort.by(sort[0]).descending());
        
        return ResponseEntity.ok(com.example.expensetracker.dto.ApiResponse.success(
                expenseService.getAllExpenses(pageable), "Expenses fetched successfully"));
    }

    @PostMapping
    public ResponseEntity<com.example.expensetracker.dto.ApiResponse<ExpenseDTO>> createExpense(@Valid @RequestBody ExpenseDTO expenseDTO) {
        return ResponseEntity.ok(com.example.expensetracker.dto.ApiResponse.success(
                expenseService.createExpense(expenseDTO), "Expense created successfully"));
    }

    @PutMapping("/{id}")
    public ResponseEntity<com.example.expensetracker.dto.ApiResponse<ExpenseDTO>> updateExpense(@PathVariable Long id, @Valid @RequestBody ExpenseDTO expenseDTO) {
        return ResponseEntity.ok(com.example.expensetracker.dto.ApiResponse.success(
                expenseService.updateExpense(id, expenseDTO), "Expense updated successfully"));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<com.example.expensetracker.dto.ApiResponse<String>> deleteExpense(@PathVariable Long id) {
        expenseService.deleteExpense(id);
        return ResponseEntity.ok(com.example.expensetracker.dto.ApiResponse.success(null, "Expense deleted successfully"));
    }

    @GetMapping("/stats")
    public ResponseEntity<com.example.expensetracker.dto.ApiResponse<Map<String, Object>>> getDashboardStats() {
        return ResponseEntity.ok(com.example.expensetracker.dto.ApiResponse.success(
                expenseService.getDashboardStats(), "Stats fetched successfully"));
    }
}
