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
- Internet connection on first run (Maven dependencies and Bootstrap CDN)
