# ✈️ SkyWings — Flight Booking Management System

A full-stack **Flight Booking Management System** built with **Spring Boot** (backend) and **Angular 17** (frontend), featuring role-based access control for admins and passengers.

---

## 🚀 Features

### Passenger (User)
- Register / Login with JWT authentication
- Search flights by origin, destination, and seats
- Book a flight with class and meal preferences
- View all personal bookings with live status tracking
- Cancel a pending or approved booking

### Admin
- Secure admin dashboard with system-wide stats
- Add, edit, and delete flights
- Review and **approve / reject** passenger bookings
- Filter bookings by status with remarks

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| **Backend** | Java 21, Spring Boot 3.2, Spring Security, JWT |
| **Database** | H2 In-Memory (dev), easily swappable to MySQL/PostgreSQL |
| **Frontend** | Angular 17, TypeScript, SCSS |
| **Auth** | JWT tokens, role-based guards (ROLE_USER / ROLE_ADMIN) |
| **Build** | Maven (backend), npm / Angular CLI (frontend) |

---

## ⚙️ Running Locally

### Prerequisites
- Java 21+ (or Android Studio JBR)
- Node.js 18+ and npm
- Maven 3.8+ **or** use the included `run-backend.bat` (auto-sets paths)

### 1 — Backend

```bash
cd flight-booking-backend
.\run-backend.bat         # Windows (sets JAVA_HOME automatically)
# OR
mvn spring-boot:run       # If Maven is in PATH
```

Backend starts at: **http://localhost:8080**

H2 Console: **http://localhost:8080/h2-console**

### 2 — Frontend

```bash
cd flight-booking-frontend
npm install
npm run start
```

Frontend starts at: **http://localhost:4200**

---

## 🔑 Demo Credentials

| Role | Email | Password |
|---|---|---|
| **Admin** | admin@skywings.com | admin123 |
| **Passenger** | rajesh@example.com | user123 |

---

## 📁 Project Structure

```
SpringBoot/
├── flight-booking-backend/       # Spring Boot API
│   ├── src/main/java/
│   │   └── com/flightbooking/
│   │       ├── controller/       # REST controllers
│   │       ├── service/          # Business logic
│   │       ├── model/            # JPA entities
│   │       ├── repository/       # Spring Data JPA
│   │       ├── security/         # JWT + Spring Security
│   │       └── config/           # App config & data seeder
│   └── pom.xml
│
└── flight-booking-frontend/      # Angular 17 SPA
    ├── src/app/
    │   ├── components/
    │   │   ├── auth/             # Login & Register
    │   │   ├── user/             # Dashboard, Flights, My Bookings
    │   │   ├── admin/            # Admin Dashboard, Manage Flights/Bookings
    │   │   └── shared/           # Navbar
    │   ├── services/             # HTTP services (Auth, Flight, Booking)
    │   └── models/               # TypeScript interfaces
    └── angular.json
```

---

## 🔒 Security

- All API endpoints are protected with JWT
- Role-based access: admin routes return `403` for passengers
- Angular `AuthGuard` and `roleGuard` protect frontend routes
- Passwords hashed with BCrypt

---

## 📸 Screenshots

> Login → Dashboard → Search → Book → Admin Approval

*(Add screenshots here)*

---

## 📄 License

MIT — Free to use for portfolio and learning purposes.
