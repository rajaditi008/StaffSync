# StaffSync – Human Resource Management System

StaffSync is a modern MERN-stack Human Resource Management System designed to simplify and organize workplace operations. It provides separate dashboards for HR personnel, managers, and employees, with role-based access to different features.

## Features

### HR Dashboard
- Manage employee records
- View employee attendance
- Review and approve or reject leave requests
- Create, edit, and delete announcements

### Manager Dashboard
- View employee leave requests
- Create, update, and delete training programs
- View company announcements

### Employee Dashboard
- Manage personal profile
- Mark attendance
- Apply for leave and track leave status
- View available training programs
- Read company announcements

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React.js, JavaScript, HTML, CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB |
| Authentication | JSON Web Tokens (JWT) |
| API Requests | Axios |
| Development Tool | Vite |

## Project Structure

```text
StaffSync/
├── backend/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   └── server.js
│
├── frontend/
│   ├── public/
│   └── src/
│       ├── pages/
│       │   ├── employee/
│       │   ├── hr/
│       │   └── manager/
│       ├── App.jsx
│       └── App.css
│
└── .gitignore
```

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/rajaditi008/StaffSync.git
cd StaffSync
```

### 2. Install backend dependencies

```bash
cd backend
npm install
```

Configure your MongoDB connection and JWT secret in a local `.env` file using the environment variable names expected by the backend.

### 3. Start the backend

```bash
node server.js
```

### 4. Install frontend dependencies

Open a new terminal:

```bash
cd frontend
npm install
```

### 5. Start the frontend

```bash
npm run dev
```

Open the local URL displayed by Vite in your browser.

## Security

- Role-based authorization for HR and Manager operations.
- JWT-based authentication.
- Environment variables used for sensitive configuration.
- `.env` files and dependency folders excluded through `.gitignore`.

## Developer

**Ad​iti Raj**

GitHub: [rajaditi008](https://github.com/rajaditi008)

## Repository

[StaffSync – GitHub](https://github.com/rajaditi008/StaffSync)