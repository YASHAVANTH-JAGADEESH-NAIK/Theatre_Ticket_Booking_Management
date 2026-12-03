🎬 Theatre Ticket Booking Management System

A full-stack Theatre Ticket Booking Management System built using Spring Boot 3, Java 17, MySQL, Spring Data JPA, Bootstrap 5, and Vanilla JavaScript.

The application provides an interactive theatre booking experience where users can select movies, choose show dates and times, view available seats, reserve tickets, and generate booking reports through a responsive dashboard.

📸 Application Screenshots
1. Home Dashboard

The dashboard provides an overview of theatre bookings with summary cards and booking management options.

!Home Dashboard

2. Ticket Booking & Seat Selection

Users can select a movie, show date, show time, and preferred seats using an interactive theatre seat layout.

!Ticket Booking

3. Booking Reports

View and filter booking information using date, movie name, and customer name.

!Booking Reports

✨ Key Features
🎟️ Ticket Booking Management
Create new theatre ticket bookings.
View all existing bookings.
Update booking details.
Cancel bookings.
Automatically calculate the total ticket amount.
💺 Interactive Seat Selection
Interactive 8-row × 10-seat theatre layout (A1–H10).
Real-time seat availability for the selected movie, date, and show time.
Visual distinction between available, selected, and booked seats.
Prevents duplicate seat reservations.
Ensures the selected seat count matches the ticket quantity.
Backend seat availability validation during booking and updating.
📊 Booking Reports

Generate booking reports based on:

Show date.
Movie name.
Customer name.
📈 Dashboard
Total bookings overview.
Booking summary cards.
Responsive booking management table.
Easy navigation and user-friendly interface.
🔒 Backend Validation
Server-side request validation.
JSON error responses.
Duplicate seat booking prevention.
Automatic total amount calculation.
Persistent data storage using MySQL.
🛠️ Technology Stack
Technology	Purpose
Java 17	Backend programming language
Spring Boot 3.2.3	Backend application framework
Spring Data JPA	Database operations
Hibernate	ORM and table management
MySQL 8.x	Relational database
Maven	Dependency management
HTML5	Frontend structure
CSS3	Styling
Bootstrap 5	Responsive UI
Vanilla JavaScript	Frontend functionality
REST API	Client-server communication
Eclipse IDE	Development environment
📋 Prerequisites

Make sure the following software is installed:

JDK 17
Eclipse IDE for Enterprise Java and Web Developers
Maven
MySQL Server 8.x
MySQL Workbench (optional)
🚀 Installation and Setup
Step 1: Clone the Repository

Open your terminal and execute:

bash
git clone https://github.com/YASHAVANTH-JAGADEESH-NAIK/Theatre_Ticket_Booking_Management.git


Navigate to the project directory:

bash
cd Theatre_Ticket_Booking_Management

Step 2: Create the MySQL Database

Open MySQL Workbench or MySQL Command Line and execute:

sql
CREATE DATABASE theatre_booking_db;


The application automatically creates and updates the required database tables using Hibernate.

Step 3: Configure Database Credentials

Open:

text
src/main/resources/application.properties


Configure your MySQL credentials:

properties
spring.datasource.url=jdbc:mysql://localhost:3306/theatre_booking_db
spring.datasource.username=root
spring.datasource.password=root

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true


Note: Change the username and password according to your local MySQL configuration. Do not commit real database credentials to GitHub.

Step 4: Import the Project into Eclipse
Open Eclipse IDE.
Select File → Import.
Choose Maven → Existing Maven Projects.
Click Next.
Browse to the cloned project directory.
Select the pom.xml file.
Click Finish.
Wait for Maven dependencies to download.

If dependencies are not resolved:

Right-click the project.
Select Maven → Update Project.
Enable Force Update of Snapshots/Releases.
Click OK.
Step 5: Run the Application

Locate the main application class:

text
TheatreTicketBookingApplication.java


Right-click the file and select:

Run As → Java Application

Alternatively, use Run As → Spring Boot App if Spring Tools is installed.

Step 6: Open the Application

Once Spring Boot starts successfully, open your browser:

Application	URL
Theatre Booking Dashboard	http://localhost:8080/
Booking REST API	http://localhost:8080/api/v1/theatre-bookings

Keep the Spring Boot application running while accessing the frontend.

🔌 REST API Documentation

Base URL:

text
http://localhost:8080/api/v1/theatre-bookings

Booking Management APIs
HTTP Method	Endpoint	Description
GET	/	Retrieve all bookings
GET	/{id}	Retrieve booking by ID
POST	/	Create a new booking
PUT	/{id}	Update an existing booking
DELETE	/{id}	Cancel a booking
Booking Report APIs
HTTP Method	Endpoint	Description
GET	/reports/date?showDate=2026-12-01	Generate report by date
GET	/reports/movie?movieName=Interstellar	Generate report by movie
GET	/reports/customer?customerName=Yash	Generate report by customer
Sample Booking Request

POST /api/v1/theatre-bookings

Request Body:

json
{
  "customerName": "Yash Naik",
  "movieName": "Interstellar",
  "showDate": "2026-12-01",
  "showTime": "07:30 PM",
  "seatsBooked": 2,
  "unitPrice": 180.00
}


The backend automatically calculates:

text
Total Amount = Seats Booked × Unit Price

Total Amount = 2 × 180.00

Total Amount = 360.00


The totalAmount field is calculated by the backend and does not need to be supplied in the request.

💺 Seat Booking Workflow

The interactive seat selection feature follows this workflow:

Select the movie.
Choose the show date.
Select the show time.
View the theatre seat layout.
Choose available seats.
Enter customer details and ticket quantity.
Confirm the booking.

Seat availability rules:

Available seats can be selected.
Selected seats are highlighted.
Already-booked seats are disabled.
The number of selected seats must match the ticket quantity.
The backend revalidates seat availability before saving or updating a booking.

Note: The current theatre layout contains 8 rows and 10 seats per row (A1–H10). Existing bookings created before seat selection was introduced will display as "Not assigned" because historical seat numbers cannot be reconstructed automatically.

📁 Project Structure
text
Theatre_Ticket_Booking_Management/
│
├── theatre-ticket-booking/
│   │
│   ├── pom.xml
│   ├── README.md
│   │
│   └── src/
│       └── main/
│           │
│           ├── java/
│           │   └── com/example/theatre/
│           │       │
│           │       ├── TheatreTicketBookingApplication.java
│           │       ├── controller/
│           │       ├── dto/
│           │       ├── entity/
│           │       ├── exception/
│           │       ├── repository/
│           │       └── service/
│           │
│           └── resources/
│               │
│               ├── application.properties
│               │
│               └── static/
│                   ├── index.html
│                   ├── css/
│                   │   └── style.css
│                   └── js/
│                       └── app.js
│
└── README.md

⚙️ Business Logic
Automatic Total Calculation

The total booking amount is calculated using:

java
totalAmount = seatsBooked * unitPrice;

Database Management
MySQL stores all booking information.
Spring Data JPA handles database interactions.
Hibernate automatically creates and updates database tables.
Booking information persists even after application restarts.
Seat Reservation Validation

The backend checks seat availability for the corresponding movie, show date, and show time before completing a booking. This prevents duplicate reservations when multiple users attempt to book the same seats.

🐛 Troubleshooting
Problem	Solution
Access denied for MySQL root user	Verify MySQL username and password
Communications link failure	Ensure MySQL Server is running on port 3306
Port 8080 already in use	Stop the other application or change server.port
Java version error	Configure Eclipse to use JDK 17
Maven dependencies unresolved	Run Maven → Update Project
Database not found	Create theatre_booking_db before starting the application
🔮 Future Enhancements

Potential improvements for future versions:

User authentication and role-based access.
Online payment gateway integration.
Email and SMS booking confirmations.
PDF ticket generation.
Multiple theatre and screen management.
Movie poster integration.
Advanced analytics and revenue reports.
👨‍💻 Developer

Yashavanth Jagadeesh Naik

GitHub: YASHAVANTH-JAGADEESH-NAIK

Project: Theatre Ticket Booking Management System

📄 License

This project is developed for educational and learning purposes.

⭐ If you find this project useful, consider giving the repository a star!
