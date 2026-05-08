package com.example.expensetracker.service;

import com.example.expensetracker.dto.ExpenseDTO;
import com.example.expensetracker.entity.Category;
import com.example.expensetracker.entity.Expense;
import com.example.expensetracker.entity.User;
import com.example.expensetracker.repository.CategoryRepository;
import com.example.expensetracker.repository.ExpenseRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.time.LocalDate;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
public class ExpenseService {
    @Autowired
    private ExpenseRepository expenseRepository;

    @Autowired
    private CategoryRepository categoryRepository;

    @Autowired
    private AuthService authService;

    public org.springframework.data.domain.Page<ExpenseDTO> getAllExpenses(org.springframework.data.domain.Pageable pageable) {
        User user = authService.getCurrentUser();
        return expenseRepository.findByUser(user, pageable)
                .map(this::convertToDTO);
    }

    public List<ExpenseDTO> getAllExpensesList() {
        User user = authService.getCurrentUser();
        return expenseRepository.findByUserOrderByDateDesc(user).stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    public ExpenseDTO createExpense(ExpenseDTO expenseDTO) {
        User user = authService.getCurrentUser();
        Category category = categoryRepository.findById(expenseDTO.getCategoryId())
                .orElseThrow(() -> new RuntimeException("Category not found"));

        Expense expense = Expense.builder()
                .title(expenseDTO.getTitle())
                .amount(expenseDTO.getAmount())
                .date(expenseDTO.getDate())
                .description(expenseDTO.getDescription())
                .user(user)
                .category(category)
                .build();

        return convertToDTO(expenseRepository.save(expense));
    }

    public ExpenseDTO updateExpense(Long id, ExpenseDTO expenseDTO) {
        User user = authService.getCurrentUser();
        Expense expense = expenseRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Expense not found"));

        if (!expense.getUser().getId().equals(user.getId())) {
            throw new RuntimeException("Unauthorized");
        }

        Category category = categoryRepository.findById(expenseDTO.getCategoryId())
                .orElseThrow(() -> new RuntimeException("Category not found"));

        expense.setTitle(expenseDTO.getTitle());
        expense.setAmount(expenseDTO.getAmount());
        expense.setDate(expenseDTO.getDate());
        expense.setDescription(expenseDTO.getDescription());
        expense.setCategory(category);

        return convertToDTO(expenseRepository.save(expense));
    }

    public void deleteExpense(Long id) {
        User user = authService.getCurrentUser();
        Expense expense = expenseRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Expense not found"));

        if (!expense.getUser().getId().equals(user.getId())) {
            throw new RuntimeException("Unauthorized");
        }

        expenseRepository.delete(expense);
    }

    public Map<String, Object> getDashboardStats() {
        User user = authService.getCurrentUser();
        Map<String, Object> stats = new HashMap<>();

        Double total = expenseRepository.getTotalExpensesByUser(user);
        stats.put("totalExpenses", total != null ? total : 0.0);

        LocalDate firstDayOfMonth = LocalDate.now().withDayOfMonth(1);
        Double monthlyTotal = expenseRepository.getMonthlyTotal(user, firstDayOfMonth);
        stats.put("monthlyTotal", monthlyTotal != null ? monthlyTotal : 0.0);

        List<Object[]> categorySum = expenseRepository.getCategoryWiseSum(user);
        Map<String, Double> categoryBreakdown = new HashMap<>();
        for (Object[] row : categorySum) {
            categoryBreakdown.put((String) row[0], (Double) row[1]);
        }
        stats.put("categoryBreakdown", categoryBreakdown);

        return stats;
    }

    private ExpenseDTO convertToDTO(Expense expense) {
        ExpenseDTO dto = new ExpenseDTO();
        dto.setId(expense.getId());
        dto.setTitle(expense.getTitle());
        dto.setAmount(expense.getAmount());
        dto.setDate(expense.getDate());
        dto.setDescription(expense.getDescription());
        dto.setCategoryId(expense.getCategory().getId());
        dto.setCategoryName(expense.getCategory().getName());
        return dto;
    }
}
