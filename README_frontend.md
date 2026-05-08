# CatCare Tracker Frontend

## Project Description

CatCare Tracker is a fullstack cat health and care tracking application. This frontend provides a usable interface for managing cat profiles, tracking health records, and viewing cat behaviour care guides.

Users can add cat profiles, create vaccine/vet visit/medication records, search and filter health records, and view suggested causes and solutions for common cat behaviour problems.

## Features Implemented

- Home page with project overview
- Cat profile management page
- Health records management page
- Behaviour help page
- Add cat profiles using a form
- Display cat data from the backend
- Delete cat profiles
- Add health records using a form
- Display health records from the backend
- Edit/update health records
- Delete health records
- Search health records by title
- Filter health records by type
- Display behaviour guides from the backend
- Loading states
- Error states
- Responsive design
- Cat-themed UI styling

## Advanced Features Implemented

The project implements at least 2 advanced features from the assignment list:

1. Search
   - Users can search health records by title.

2. Filtering
   - Users can filter health records by type:
     - Vaccine
     - Vet Visit
     - Medication

## Tech Stack Used

- React
- Vite
- JavaScript
- React Router DOM
- Axios
- CSS

## Pages / Views

### Home Page

Displays an overview of the application and its main features.

### Cats Page

Allows users to add, view, and delete cat profiles.

### Health Records Page

Allows users to add, view, edit, delete, search, and filter health records.

### Behaviour Help Page

Displays common cat behaviour problems with possible causes and suggested solutions.

## Setup Instructions

1. Clone or download the frontend repository.

2. Install dependencies:

```bash
npm install
```

3. Make sure the backend server is running at:

```txt
http://localhost:5050
```

4. Run the frontend development server:

```bash
npm run dev
```

5. Open the frontend in the browser. Vite usually runs at:

```txt
http://localhost:5173
```

## How to Run the Project Locally

To run the full project locally, both backend and frontend must be running.

### Backend

In the backend folder:

```bash
npm run dev
```

Backend URL:

```txt
http://localhost:5050
```

### Frontend

In the frontend folder:

```bash
npm run dev
```

Frontend URL:

```txt
http://localhost:5173
```

## Backend API Connection

The frontend connects to these backend API routes:

```txt
http://localhost:5050/api/cats
http://localhost:5050/api/health-records
http://localhost:5050/api/behaviour-guides
```

## API Endpoint Summary

### Cat Endpoints Used

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/cats` | Display all cats |
| POST | `/api/cats` | Add a new cat |
| DELETE | `/api/cats/:id` | Delete a cat |

### Health Record Endpoints Used

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health-records` | Display all health records |
| POST | `/api/health-records` | Add a new health record |
| PUT | `/api/health-records/:id` | Update a health record |
| DELETE | `/api/health-records/:id` | Delete a health record |
| GET | `/api/health-records?search=value` | Search health records |
| GET | `/api/health-records?type=value` | Filter health records |

### Behaviour Guide Endpoints Used

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/behaviour-guides` | Display all behaviour guides |


