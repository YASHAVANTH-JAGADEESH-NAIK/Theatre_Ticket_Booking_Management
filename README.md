# 🎬 Theatre Ticket Booking Management System

<p align="center">
  <img src="https://img.shields.io/badge/Spring%20Boot-3.2.3-6DB33F?style=for-the-badge&logo=springboot&logoColor=white" />
  <img src="https://img.shields.io/badge/Java-17-orange?style=for-the-badge&logo=openjdk&logoColor=white" />
  <img src="https://img.shields.io/badge/MySQL-8.0-4479A1?style=for-the-badge&logo=mysql&logoColor=white" />
  <img src="https://img.shields.io/badge/Bootstrap-5-7952B3?style=for-the-badge&logo=bootstrap&logoColor=white" />
</p>

<p align="center">
  A modern, responsive web-based theatre ticket booking management application built using Spring Boot, MySQL, Spring Data JPA, Bootstrap 5, and Vanilla JavaScript.
</p>

<p align="center">
  <b>Manage bookings • Select seats • Calculate ticket prices • Generate reports</b>
</p>

---

## 📌 Project Overview

The **Theatre Ticket Booking Management System** is a full-stack web application designed to simplify and automate theatre ticket booking operations.

The application provides an interactive dashboard where users can create and manage movie bookings, select seats from a visual theatre layout, calculate booking amounts automatically, and generate reports based on movie names, show dates, and customer details.

It uses Spring Boot for backend processing, MySQL for persistent data storage, and a responsive Bootstrap-based frontend.

## 🖥️ Application Screenshots

### 1. Home Dashboard

The dashboard provides an overview of the booking system, including booking statistics and quick access to booking management features.

![Home Dashboard](https://github.com/YASHAVANTH-JAGADEESH-NAIK/Theatre_Ticket_Booking_Management/blob/main/screenshots/Screenshot%202026-12-03%20100006.png)

### 2. Ticket Booking & Seat Selection

Users can select movies, show dates, show times, and seats using an interactive theatre seating layout. Selected seats are highlighted, while already-booked seats are disabled.

![Booking and Seat Selection](https://github.com/YASHAVANTH-JAGADEESH-NAIK/Theatre_Ticket_Booking_Management/blob/main/screenshots/Screenshot%202026-12-03%20105631.png)

### 3. Booking Reports

Generate and view booking reports using different filters, including show date, movie name, and customer name.

![Booking Reports](https://github.com/YASHAVANTH-JAGADEESH-NAIK/Theatre_Ticket_Booking_Management/blob/main/screenshots/Screenshot%202026-12-03%20110723.png)

### 4. Seat Selection

Select the deisred seat in the theatre and shows booked seat at that date.

![Seat Selection](https://github.com/YASHAVANTH-JAGADEESH-NAIK/Theatre_Ticket_Booking_Management/blob/main/screenshots/seatselection.png)


### 5. ticked Booked

After sucessful booking of ticket a ticket is generated.

![Ticket booked](https://github.com/YASHAVANTH-JAGADEESH-NAIK/Theatre_Ticket_Booking_Management/blob/main/screenshots/sucesfulbook.png)

---

## ✨ Key Features

### 🎟️ Booking Management
- Create new theatre ticket bookings.
- View all existing bookings.
- Update booking information.
- Cancel existing bookings.
- Automatically generate booking totals.
- Store booking details permanently in MySQL.

### 💺 Interactive Seat Selection
- Visual theatre seating layout with 8 rows and 10 seats per row.
- Seat selection from A1 to H10.
- Display available and already-booked seats.
- Highlight selected seats.
- Prevent customers from selecting unavailable seats.
- Validate the selected seat count against ticket quantity.
- Save selected seat numbers with booking records.
- Backend seat availability verification during booking creation and updates.

### 💰 Automatic Price Calculation

The system automatically calculates the total booking amount.

**Formula:**

`Total Amount = Number of Seats × Price Per Seat`

The calculation is handled by the backend to maintain accurate booking records.

### 📊 Booking Reports
- Search bookings by show date.
- Filter bookings by movie name.
- Find bookings by customer name.
- View booking information in an organized table.

### 📱 Responsive User Interface
- Modern Bootstrap 5 dashboard.
- Mobile-friendly layout.
- Interactive booking forms.
- Organized booking tables.
- Booking confirmation and cancellation functionality.

### 🔒 Backend Validation
- Input validation.
- Seat availability verification.
- Duplicate seat booking prevention.
- Centralized exception handling.
- Structured JSON error responses.

---

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| Java 17 | Backend programming |
| Spring Boot 3.2.3 | Application framework |
| Spring Data JPA | Database operations |
| Hibernate | ORM and table management |
| MySQL 8.x | Database |
| Maven | Dependency management |
| HTML5 | Frontend structure |
| CSS3 | Styling |
| Bootstrap 5 | Responsive UI |
| Vanilla JavaScript | Frontend functionality |
| REST API | Client-server communication |
| Eclipse IDE | Development environment |

---

## 🏗️ System Architecture

The application follows a layered architecture to separate frontend, business logic, and database operations.

```text
             USER / BROWSER
                    |
                    |
          HTML + CSS + Bootstrap
                    |
                    |
             Vanilla JavaScript
                    |
                    |
                REST API
                    |
                    |
             CONTROLLER LAYER
                    |
                    |
               SERVICE LAYER
                    |
                    |
             REPOSITORY LAYER
                    |
                    |
             SPRING DATA JPA
                    |
                    |
              MYSQL DATABASE
```

### Application Layers

| Layer | Responsibility |
|---|---|
| Controller | Handles HTTP requests and responses |
| Service | Implements booking and business logic |
| Repository | Performs database operations |
| Entity | Represents database tables |
| DTO | Transfers booking data |
| Exception | Handles application errors |
| Frontend | Provides user interaction |

---

## 📂 Project Structure

```text
theatre-ticket-booking/
│
├── pom.xml
├── README.md
│
└── src/
    └── main/
        │
        ├── java/com/example/theatre/
        │   │
        │   ├── TheatreTicketBookingApplication.java
        │   │
        │   ├── controller/
        │   │
        │   ├── dto/
        │   │
        │   ├── entity/
        │   │
        │   ├── exception/
        │   │
        │   ├── repository/
        │   │
        │   └── service/
        │
        └── resources/
            │
            ├── application.properties
            │
            └── static/
                ├── index.html
                │
                ├── css/
                │   └── style.css
                │
                └── js/
                    └── app.js
```

---

## ⚙️ Installation and Setup

### Prerequisites

Install the following software before running the application:

- [Java JDK 17](https://www.oracle.com/java/technologies/javase/jdk17-archive-downloads.html)
- [Eclipse IDE](https://www.eclipse.org/downloads/)
- [MySQL Server 8.x](https://dev.mysql.com/downloads/mysql/)
- [MySQL Workbench](https://dev.mysql.com/downloads/workbench/)
- [Apache Maven](https://maven.apache.org/download.cgi)

### Step 1: Clone the Repository

Open Command Prompt or Terminal and execute:

```bash
git clone https://github.com/YASHAVANTH-JAGADEESH-NAIK/Theatre_Ticket_Booking_Management.git
```

Navigate to the project directory:

```bash
cd Theatre_Ticket_Booking_Management/theatre-ticket-booking
```

### Step 2: Create MySQL Database

Open MySQL Workbench and execute:

```sql
CREATE DATABASE theatre_booking_db;
```

The application automatically creates and updates the required database tables through Hibernate.

### Step 3: Configure Database Credentials

Open:

`src/main/resources/application.properties`

Configure your MySQL credentials:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/theatre_booking_db
spring.datasource.username=root
spring.datasource.password=root

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true

server.port=8080
```

**Important:** Replace the username and password with your actual MySQL credentials.

If your MySQL root password is blank, use:

```properties
spring.datasource.password=
```

### Step 4: Import into Eclipse

1. Open Eclipse IDE.
2. Select **File → Import**.
3. Select **Maven → Existing Maven Projects**.
4. Browse to the extracted `theatre-ticket-booking` folder.
5. Select the `pom.xml` file.
6. Click **Finish**.
7. Wait for Maven dependencies to download.
8. Open `TheatreTicketBookingApplication.java`.

### Step 5: Run the Application

Right-click `TheatreTicketBookingApplication.java`.

Select:

**Run As → Java Application**

Alternatively, run using Maven:

```bash
mvn spring-boot:run
```

Wait until Spring Boot successfully starts.

### Step 6: Open the Application

Open your browser and visit:

| Application | URL |
|---|---|
| Main Dashboard | http://localhost:8080/ |
| Booking REST API | http://localhost:8080/api/v1/theatre-bookings |

---

## 🔗 REST API Documentation

Base URL:

```text
http://localhost:8080/api/v1/theatre-bookings
```

### Booking Endpoints

| HTTP Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Retrieve all bookings |
| GET | `/{id}` | Retrieve booking by ID |
| POST | `/` | Create a new booking |
| PUT | `/{id}` | Update an existing booking |
| DELETE | `/{id}` | Cancel a booking |
| GET | `/reports/date?showDate=2026-12-01` | Generate date-based report |
| GET | `/reports/movie?movieName=Interstellar` | Generate movie-based report |
| GET | `/reports/customer?customerName=Yash` | Generate customer-based report |

### Sample POST Request

**Endpoint:**

```http
POST /api/v1/theatre-bookings
```

**Request Body:**

```json
{
  "customerName": "Yash Naik",
  "movieName": "Interstellar",
  "showDate": "2026-12-01",
  "showTime": "07:30 PM",
  "seatsBooked": 2,
  "unitPrice": 180.00
}
```

**Automatic Calculation:**

```text
Seats Booked : 2
Price/Seat   : ₹180
Total Amount : ₹360
```

The backend calculates `totalAmount` automatically. It should not be supplied in the request body.

---

## 💺 Seat Booking Workflow

The application uses an interactive seat selection process.

1. Select a movie.
2. Choose the show date.
3. Select the show time.
4. View the theatre seating layout.
5. Select the required available seats.
6. Confirm that the selected seat count matches the ticket quantity.
7. Submit the booking.
8. The backend verifies seat availability.
9. Save the booking and seat numbers in MySQL.

**Theatre Layout:** 8 rows × 10 seats (A1–H10).

**Note:** Existing bookings created before the seat-selection feature do not have historical seat assignments. These bookings are displayed as "Not assigned".

---

## 🗄️ Database Management

The application uses MySQL with Spring Data JPA and Hibernate.

**Database Name:**

```text
theatre_booking_db
```

**Main Table:**

```text
theatre_bookings
```

Hibernate automatically manages table creation and schema updates using:

```properties
spring.jpa.hibernate.ddl-auto=update
```

---

## 🐛 Troubleshooting

| Problem | Solution |
|---|---|
| MySQL Access Denied | Verify MySQL username and password |
| Communications Link Failure | Ensure MySQL Server is running on port 3306 |
| Port 8080 Already in Use | Change `server.port` in application.properties |
| Java Version Error | Configure Eclipse to use JDK 17 |
| Maven Dependencies Error | Run Maven → Update Project |
| Seat Already Booked | Refresh the seat layout and select available seats |

---

## 🚀 Future Enhancements

Potential improvements for future versions include:

- User registration and login.
- Admin dashboard and role-based access.
- Online payment integration.
- Email and SMS booking confirmations.
- Multiple theatre management.
- Movie and show schedule management.
- PDF ticket generation.
- QR code-based ticket verification.

---

## 👨‍💻 Developer

**Yashavanth Jagadeesh Naik**

Computer Science and Engineering Student

GitHub: [@YASHAVANTH-JAGADEESH-NAIK](https://github.com/YASHAVANTH-JAGADEESH-NAIK)

Project Repository: [Theatre Ticket Booking Management System](https://github.com/YASHAVANTH-JAGADEESH-NAIK/Theatre_Ticket_Booking_Management)

---

🌐 Live Deployment

The Theatre Ticket Booking Management System is deployed on Railway, allowing users to access the application online without installing it locally.

Live Application: https://theatreticketbookingmanagement-production.up.railway.app/

Deployment Platform
Hosting: Railway
Backend: Spring Boot 3.2.3
Database: MySQL 8.x
Application: Theatre Ticket Booking Management System

Note: Application availability depends on the deployment and database services being operational.

## 📄 License

This project is developed for educational and academic purposes.

---

<p align="center">
  <b>🎬 Theatre Ticket Booking Management System</b>
  <br/>
  Built with Java, Spring Boot, MySQL and Bootstrap.
  <br/><br/>
  ⭐ If you find this project useful, consider giving it a star on GitHub!
</p>
