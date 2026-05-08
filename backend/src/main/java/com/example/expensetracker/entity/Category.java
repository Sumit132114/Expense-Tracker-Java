package com.example.expensetracker.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "app_categories")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Category {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id")
    private User user; // null means predefined category

    private String type; // EXPENSE or INCOME
}
