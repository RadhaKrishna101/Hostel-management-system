# Hostel Management System

A complete mini-project starter built to the supplied specifications:
- Java 17 + Spring Boot REST API
- Controller → Service → Spring Data JPA Repository → MySQL
- HTML5 + Bootstrap 5 + Vanilla JavaScript (`fetch()`)
- Full CRUD and pending-fees, room-occupant, and admission-date reports

## Important schema clarification

The supplied schema lists `FeesPaid` and `PendingFees`, while the business rule says:
`PendingFees = TotalFees - FeesPaid`. That calculation cannot be performed unless the
total amount due is stored or supplied. This project therefore adds a `TotalFees`
column and DTO field. The database table contains all six specified columns plus
`TotalFees`. Pending fees are calculated on the server; the browser preview is only
for convenience. The service rejects fees paid greater than total fees.

## Requirements

- JDK 17 or newer
- Maven 3.6+
- MySQL 8.x
- Internet connection on first run (Maven dependencies and Bootstrap CDN)## Database setup (MySQL)

1. Make sure MySQL is running.
2. Open `src/main/resources/application.properties` and set your MySQL password:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/hostel_management?createDatabaseIfNotExist=true&useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=UTC
spring.datasource.username=root
spring.datasource.password=YOUR_MYSQL_PASSWORD
spring.datasource.driver-class-name=com.mysql.cj.jdbc.Driver
spring.jpa.hibernate.ddl-auto=update
```

The `hostel_management` database is created automatically, and Hibernate creates
the `HostelStudents` table. **Do not commit your real password to GitHub.**

## Run from Spring Tool Suite / Eclipse

1. Clone or download this repository.
2. Choose **File -> Import -> Maven -> Existing Maven Projects** and select the `hostel-management-system` folder.
3. Wait for Maven dependencies to download (right-click project -> Maven -> Update Project if needed).
4. Run `HostelManagementSystemApplication.java` as **Spring Boot App**.
5. The browser opens automatically at `http://localhost:8080/` (open it manually if it does not).

Or from the command line:

```bash
mvn spring-boot:run
```

## API endpoints

Base URL: `/api/v1/hostel-students`

| Method | Endpoint | Description | Success |
|---|---|---|---|
| POST | `/api/v1/hostel-students` | Add student | 201 Created |
| GET | `/api/v1/hostel-students` | List all students | 200 OK |
| GET | `/api/v1/hostel-students/{id}` | Get one student | 200 OK |
| PUT | `/api/v1/hostel-students/{id}` | Update student | 200 OK |
| DELETE | `/api/v1/hostel-students/{id}` | Delete student | 204 No Content |
| GET | `/api/v1/hostel-students/reports/pending-fees?amount=0` | Pending fees greater than amount | 200 OK |
| GET | `/api/v1/hostel-students/reports/room?roomNo=A-101` | Occupants of a room | 200 OK |
| GET | `/api/v1/hostel-students/reports/admissions?start=2026-01-01&end=2026-12-31` | Admissions in date range | 200 OK |

- 
