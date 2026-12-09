# SHIFT FLOW – Shift Assignment Management System

A full-stack web application designed to simplify employee shift scheduling and assignment management. It enables managers to create shifts, assign them to staff members, and monitor assignments while allowing staff to view their scheduled shifts.

The system uses JWT authentication, role-based authorization, and MongoDB database persistence. It also prevents overlapping shift assignments for the same staff member.

## 1. Project Overview

**Project Name:** SHIFT FLOW – Shift Assignment Management System

**Assignment ID:** FSD-09

**Domain:** Full Stack Development

**User Roles:**
- STAFF
- MANAGER

### Objective

To develop a shift management system that allows managers to manage work schedules and assign shifts to staff members while ensuring that a staff member cannot receive overlapping shift assignments.

## 2. Key Features

### Authentication and Authorization
- Staff registration and login.
- Manager login.
- JWT-based authentication.
- Password hashing using bcrypt.
- Protected backend API endpoints.
- Role-based access control.

### Staff Features
- Register and log in.
- Access the Staff Dashboard.
- View assigned shifts.
- View shift details and timings.

### Manager Features
- Log in to the Manager Dashboard.
- View registered staff members.
- Create shifts with start and end times.
- View available shifts.
- Assign shifts to staff members.
- View all shift assignments.

### Business Rules
- A staff member cannot be assigned overlapping shifts.
- Overlapping assignments are rejected by the backend.
- Assignment data is stored in MongoDB.
- Backend APIs retrieve actual database records.

## 3. Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React.js, JavaScript, Vite |
| Styling | CSS |
| Routing | React Router DOM |
| API Communication | Axios |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas |
| ODM | Mongoose |
| Authentication | JWT |
| Password Security | bcrypt |
| Frontend Deployment | Vercel |
| Backend Deployment | Render |
| Version Control | Git and GitHub |

## 4. System Architecture

```text
             USER
              |
              v
       REACT FRONTEND
           (Vercel)
              |
              | REST API Requests
              v
       NODE.JS + EXPRESS
           (Render)
              |
        JWT Authentication
              |
       Role-Based Middleware
              |
              v
        BUSINESS LOGIC
              |
       Overlap Validation
              |
              v
        MONGODB ATLAS
              |
              v
       DATABASE RECORDS
```

## 5. User Roles and Permissions

| Functionality | STAFF | MANAGER |
|---|---|---|
| Register | Yes | No public manager registration |
| Login | Yes | Yes |
| View own assigned shifts | Yes | No |
| View staff members | No | Yes |
| Create shifts | No | Yes |
| Assign shifts | No | Yes |
| View all assignments | No | Yes |

## 6. Database Collections

The application uses MongoDB Atlas for persistent data storage.

### Users Collection

Stores user account information.

| Field | Description |
|---|---|
| _id | Unique user identifier |
| name | User's name |
| email | User's email address |
| password | Hashed password |
| role | STAFF or MANAGER |

### Shifts Collection

Stores shift information.

| Field | Description |
|---|---|
| _id | Unique shift identifier |
| title | Shift title |
| description | Shift description |
| startAt | Shift start date and time |
| endAt | Shift end date and time |
| createdBy | Manager who created the shift |

### Assignments Collection

Stores staff shift assignments.

| Field | Description |
|---|---|
| _id | Unique assignment identifier |
| staff | Assigned staff member |
| shift | Assigned shift |
| assignedBy | Manager who assigned the shift |
| startAt | Assignment start time |
| endAt | Assignment end time |
| status | ASSIGNED or CANCELLED |

## 7. API Endpoints

Base URL:

```text
https://shift-assignment-management-system-55qo.onrender.com/api
```

### Authentication APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | /auth/register | Register staff |
| POST | /auth/login | Authenticate user |

### User APIs

| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | /users/staff | MANAGER | Retrieve staff members |

### Shift APIs

| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | /shifts | MANAGER | Create a shift |
| GET | /shifts | MANAGER | Retrieve shifts |

### Assignment APIs

| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | /assignments/assign | MANAGER | Assign a shift |
| GET | /assignments/my | STAFF | View own assignments |
| GET | /assignments/all | MANAGER | View all assignments |

## 8. Overlapping Shift Prevention

One of the most important business rules is preventing a staff member from receiving overlapping shifts.

The backend checks whether the staff member already has an active assignment during the requested time period.

The overlap condition is:

```javascript
Assignment.findOne({
    staff: staffId,
    status: "ASSIGNED",
    startAt: { $lt: endAt },
    endAt: { $gt: startAt }
});
```

If an overlapping assignment exists, the backend rejects the request with HTTP status code `409 Conflict`.

**Error message:**

```text
Shift conflict! This staff member already has an overlapping assignment
```

This ensures that a staff member cannot be assigned to two shifts at the same time.

## 9. Project Folder Structure

```text
Shift-Assignment-Management-System/
│
├── backend/
│   ├── config/
│   │   └── db.js
│   │
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── scripts/
│   ├── .env
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── README.md
│
├── .gitignore
└── README.md
```

## 10. Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB Atlas account
- Git
- VS Code

### Step 1: Clone the repository

```bash
git clone https://github.com/HEMAVARDHAN-09/Shift-Assignment-Management-System.git
```

### Step 2: Navigate to the project

```bash
cd Shift-Assignment-Management-System
```

### Step 3: Configure the backend

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_jwt_secret
PORT=5000
```

### Step 4: Start the backend

```bash
npm run dev
```

If a development script is not configured, use:

```bash
node server.js
```

### Step 5: Configure the frontend

Open another terminal:

```bash
cd frontend
npm install
```

Create a `.env` file inside the frontend folder:

```env
VITE_API_URL=http://localhost:5000/api
```

### Step 6: Start the frontend

```bash
npm run dev
```

Open the local frontend URL displayed in the terminal, usually:

```text
http://localhost:5173
```

## 11. Environment Configuration

Sensitive configuration values are stored in environment variables instead of being hardcoded into the source code.

- `MONGO_URI` – MongoDB connection string.
- `JWT_SECRET` – Secret used for signing and verifying JWT tokens.
- `PORT` – Backend server port.
- `VITE_API_URL` – Frontend backend API base URL.

**Important:** Never commit `.env` files or database credentials to GitHub.

## 12. Live Deployment

The application is deployed and accessible online.

**Frontend Application – Vercel**

https://shift-flow-app-sepia.vercel.app/

**Backend API – Render**

https://shift-assignment-management-system-55qo.onrender.com

**GitHub Repository**

https://github.com/HEMAVARDHAN-09/Shift-Assignment-Management-System

## 13. Testing

The following major functionalities have been tested:

- Staff registration and login.
- Manager login.
- JWT authentication and protected routes.
- Role-based authorization.
- Manager shift creation.
- Manager shift assignment.
- Staff viewing assigned shifts.
- Manager viewing assignments.
- Rejection of overlapping shift assignments.
- Frontend and backend integration with MongoDB Atlas.

## 14. Conclusion

SHIFT FLOW provides a centralized solution for employee shift scheduling and assignment management. By combining React, Node.js, Express.js, and MongoDB, the application provides persistent data storage, secure authentication, role-based access, and reliable shift assignment.

The overlapping shift validation ensures that staff members are not assigned conflicting work schedules.

---

**SHIFT FLOW – Learn. Manage. Schedule.**