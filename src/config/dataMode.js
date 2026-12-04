/**
 * Switch the frontend data source here.
 * "mock" uses seed data in localStorage and does not call the backend.
 * "api" uses the Spring Boot API (VITE_API_BASE_URL or http://localhost:8080/api).
 * Demo login stays in the browser in both modes because the backend has no auth API.
 */
export const DATA_MODE = "mock";
