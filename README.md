# Primetrade.ai Backend Assignment

A production-ready backend system with authentication, role-based access control, and scalable REST APIs, along with a minimal frontend for interaction.

## Live Demo

**Frontend:** [https://primetrade-ai-assignment-mocha.vercel.app/login](https://primetrade-ai-assignment-mocha.vercel.app/login)  
**Backend:** [https://primetrade-ai-assignment-m5mr.onrender.com](https://primetrade-ai-assignment-m5mr.onrender.com/)  

> **Note:** Backend may take ~1–2 minutes on first request due to Render cold start.

## Features

- JWT Authentication
- Role-Based Access Control (User/Admin)
- Secure Password Hashing (bcrypt)
- RESTful CRUD APIs
- Swagger API Documentation
- Protected Routes
- Modular & Scalable Architecture

## Tech Stack

**Backend:**
- Node.js + Express
- MongoDB + Mongoose
- JSON Web Token (JWT) Authentication
- Bcrypt for hashing
- Swagger UI for documentation

**Frontend:**
- React (Vite)
- Axios for API requests
- React Router DOM for routing

## Setup Instructions

### Prerequisites
- Node.js installed
- MongoDB installed and running locally (or use a cloud URI)

### Backend Setup
1. Navigate to the `backend` folder:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the `backend` root with the following content:
   ```env
   PORT=5000
   MONGO_URI=mongodb://localhost:27017/primetrade_assignment
   JWT_SECRET=your_super_secret_key
   NODE_ENV=development
   ```
4. Start the server:
   ```bash
   npm run dev
   # Server runs on http://localhost:5000
   # Swagger docs available at http://localhost:5000/api-docs
   ```

### Frontend Setup
1. Navigate to the `frontend` folder:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   # Application runs on http://localhost:5173
   ```

## API Endpoints

### Authentication
- `POST /api/v1/auth/register` - Register a new user
- `POST /api/v1/auth/login` - Login and receive JWT

### Tasks
- `GET /api/v1/tasks` - Get all tasks (Admin sees all, User sees own)
- `POST /api/v1/tasks` - Create a new task
- `PUT /api/v1/tasks/:id` - Update a task
- `DELETE /api/v1/tasks/:id` - Delete a task

### Health Check
- `GET /api/v1/health` - Server status and uptime

## Authorization

Include JWT token in headers for all protected routes:

```
Authorization: Bearer <your_token>
```

JWT tokens are returned upon successful login or registration.

## Roles
- **User**: Can manage their own tasks.
- **Admin**: Can view and manage all tasks.

## Scalability Note
The system is designed with a modular architecture (Controllers, Routes, Services). To scale:
- **Microservices**: Extract Auth and Task modules into separate services.
- **Caching**: Implement Redis for caching `GET /tasks` responses.
- **Load Balancing**: Use Nginx or cloud load balancers to distribute traffic across multiple instances.
- **Docker**: Containerize backend and frontend for consistent deployment.
- **Database Indexing**: Indexing can be applied on user and task fields for faster queries.

## Folder Structure
```
backend/
  src/
    config/       # Database connection
    controllers/  # Route logic
    middleware/   # Auth & Error handling
    models/       # Mongoose schemas
    routes/       # API routes
    app.js        # App entry point
    server.js     # Server entry point (optional, using app.js directly here)

frontend/
  src/
    context/      # Auth state management
    pages/        # React pages (Login, Dashboard)
    services/     # API configuration
    App.jsx       # Routing
```
