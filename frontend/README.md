# SHIFT FLOW – Shift Assignment Management System

A full-stack MERN application for employee shift scheduling and assignment management, featuring role-based access and automatic shift conflict prevention.

## Features

### Staff
- Staff registration and login
- Secure JWT authentication
- View assigned shifts

### Manager
- Manager login
- Create and manage shifts
- View registered staff
- Assign shifts to staff
- View all assignments
- Prevent overlapping shift assignments

## Technology Stack

- **Frontend:** React.js, Vite, JavaScript, CSS
- **Backend:** Node.js, Express.js
- **Database:** MongoDB Atlas, Mongoose
- **Authentication:** JWT, bcrypt
- **API Communication:** Axios
- **Version Control:** Git and GitHub

## Project Structure

```text
Shift-Assignment-Management-System/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── scripts/
│   └── server.js
├── frontend/
│   ├── public/
│   └── src/
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/HEMAVARDHAN-09/Shift-Assignment-Management-System.git
cd Shift-Assignment-Management-System
```

### 2. Backend setup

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

Backend URL: `http://localhost:5000`

### 3. Frontend setup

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

Frontend URL: `http://localhost:5173`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register staff |
| POST | `/api/auth/login` | User login |
| GET | `/api/users/staff` | Get staff members |
| POST | `/api/shifts` | Create a shift |
| GET | `/api/shifts` | Get shifts |
| POST | `/api/assignments/assign` | Assign a shift |
| GET | `/api/assignments/my` | View personal assignments |
| GET | `/api/assignments/all` | View all assignments |

Protected endpoints require valid authentication and the appropriate role.

## Shift Conflict Prevention

The system checks whether a staff member already has an active assignment during the requested time interval. Overlapping assignments are rejected with an HTTP `409 Conflict` response.

## Database

MongoDB Atlas stores user details, shift information, and staff assignments. Passwords are stored as bcrypt hashes.

## Deployment

- **Frontend:** Vercel
- **Backend:** Render
- **Database:** MongoDB Atlas

## Future Enhancements

- Email notifications
- Shift cancellation and reassignment
- Calendar-based shift visualization
- Reporting and analytics
- Improved mobile responsiveness

## Author

**Nossam Hemavardhan Reddy**

GitHub: [HEMAVARDHAN-09](https://github.com/HEMAVARDHAN-09)

## License

Developed for educational and academic purposes.