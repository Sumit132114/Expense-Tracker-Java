package com.example.expensetracker.config;

import com.example.expensetracker.entity.Category;
import com.example.expensetracker.repository.CategoryRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.util.Arrays;

@Configuration
public class DataInitializer {

    @Bean
    CommandLineRunner initDatabase(CategoryRepository repository) {
        return args -> {
            if (repository.findByUserIsNull().isEmpty()) {
                repository.saveAll(Arrays.asList(
                    Category.builder().name("Food").type("EXPENSE").user(null).build(),
                    Category.builder().name("Travel").type("EXPENSE").user(null).build(),
                    Category.builder().name("Bills").type("EXPENSE").user(null).build(),
                    Category.builder().name("Shopping").type("EXPENSE").user(null).build(),
                    Category.builder().name("Entertainment").type("EXPENSE").user(null).build(),
                    Category.builder().name("Salary").type("INCOME").user(null).build(),
                    Category.builder().name("Freelance").type("INCOME").user(null).build()
                ));
            }
        };
    }
}
