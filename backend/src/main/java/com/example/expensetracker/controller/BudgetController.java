package com.example.expensetracker.controller;

import com.example.expensetracker.dto.ApiResponse;
import com.example.expensetracker.dto.BudgetDTO;
import com.example.expensetracker.service.BudgetService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/budgets")
public class BudgetController {
    @Autowired
    private BudgetService budgetService;

    @GetMapping("/current")
    public ResponseEntity<ApiResponse<List<BudgetDTO>>> getCurrentMonthBudgets() {
        return ResponseEntity.ok(ApiResponse.success(
                budgetService.getCurrentMonthBudgets(), "Current budgets fetched successfully"));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<BudgetDTO>> setBudget(@Valid @RequestBody BudgetDTO budgetDTO) {
        return ResponseEntity.ok(ApiResponse.success(
                budgetService.setBudget(budgetDTO), "Budget set successfully"));
    }
}
