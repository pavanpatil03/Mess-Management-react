# Mess Manager Full Stack

This project now includes:

- React frontend (Vite)
- Java Spring Boot backend API
- MySQL database connectivity via Spring Data JPA

## Project Structure

- `src/` - React application
- `src/api/membersApi.js` - frontend API client
- `backend/` - Spring Boot API
- `backend/src/main/java/com/mess/manager/member` - member domain logic
- `backend/src/main/resources/application.properties` - DB and server configuration

## New Features Added

- Backend-driven member list (removed hardcoded member data)
- Add member flow connected to API and database
- Attendance toggle for each member
- Member search by name
- Member status filters (all/present/absent/expiring soon)
- CSV export for member list
- Remove member action
- Date selector for attendance marking
- UI loading and error states
- Functional settings page with backend persistence

## Backend API Endpoints

- `GET /api/members?search=<name>` - list/search members
- `POST /api/members` - create member
- `PUT /api/members/{memberId}/attendance` - update attendance status
- `DELETE /api/members/{memberId}` - remove member
- `GET /api/settings` - fetch mess settings
- `PUT /api/settings` - update mess settings

## Prerequisites

- Node.js 20+
- Java 17+
- Maven 3.9+
- MySQL 8+

## Database Setup

1. Create database:

```sql
CREATE DATABASE mess_manager;
```

2. Update credentials in `backend/src/main/resources/application.properties` if needed.

## Run Backend

```bash
cd backend
mvn spring-boot:run
```

Backend runs on `http://localhost:8080`.

## Run Frontend

From project root:

```bash
npm install
npm run dev
```

Frontend runs on `http://localhost:5173`.

## Optional Frontend API URL Override

Create `.env` in project root:

```env
VITE_API_BASE_URL=http://localhost:8080/api
```
