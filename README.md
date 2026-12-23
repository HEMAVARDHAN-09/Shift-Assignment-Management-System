
# SHIFT FLOW – Shift Assignment Management System

A full-stack MERN application for centralized employee shift scheduling and assignment management across multiple company branches.

Managers can create shifts, manage staff, and assign shifts across branches. Staff members can register with their branch and department and view their assigned shifts.

The system uses JWT authentication, role-based authorization, MongoDB persistence, and backend validation to prevent overlapping shift assignments.

## 1. Project Overview

- **Project Name:** SHIFT FLOW – Shift Assignment Management System
- **Assignment ID:** FSD-09
- **Domain:** Full Stack Development
- **User Roles:** STAFF, MANAGER

### Objective

To develop a centralized shift management system supporting multiple branches and departments while ensuring reliable employee scheduling and preventing overlapping assignments.

## 2. Key Features

### Authentication and Authorization
- Staff registration with branch and department selection.
- Manager login.
- JWT-based authentication.
- Password hashing using bcrypt.
- Protected API endpoints.
- Role-based access control.

### Multi-Branch Management
The system supports five branches:

1. Chennai
2. Bangalore
3. Hyderabad
4. Mumbai
5. Delhi

Each branch contains four departments:
- IT
- HR
- Operations
- Sales

A total of 20 department records are maintained in the database.

### Staff Features
- Register and log in.
- Select branch and department during registration.
- Access the Staff Dashboard.
- View assigned shifts and timings.

### Manager Features
- Access the Manager Dashboard.
- View registered staff members.
- Create, edit, and delete shifts.
- Select a branch and department when creating shifts.
- Assign shifts to staff members.
- View all assignments across branches.

### Business Rules
- A staff member cannot receive overlapping active assignments.
- Department selection depends on the selected branch.
- Department and branch relationships are validated by the backend.
- All branch assignments are stored in one centralized `assignments` collection.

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
                    USERS
                      |
             REACT FRONTEND
                  (Vercel)
                      |
                REST API
                      |
             NODE.JS + EXPRESS
                  (Render)
                      |
          JWT Authentication
                      |
           Role-Based Middleware
                      |
              BUSINESS LOGIC
                      |
       Branch and Department Validation
                      |
        Overlapping Shift Validation
                      |
               MONGODB ATLAS
                      |
    ---------------------------------
    |       |          |            |
   Users  Branches  Departments   Shifts
                      |
                 Assignments
             (Centralized Collection)
```

## 5. Branch and Department Structure

| Branch | Departments |
|---|---|
| Chennai | IT, HR, Operations, Sales |
| Bangalore | IT, HR, Operations, Sales |
| Hyderabad | IT, HR, Operations, Sales |
| Mumbai | IT, HR, Operations, Sales |
| Delhi | IT, HR, Operations, Sales |

Branches and departments are maintained as separate MongoDB collections and connected through ObjectId references.

## 6. User Roles and Permissions

| Functionality | STAFF | MANAGER |
|---|---|---|
| Staff registration | Yes | No public manager registration |
| Login | Yes | Yes |
| Select branch and department | Yes, during registration | Not applicable |
| View own assigned shifts | Yes | No |
| View staff members | No | Yes |
| Create and manage shifts | No | Yes |
| Assign shifts | No | Yes |
| View all assignments | No | Yes |

## 7. Database Collections

The application uses MongoDB Atlas for persistent storage.

### Users Collection

Stores user account and organizational information.

| Field | Description |
|---|---|
| _id | Unique user identifier |
| name | User name |
| email | User email |
| password | Hashed password |
| role | STAFF or MANAGER |
| branch | Reference to branch |
| department | Reference to department |

### Branches Collection

Stores the five company branches.

| Field | Description |
|---|---|
| _id | Unique branch identifier |
| name | Branch name |
| city | Branch city |
| branchCode | Unique branch code |
| address | Branch address |

### Departments Collection

Stores four departments for each branch.

| Field | Description |
|---|---|
| _id | Unique department identifier |
| name | Department name |
| departmentCode | Department code |
| branch | Reference to branch |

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
| branch | Reference to branch |
| department | Reference to department |

### Assignments Collection

Stores assignments from all five branches in one common collection.

| Field | Description |
|---|---|
| _id | Unique assignment identifier |
| staff | Assigned staff member |
| shift | Assigned shift |
| assignedBy | Manager who assigned the shift |
| branch | Reference to branch |
| startAt | Assignment start time |
| endAt | Assignment end time |
| status | ASSIGNED or CANCELLED |

## 8. API Endpoints

Base URL:

```text
https://shift-assignment-management-system-55qo.onrender.com/api
```

### Authentication APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | /auth/register | Register staff with branch and department |
| POST | /auth/login | Authenticate user |

### Branch APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | /branches | Retrieve all branches |
| GET | /branches/:branchId/departments | Retrieve departments for a branch |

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

## 9. Overlapping Shift Prevention

The backend checks whether a staff member already has an active assignment during the requested period.

```javascript
Assignment.findOne({
    staff: staffId,
    status: "ASSIGNED",
    startAt: { $lt: endAt },
    endAt: { $gt: startAt }
});
```

If an overlapping assignment exists, the backend rejects the request with HTTP status code `409 Conflict`.

Error message:

```text
Shift conflict! This staff member already has an overlapping assignment
```

## 10. Project Folder Structure

```text
Shift-Assignment-Management-System-Frontend/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── scripts/
│   ├── package.json
│   ├── package-lock.json
│   └── server.js
│
├── public/
├── src/
│   ├── api/
│   ├── components/
│   ├── context/
│   ├── pages/
│   ├── App.jsx
│   └── main.jsx
├── package.json
├── package-lock.json
├── index.html
├── vite.config.js
├── .gitignore
└── README.md
```

## 11. Installation and Setup

### Prerequisites
- Node.js and npm
- MongoDB Atlas account
- Git
- VS Code

### Clone the Repository

```bash
git clone https://github.com/HEMAVARDHAN-09/Shift-Assignment-Management-System-Frontend.git
cd Shift-Assignment-Management-System-Frontend
```

### Backend Setup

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

Start the backend:

```bash
npm run dev
```

### Frontend Setup

Open another terminal:

```bash
npm install
```

Create a `.env` file in the repository root:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

Open:

```text
http://localhost:5173
```

## 12. Environment Configuration

- `MONGO_URI` – MongoDB connection string.
- `JWT_SECRET` – Secret used for JWT signing and verification.
- `PORT` – Backend server port.
- `VITE_API_URL` – Backend API base URL.

Never commit `.env` files or database credentials to GitHub.

## 13. Live Deployment

**Frontend – Vercel**

https://shift-flow-app-sepia.vercel.app/

**Backend – Render**

https://shift-assignment-management-system-55qo.onrender.com

**GitHub Repository**

https://github.com/HEMAVARDHAN-09/Shift-Assignment-Management-System-Frontend

## 14. Testing

The following functionalities have been tested:

- Staff registration and login.
- Manager login.
- JWT authentication and role-based authorization.
- Five branch creation and retrieval.
- Twenty department records.
- Branch-based staff registration.
- Branch and department selection during shift creation.
- Shift creation and management.
- Cross-branch shift assignments.
- Centralized assignment storage.
- Overlapping shift prevention.
- Staff dashboard assignment retrieval.
- MongoDB Atlas integration.

A total of 11 assignment documents were verified in the centralized `assignments` collection during cross-branch testing.

## 15. Conclusion

SHIFT FLOW provides a centralized solution for employee shift scheduling across five branches and twenty departments. It combines React, Node.js, Express.js, and MongoDB to provide secure authentication, branch-based staff management, shift scheduling, and reliable assignment validation.

**SHIFT FLOW – Learn. Manage. Schedule.**
