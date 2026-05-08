package com.example.expensetracker.repository;

import com.example.expensetracker.entity.Expense;
import com.example.expensetracker.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import java.time.LocalDate;
import java.util.List;

public interface ExpenseRepository extends JpaRepository<Expense, Long> {
    Page<Expense> findByUser(User user, Pageable pageable);
    List<Expense> findByUserOrderByDateDesc(User user);
    List<Expense> findByUserAndDateBetween(User user, LocalDate start, LocalDate end);
    
    @Query("SELECT SUM(e.amount) FROM Expense e WHERE e.user = :user")
    Double getTotalExpensesByUser(User user);

    @Query("SELECT e.category.name, SUM(e.amount) FROM Expense e WHERE e.user = :user GROUP BY e.category.name")
    List<Object[]> getCategoryWiseSum(User user);

    @Query("SELECT SUM(e.amount) FROM Expense e WHERE e.user = :user AND e.date >= :startDate")
    Double getMonthlyTotal(User user, LocalDate startDate);
}
