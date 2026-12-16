# Mini Contact Center Dashboard

A full-stack contact management dashboard developed as part of the Squaretalk Senior Fullstack Developer technical assignment.

## Tech Stack

- **Frontend:** React, TypeScript, Redux Toolkit, Vite
- **Backend:** PHP, Laravel, Laravel Sanctum
- **Database:** MySQL
- **Containerization:** Docker, Docker Compose

## Features

- Token-based authentication.
- Paginated contacts list.
- Search by name, email, or company.
- Filter contacts by company.
- View contact details and recent interactions.
- Create, edit, and delete contacts.

## Running the Application

### Prerequisites

- Docker Desktop
- Docker Compose

### Start the application

From the project root, run:

```bash
docker compose up --build -d
```

Initialize the database with sample data:

```bash
docker compose exec backend php artisan db:seed --force
```

The database migrations run automatically when the backend starts.

### Access the application

- **Frontend:** http://localhost:5173
- **Backend API:** http://localhost:8000/api

### Test Credentials

- **Email:** `test@example.com`
- **Password:** `password`
