 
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

The plural, hyphenated resource URI is used consistently. The initial table in the
provided notes contains spaces in `hostel students`; spaces are not valid path
separators, so the normalized `/hostel-students` path from the backend explanation
is implemented.

### Example POST JSON

```json
{
  "studentName": "Radha",
  "roomNumber": "A-101",
  "admissionDate": "2026-06-01",
  "totalFees": 50000.00,
  "feesPaid": 30000.00
}
```

`pendingFees` is returned in the response and is calculated by the backend as
`totalFees - feesPaid`; do not send it as an authoritative value.

## Validation and UI behaviour

- Student name accepts English letters only (`A-Z`, `a-z`), with no spaces, digits,
  or symbols. JavaScript `keydown` and `input` event listeners handle typing and
  pasted text; backend DTO validation enforces the same rule.
- Room number is selected from a dropdown, not entered as free text. Current sample
  choices are A-101 to A-110 and B-101 to B-110. Update the HTML dropdown if your
  instructor provides an official room list.
- Room number format is validated on the backend using `^[A-Z]-[0-9]{3}$`.
- Fee values must be non-negative; fees paid cannot exceed total fees.
- Admission date cannot be in the future.
- Missing IDs return 404; invalid data returns 400; successful create/update/delete
  return 201/200/204 respectively.
- The UI includes a responsive table, add/edit form, delete confirmation, refresh,
  and all three report controls.

## Project structure

```text
src/main/java/com/example/hostelmanagementsystem/
  controller/HostelController.java
  dto/HostelStudentDTO.java
  entity/HostelStudent.java
  exception/GlobalExceptionHandler.java
  exception/ResourceNotFoundException.java
  repository/HostelRepository.java
  service/HostelService.java
  service/impl/HostelServiceImpl.java
  HostelManagementSystemApplication.java
src/main/resources/
  application.properties
  static/
    index.html
    css/style.css
    js/app.js
```


## Output / Results (Screenshots)

Screenshots of the running application. Image files are stored in the `evidence/` folder.

### 1. Home page (student list)
![Home page](evidence/01-home-page.png)

### 2. Add student
<img width="1891" height="967" alt="h1" src="https://github.com/user-attachments/assets/47271c1f-808d-4407-ae19-93df8212abea" />


### 3. Edit student
<img width="1905" height="962" alt="h2" src="https://github.com/user-attachments/assets/d5e7f9c2-8ca3-411e-a2d1-3a0be55c34b0" />


### 4. Delete student
<img width="1895" height="966" alt="h3" src="https://github.com/user-attachments/assets/1c0c721e-8ad1-40d7-85b6-ac842b0f6f30" />
![Delete student](evidence/04-delete-student.png)
 

### 5. Report: pending fees
<img width="1735" height="641" alt="h4" src="https://github.com/user-attachments/assets/ff70fe99-c3e7-45cc-b89f-99d7d6e40077" />


### 6. Report: room occupants
<img width="1716" height="406" alt="h5" src="https://github.com/user-attachments/assets/dac544df-186b-4470-9682-ac6eee0b45bc" />


### 7. Report: admissions by date range
<img width="1775" height="564" alt="h6" src="https://github.com/user-attachments/assets/3574ed87-7f0b-4bb0-96da-fd1c9d740d91" />


### 8. Validation errors (invalid name, negative fees, paid > total)
![Validation](evidence/08-validation-errors.png)

### 9. MySQL table rows
![MySQL rows](evidence/09-mysql-rows.png)

## Evaluation checklist / evidence

Before submission:
1. Start MySQL and the Spring Boot application.
2. Add at least two students using the browser form.
3. Verify rows in MySQL with `SELECT * FROM HostelStudents;`.
4. Test edit, delete, pending-fees report, room report, and admission date-range report.
5. Test invalid names, negative fees, paid fees greater than total, and a non-existing student ID.
6. Capture your own screenshots of the running UI, database rows, and report outputs and place them in an `evidence/` folder. Screenshots are intentionally not fabricated or pre-filled because they must show your actual live execution.

## Notes

- Bootstrap is loaded from its official CDN; an internet connection is needed to display Bootstrap styling.
- This project uses standard Spring Boot 3 / Jakarta Validation imports and Java 17.
- No mock in-memory arrays are used as the final data store; records are persisted in MySQL.


- 
