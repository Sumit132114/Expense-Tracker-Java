package com.example.expensetracker.dto;

import lombok.Getter;
import lombok.Setter;
import java.math.BigDecimal;

@Getter
@Setter
public class BudgetDTO {
    private Long id;
    private BigDecimal amount;
    private Integer month;
    private Integer year;
    private Long categoryId;
    private String categoryName;
    private BigDecimal currentSpending;
}
