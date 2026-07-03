# Leave Management System

A full-stack Leave Management System built using **React**, **Spring Boot**, **Spring Security (JWT)**, and **MySQL**. The application enables employees to apply for leave, view their leave history, and allows managers to review, approve, or reject leave requests through a role-based authentication system.

## Features

* Employee Login
* Manager Login
* JWT Authentication
* Role-Based Access Control
* Apply for Leave
* View Leave History
* Employee Dashboard
* Manager Dashboard
* Approve/Reject Leave Requests
* Manager Comments on Leave Requests

## Tech Stack

### Frontend

* React
* React Router
* Axios
* CSS

### Backend

* Spring Boot
* Spring Security
* JWT Authentication
* Spring Data JPA

### Database

* MySQL

## Demo Login Credentials

### Employee Login

* **Email:** `atik@example.com`
* **Password:** `123456`

### Manager Login

* **Email:** `manager@gmail.com`
* **Password:** `1234`


## Project Structure

```text
Project-Leave_MGMT/
│
├── frontend/            # React Frontend
├── leave-management/    # Spring Boot Backend
└── screenshots/         # Project Screenshots
```

## Getting Started

### Backend

1. Configure your MySQL database in `application.properties`.
2. Run the Spring Boot application.
3. The backend will start on `http://localhost:8081`.

### Frontend

1. Navigate to the `frontend` folder.
2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

The frontend will run on `http://localhost:5173`.
