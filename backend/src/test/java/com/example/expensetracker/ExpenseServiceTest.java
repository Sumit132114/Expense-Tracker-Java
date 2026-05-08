package com.example.expensetracker;

import com.example.expensetracker.dto.ExpenseDTO;
import com.example.expensetracker.entity.Category;
import com.example.expensetracker.entity.Expense;
import com.example.expensetracker.entity.User;
import com.example.expensetracker.repository.CategoryRepository;
import com.example.expensetracker.repository.ExpenseRepository;
import com.example.expensetracker.service.AuthService;
import com.example.expensetracker.service.ExpenseService;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.springframework.boot.test.context.SpringBootTest;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;

@SpringBootTest
public class ExpenseServiceTest {

    @Mock
    private ExpenseRepository expenseRepository;

    @Mock
    private CategoryRepository categoryRepository;

    @Mock
    private AuthService authService;

    @InjectMocks
    private ExpenseService expenseService;

    @Test
    public void testCreateExpense() {
        User user = new User();
        user.setId(1L);
        user.setUsername("testuser");

        Category category = new Category();
        category.setId(1L);
        category.setName("Food");

        ExpenseDTO dto = new ExpenseDTO();
        dto.setTitle("Lunch");
        dto.setAmount(new BigDecimal("15.50"));
        dto.setDate(LocalDate.now());
        dto.setCategoryId(1L);

        Expense expense = new Expense();
        expense.setId(100L);
        expense.setTitle("Lunch");
        expense.setAmount(new BigDecimal("15.50"));
        expense.setDate(LocalDate.now());
        expense.setUser(user);
        expense.setCategory(category);

        when(authService.getCurrentUser()).thenReturn(user);
        when(categoryRepository.findById(1L)).thenReturn(Optional.of(category));
        when(expenseRepository.save(any(Expense.class))).thenReturn(expense);

        ExpenseDTO result = expenseService.createExpense(dto);

        assertEquals("Lunch", result.getTitle());
        assertEquals(new BigDecimal("15.50"), result.getAmount());
        assertEquals("Food", result.getCategoryName());
    }
}
