# 101449183 – COMP3123 Assignment 2

Full-stack Employee Manager built with Node.js, Express, MongoDB, React, Axios, and TanStack Query.
The project also includes a Docker Compose setup that runs MongoDB, the backend API, and the React frontend.

## Project Structure
- backend/ – Node.js + Express + MongoDB REST API
- frontend/ – React app using React Router, Axios, and TanStack Query
- docker-compose.yml – orchestrates MongoDB, backend, and frontend containers

## How to Run Without Docker

### Backend
cd backend
npm install
npm run dev
Backend runs on http://localhost:5000

### Frontend
cd frontend
npm install
npm start
Frontend runs on http://localhost:3000

## How to Run With Docker
From the project root:
docker-compose up --build

Frontend → http://localhost:3000
Backend → http://localhost:5000
MongoDB connection → mongodb://mongo:27017/comp3123_assignment2

## Features
- User Signup and Login with JWT authentication
- Protected routes after login
- Employee list in a table
- Add employee with validation & profile picture upload
- View employee details
- Update employee with validation
- Delete employee
- Search by department or position
- Bootstrap UI
- Axios for API calls
- TanStack Query for data fetching

## Technologies Used
Backend: Node.js, Express, MongoDB
Frontend: React.js, Axios, TanStack Query
DevOps: Docker, Docker Compose

## Author
Mehdi Jazi – 101449183






