# Theatre Ticket Booking Management System

A Maven-based Spring Boot 3.2.3 project for Eclipse, using Java 17, MySQL, Spring Data JPA, Bootstrap 5 and Vanilla JavaScript.

## 1. Requirements
- JDK 17
- Eclipse IDE for Enterprise Java and Web Developers (or Eclipse with Spring Tools)
- Maven (Eclipse includes Maven integration)
- MySQL Server 8.x

## 2. Create the database
Open MySQL Workbench or MySQL command line and execute:

```sql
CREATE DATABASE theatre_booking_db;
```

The application creates the `theatre_bookings` table automatically on first run using JPA.

## 3. Configure MySQL credentials
Open `src/main/resources/application.properties` and change these defaults to match your local MySQL setup:

```properties
spring.datasource.username=root
spring.datasource.password=root
```

If your MySQL root password is blank, use `spring.datasource.password=`. Do not commit real passwords to a public repository.

## 4. Import into Eclipse
1. Extract `theatre-ticket-booking.zip` to a folder.
2. Open Eclipse.
3. Select **File → Import → Maven → Existing Maven Projects**.
4. Browse to the extracted `theatre-ticket-booking` folder.
5. Ensure the `pom.xml` is selected and click **Finish**.
6. Wait for Maven dependencies to download.
7. Open `TheatreTicketBookingApplication.java`.
8. Right-click → **Run As → Java Application** (or Spring Boot App if Spring Tools is installed).

Alternatively, right-click the project → **Maven → Update Project** if dependencies are not resolved.

## 5. Run and open the application
When the console shows that Spring Boot has started, open:

- Frontend: http://localhost:8080/
- API list: http://localhost:8080/api/v1/theatre-bookings

Keep the Spring Boot application running while using the browser.

## 6. Features
- Create, list, fetch, update and cancel bookings.
- Date, movie-name and customer-name reports.
- Backend validation and JSON error responses.
- Automatic total calculation: `seatsBooked × unitPrice`.
- Responsive Bootstrap dashboard, summary cards, form, table and delete confirmation.
- MySQL persistence through Spring Data JPA (no mock-array data store).

## 7. REST API
| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/v1/theatre-bookings` | List all bookings |
| GET | `/api/v1/theatre-bookings/{id}` | Get booking by ID |
| POST | `/api/v1/theatre-bookings` | Create booking |
| PUT | `/api/v1/theatre-bookings/{id}` | Update booking |
| DELETE | `/api/v1/theatre-bookings/{id}` | Cancel booking (204) |
| GET | `/api/v1/theatre-bookings/reports/date?showDate=2026-12-01` | Report by date |
| GET | `/api/v1/theatre-bookings/reports/movie?movieName=Interstellar` | Report by movie |
| GET | `/api/v1/theatre-bookings/reports/customer?customerName=Yash` | Report by customer |

### POST/PUT JSON example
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
`totalAmount` is calculated by the backend and returned in the response. It should not be supplied by the frontend.

## 8. Common issues
- **Access denied for user root:** correct the username/password in `application.properties`.
- **Communications link failure:** ensure MySQL Server is running and listening on port 3306.
- **Port 8080 already in use:** stop the other application or change `server.port` in `application.properties`.
- **Java version error:** configure Eclipse to use JDK 17 (Window → Preferences → Java → Installed JREs).
- **Maven dependencies unresolved:** right-click project → Maven → Update Project → Force Update of Snapshots/Releases.

## Project structure
```text
theatre-ticket-booking/
├── pom.xml
├── README.md
└── src/
    └── main/
        ├── java/com/example/theatre/
        │   ├── TheatreTicketBookingApplication.java
        │   ├── controller/
        │   ├── dto/
        │   ├── entity/
        │   ├── exception/
        │   ├── repository/
        │   └── service/
        └── resources/
            ├── application.properties
            └── static/
                ├── index.html
                ├── css/style.css
                └── js/app.js
```


## Interactive seat selection (added)
- Select the movie, show date and show time, then the seat map loads the seats already booked for that exact show.
- Choose the required number of seats (A1–H10). Selected seats are highlighted; booked seats are disabled.
- Booking confirmation is blocked unless the number of selected seats exactly matches the ticket quantity.
- Seat numbers are saved with the booking and shown in the booking register.
- The backend re-checks seat availability when saving or updating, so a stale browser view cannot silently book an already-reserved seat.
- Existing database tables are updated by Hibernate (`spring.jpa.hibernate.ddl-auto=update`). Existing bookings created before this feature have no historical seat assignments; they will display as “Not assigned” and cannot be inferred automatically.

The theatre layout is currently a sample 8-row × 10-seat layout (A1–H10). Adjust the row/seat loops in `src/main/resources/static/js/app.js` if your theatre has a different layout.
