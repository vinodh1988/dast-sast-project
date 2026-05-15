# DAST + SAST Angular and Java Demo

This repo contains a simple Angular frontend and Spring Boot backend that are:
- containerized with Docker
- pushed to DockerHub from GitLab CI
- scanned with SAST and DAST jobs
- covered by unit tests on both stacks

## Structure
- frontend - Angular app that calls the backend through the Nginx API proxy
- backend - Spring Boot REST API
- docker-compose.yml - local two-container runtime
- .gitlab-ci.yml - GitLab pipeline for tests, SAST, build/push, and DAST

## Required GitLab variables
Create these CI/CD variables in GitLab:
- DOCKERHUB_USERNAME
- DOCKERHUB_TOKEN

## Local run
```bash
docker compose up --build
```

Open:
- Frontend: http://localhost
- Backend: http://localhost:8080/api/hello

## Unit tests
Frontend:
```bash
cd frontend
npm install
npm test
```

Backend:
```bash
cd backend
mvn test
```

## Pipeline overview
- test: runs Angular and Maven unit tests
- sast: runs Semgrep and publishes a GitLab SAST report
- build: logs in to DockerHub and pushes frontend and backend images
- dast: starts the containers locally and scans the frontend with OWASP ZAP baseline

## Notes
- The frontend proxies /api requests to the backend container so the browser and DAST scan stay on the same origin.
- If you want all images pushed under a DockerHub organization instead of a username, point DOCKERHUB_USERNAME at that namespace.
