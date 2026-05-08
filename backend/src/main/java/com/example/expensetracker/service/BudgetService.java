package com.example.expensetracker.service;

import com.example.expensetracker.dto.BudgetDTO;
import com.example.expensetracker.entity.Budget;
import com.example.expensetracker.entity.Category;
import com.example.expensetracker.entity.User;
import com.example.expensetracker.repository.BudgetRepository;
import com.example.expensetracker.repository.CategoryRepository;
import com.example.expensetracker.repository.ExpenseRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class BudgetService {
    @Autowired
    private BudgetRepository budgetRepository;

    @Autowired
    private ExpenseRepository expenseRepository;

    @Autowired
    private CategoryRepository categoryRepository;

    @Autowired
    private AuthService authService;

    public List<BudgetDTO> getCurrentMonthBudgets() {
        User user = authService.getCurrentUser();
        LocalDate now = LocalDate.now();
        int month = now.getMonthValue();
        int year = now.getYear();

        List<Budget> budgets = budgetRepository.findByUserAndMonthAndYear(user, month, year);
        return budgets.stream().map(this::convertToDTO).collect(Collectors.toList());
    }

    public BudgetDTO setBudget(BudgetDTO budgetDTO) {
        User user = authService.getCurrentUser();
        
        Budget budget = budgetRepository.findByUserAndCategoryIdAndMonthAndYear(
                user, budgetDTO.getCategoryId(), budgetDTO.getMonth(), budgetDTO.getYear())
                .orElse(new Budget());

        budget.setUser(user);
        budget.setAmount(budgetDTO.getAmount());
        budget.setMonth(budgetDTO.getMonth());
        budget.setYear(budgetDTO.getYear());

        if (budgetDTO.getCategoryId() != null) {
            Category category = categoryRepository.findById(budgetDTO.getCategoryId())
                    .orElseThrow(() -> new RuntimeException("Category not found"));
            budget.setCategory(category);
        }

        return convertToDTO(budgetRepository.save(budget));
    }

    private BudgetDTO convertToDTO(Budget budget) {
        BudgetDTO dto = new BudgetDTO();
        dto.setId(budget.getId());
        dto.setAmount(budget.getAmount());
        dto.setMonth(budget.getMonth());
        dto.setYear(budget.getYear());
        
        if (budget.getCategory() != null) {
            dto.setCategoryId(budget.getCategory().getId());
            dto.setCategoryName(budget.getCategory().getName());
        } else {
            dto.setCategoryName("Overall");
        }

        // Calculate spending for this budget period
        LocalDate start = LocalDate.of(budget.getYear(), budget.getMonth(), 1);
        LocalDate end = start.plusMonths(1).minusDays(1);
        
        // This is a simplified calculation. In a real app, you'd use a more efficient query.
        double spending = 0;
        List<com.example.expensetracker.entity.Expense> expenses = expenseRepository.findByUserAndDateBetween(budget.getUser(), start, end);
        
        if (budget.getCategory() != null) {
            spending = expenses.stream()
                    .filter(e -> e.getCategory().getId().equals(budget.getCategory().getId()))
                    .mapToDouble(e -> e.getAmount().doubleValue())
                    .sum();
        } else {
            spending = expenses.stream()
                    .mapToDouble(e -> e.getAmount().doubleValue())
                    .sum();
        }
        
        dto.setCurrentSpending(BigDecimal.valueOf(spending));
        return dto;
    }
}
