# Airline Ticket Management System

A comprehensive airline ticket booking and management system built with Spring Boot and React.

## Project Overview

This is a full-featured airline ticket management system that allows users to search flights, book tickets, manage reservations, and handle payments. Built as a JSpiders training project demonstrating enterprise Java development skills.

## Technology Stack

### Backend
- **Java 17** - Programming Language
- **Spring Boot 3.2** - Application Framework
- **Spring Security + JWT** - Authentication & Authorization
- **Spring Data JPA** - Data Persistence
- **MySQL 8.0** - Primary Database
- **Redis** - Caching Layer
- **Hibernate** - ORM Framework
- **Maven** - Build Tool

### Frontend
- **React 18** - UI Library
- **Redux Toolkit** - State Management
- **React Router 6** - Navigation
- **TailwindCSS** - Styling
- **Axios** - HTTP Client
- **React Hook Form** - Form Handling
- **React Query** - Server State

## Features

### User Features
- User Registration & Authentication
- Flight Search (One-way, Round-trip, Multi-city)
- Real-time Seat Availability
- Online Booking with Passenger Details
- Multiple Payment Options
- E-Ticket Generation (PDF)
- Booking History & Management
- Flight Status Tracking
- Email Notifications

### Admin Features
- Flight Management (CRUD)
- Route Management
- Aircraft Fleet Management
- Booking Administration
- Revenue Reports
- User Management

## Architecture

```
airline-management/
├── backend/
│   ├── src/main/java/com/jspiders/airline/
│   │   ├── config/          # Configuration classes
│   │   ├── controller/      # REST Controllers
│   │   ├── dto/             # Data Transfer Objects
│   │   ├── entity/          # JPA Entities
│   │   ├── exception/       # Custom Exceptions
│   │   ├── repository/      # Data Repositories
│   │   ├── security/        # JWT & Security
│   │   ├── service/         # Business Logic
│   │   └── util/            # Utilities
│   └── src/main/resources/
│       └── application.yml
├── frontend/
│   ├── public/
│   └── src/
│       ├── components/      # Reusable Components
│       ├── pages/           # Page Components
│       ├── services/        # API Services
│       ├── store/           # Redux Store
│       └── utils/           # Utilities
└── README.md
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - User Registration
- `POST /api/auth/login` - User Login
- `POST /api/auth/refresh` - Refresh Token
- `GET /api/auth/profile` - Get Profile

### Flights
- `GET /api/flights/search` - Search Flights
- `GET /api/flights/{id}` - Get Flight Details
- `GET /api/flights/{id}/seats` - Get Available Seats
- `POST /api/flights` - Create Flight (Admin)
- `PUT /api/flights/{id}` - Update Flight (Admin)

### Bookings
- `POST /api/bookings` - Create Booking
- `GET /api/bookings` - Get User Bookings
- `GET /api/bookings/{id}` - Get Booking Details
- `PUT /api/bookings/{id}/cancel` - Cancel Booking
- `GET /api/bookings/{id}/ticket` - Download E-Ticket

### Payments
- `POST /api/payments/initiate` - Initiate Payment
- `POST /api/payments/confirm` - Confirm Payment
- `GET /api/payments/{id}/status` - Payment Status

## Database Schema

### Core Tables
- **users** - User accounts
- **flights** - Flight information
- **routes** - Flight routes
- **aircraft** - Aircraft details
- **bookings** - Booking records
- **passengers** - Passenger information
- **payments** - Payment transactions
- **seats** - Seat inventory

## Getting Started

### Prerequisites
- Java 17+
- Node.js 18+
- MySQL 8.0+
- Maven 3.8+

### Backend Setup
```bash
cd backend
mvn clean install
mvn spring-boot:run
```

### Frontend Setup
```bash
cd frontend
npm install
npm start
```

## Author
**Keshav Kumar Jha**
- Software Engineer
- JSpiders Training Project
- Email: keshavkumarjha@example.com

## License
This project is for educational purposes as part of JSpiders training program.
