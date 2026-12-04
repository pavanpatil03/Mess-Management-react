# Mess Manager

Mess Manager is a React/Vite frontend with an optional Spring Boot backend. The frontend defaults to a complete browser-only demo mode, so it can be run without Java, MySQL, or an API server.

## Run the frontend demo

Requirements: Node.js 20+ and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`). No backend setup or database connection is required.

## Demo accounts

Sign in at `/login` with any of these accounts:

| Role | Username | Password |
| --- | --- | --- |
| Admin | `admin` | `admin123` |
| Staff | `staff` | `staff123` |
| Member | `member` | `member123` |

Admin and staff can add/edit members and update attendance. Only admins can delete members or save settings. The member demo is associated with its own member record and sees a read-only, scoped dashboard. Demo authentication is for presentation only; it is not production-secure.

## Mock data and persistence

- `src/mock-data/seed.js` defines demo accounts, members, attendance history, mess settings, activity, and notifications.
- `src/services/mock/` contains browser-only operations for those records.
- `src/services/dataService.js` selects the data adapter.
- `src/utils/storage.js` initializes the seed once and saves changes in browser `localStorage`; refreshes do not replace saved changes.
- On the Settings page, an admin can choose **Restore demo data** to reset the browser data to its original seed.

## Optional backend

The application starts in mock mode. To opt into the Spring Boot adapter, change `DATA_MODE` in `src/config/dataMode.js` to `"api"` and optionally set `VITE_API_BASE_URL` (defaults to `http://localhost:8080/api`). The backend provides member listing, creation, editing, attendance, deletion, and settings endpoints. Demo authentication remains browser-only in either mode.

To run the optional backend, configure MySQL in `backend/src/main/resources/application.properties`, then run:

```bash
cd backend
mvn spring-boot:run
```

## Checks

```bash
npm run lint
npm run build
```
