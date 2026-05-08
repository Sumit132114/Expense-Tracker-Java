# Expensy | Full Stack Expense Tracker

Expensy is a modern, premium expense tracking application built with Spring Boot and React.

## Features
- **User Authentication**: Secure JWT-based registration and login.
- **Expense Management**: CRUD operations for expenses with title, amount, category, and date.
- **Dashboard**: Visual breakdown of expenses using Chart.js.
- **Categories**: Predefined and custom categories.
- **Export**: Export expenses to CSV.
- **Design**: Premium dark-themed UI with glassmorphism effects.

## Tech Stack
- **Backend**: Java 17+, Spring Boot 3, Hibernate/JPA, MySQL, Spring Security (JWT).
- **Frontend**: React 18, Vite, Chart.js, Lucide-React, Axios.

## Prerequisites
- **JDK 17 or higher**
- **Maven**
- **Node.js & npm**
- **MySQL Server**

## Setup Instructions

### 1. Database Setup
1. Create a MySQL database named `expense_tracker`.
2. Update the database credentials in `backend/src/main/resources/application.properties`.
   ```properties
   spring.datasource.username=your_username
   spring.datasource.password=your_password
   ```

### 2. Run Backend
1. Navigate to the `backend` directory.
2. Run the application:
   ```bash
   mvn spring-boot:run
   ```
   The backend will start at `http://localhost:8080`.

### 3. Run Frontend
1. Navigate to the `frontend` directory.
2. Install dependencies (if not already done):
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
   The frontend will start at `http://localhost:5173` (or similar).

## API Endpoints
- `POST /api/auth/signup`: Register a new user.
- `POST /api/auth/signin`: Login and receive JWT.
- `GET /api/expenses`: Get all expenses for current user.
- `POST /api/expenses`: Create a new expense.
- `GET /api/expenses/stats`: Get dashboard statistics.
- `GET /api/categories`: List available categories.

## License
MIT
