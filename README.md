# SHIFT FLOW – Shift Assignment Management System

A full-stack MERN application designed to simplify employee shift scheduling and assignment management with role-based access control and automatic shift conflict prevention.

## Project Overview

SHIFT FLOW allows managers to create and manage shifts, assign shifts to staff members, and monitor assignments. Staff members can securely log in and view their assigned shifts.

The application prevents overlapping shift assignments for the same staff member.

## Features

### Staff
- Staff registration and login
- Secure JWT authentication
- View personal assigned shifts
- View shift details and assignment status

### Manager
- Manager login
- Create and manage shifts
- View registered staff members
- Assign shifts to staff
- View all shift assignments
- Prevent overlapping shift assignments

### Security
- Password hashing using bcrypt
- JWT-based authentication
- Role-based authorization
- Protected backend API routes
- MongoDB database integration

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React.js, Vite, JavaScript, CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas, Mongoose |
| Authentication | JWT, bcrypt |
| API Communication | Axios |
| Version Control | Git, GitHub |

## Project Structure

```text
Shift-Assignment-Management-System/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── scripts/
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── api/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── context/
│   │   └── pages/
│   └── package.json
│
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/HEMAVARDHAN-09/Shift-Assignment-Management-System.git
cd Shift-Assignment-Management-System
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_private_jwt_secret
PORT=5000
```

Start the backend:

```bash
npm run dev
```

The backend runs locally at:

`http://localhost:5000`

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
```

Create a `.env` file inside the frontend folder:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

The frontend runs locally at:

`http://localhost:5173`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register staff |
| POST | `/api/auth/login` | User login |
| GET | `/api/users/staff` | Get staff members |
| POST | `/api/shifts` | Create a shift |
| GET | `/api/shifts` | Get shifts |
| POST | `/api/assignments/assign` | Assign a shift |
| GET | `/api/assignments/my` | Get personal assignments |
| GET | `/api/assignments/all` | Get all assignments |

Protected endpoints require a valid JWT token and the appropriate user role.

## Shift Conflict Prevention

The system checks whether a staff member already has an active assignment during the requested time interval.

Overlapping assignments are rejected with an HTTP `409 Conflict` response.

## Database

MongoDB Atlas stores:
- User information
- Shift information
- Staff assignments

Passwords are stored as bcrypt hashes.

## Deployment

- Frontend: Vercel
- Backend: Render
- Database: MongoDB Atlas

Deployment environment variables must be configured securely through the hosting platforms.

## Future Enhancements

- Email notifications for new shift assignments
- Shift cancellation and reassignment
- Calendar-based shift visualization
- Advanced reporting and analytics
- Improved mobile responsiveness

## Author

**Nossam Hemavardhan Reddy**

GitHub: https://github.com/HEMAVARDHAN-09

## License

This project is developed for educational and academic purposes.