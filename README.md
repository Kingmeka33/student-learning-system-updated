# Student Learning System (NestJS + React + MySQL)

A full-stack Student Learning Management System built using **React**, **NestJS**, and **MySQL**. The application allows management of students, courses, assignments, and related learning activities through a modern web interface and a scalable backend API.

This project demonstrates:
- Full-stack application development
- REST API development with NestJS
- MySQL database integration
- Cloud-ready architecture
- CRUD operations
- Frontend-backend communication
- AWS deployment readiness

---

# Tech Stack

## Frontend
- React
- Vite
- Axios
- CSS / Responsive UI

## Backend
- NestJS
- TypeScript
- REST APIs
- TypeORM

## Database
- MySQL

## Cloud & DevOps
- AWS EC2
- AWS S3
- AWS RDS
- Git & GitHub

---

# Features

## Student Management
- Create students
- Update student details
- Delete students
- View student records

## Course Management
- Add courses
- Assign courses to students
- Manage course information

## Assignment Management
- Create assignments
- Track assignment details
- Manage submission-related data

## Backend Features
- RESTful API architecture
- Entity relationships using TypeORM
- MySQL database integration
- Environment variable configuration
- Error handling and validation

---

# System Architecture

```text
React Frontend
       ↓
REST API (NestJS Backend)
       ↓
MySQL Database
       ↓
AWS Infrastructure (EC2 / RDS / S3)
```

---

#  Project Structure

```bash
student-learning-system-updated/
│
├── frontend/        # React frontend application
│
├── backend/         # NestJS backend API
│
└── README.md
```

---

#  Backend Setup (NestJS)

## 1. Navigate to backend

```bash
cd backend
```

## 2. Install dependencies

```bash
npm install
```

## 3. Configure environment variables

Create a `.env` file inside the backend folder:

```env
DB_HOST=your_database_host
DB_PORT=3306
DB_USERNAME=your_username
DB_PASSWORD=your_password
DB_DATABASE=your_database_name

PORT=3000
```

## 4. Run backend server

```bash
npm run start:dev
```

Backend runs on:

```bash
http://localhost:3000
```

---

# Frontend Setup (React)

## 1. Navigate to frontend

```bash
cd frontend
```

## 2. Install dependencies

```bash
npm install
```

## 3. Configure environment variables

Create `.env` inside frontend:

```env
VITE_API_URL=http://localhost:3000
```

## 4. Start frontend

```bash
npm run dev
```

Frontend runs on:

```bash
http://localhost:5173
```

---

# Database Design

The system uses relational database concepts including:
- One-to-One relationships
- One-to-Many relationships
- Many-to-Many relationships

Example entities:
- Students
- Courses
- Assignments
- Profiles

---

#  AWS Deployment

This project was designed to support cloud deployment using AWS services.

## Deployment Components

| Service | Purpose |
|---|---|
| EC2 | Backend hosting |
| S3 | Frontend hosting |
| RDS | MySQL database |
| Security Groups | Network access control |

---

#  Key Learning Outcomes

Through this project, I gained practical experience with:

- Full-stack application development
- Backend API development using NestJS
- Database schema design and relationships
- Cloud deployment workflows on AWS
- Frontend/backend integration
- Environment variable management
- Debugging deployment and database connectivity issues
- REST API architecture

---

#  Screenshots

Add screenshots here after deployment:

```md
![Dashboard Screenshot](image-link)
```

---

#  Future Improvements

- Authentication & Authorization
- Role-based access control
- Assignment submission uploads
- Docker containerization
- CI/CD pipeline integration
- Unit and integration testing

---

#  Author

## Emeka Bonginkosi Oramalu

- GitHub: https://github.com/Kingmeka33
- LinkedIn: https://www.linkedin.com/in/emeka-bonginkosi-b77b682ab

---

#  Project Purpose

This project was built to strengthen practical skills in:
- Full-stack software engineering
- Cloud deployment
- Database management
- API development
- Scalable application architecture
