# SHIFT FLOW – Frontend

A React-based frontend for the **Shift Assignment Management System**, designed to help staff view their assigned shifts and managers manage shift scheduling and assignments.

## 1. Overview

SHIFT FLOW provides a user-friendly interface for managing employee work shifts. It communicates with the backend REST API to authenticate users, retrieve shift information, and manage assignments.

## 2. Technology Stack

- **React.js** – Frontend library
- **Vite** – Development and build tool
- **JavaScript** – Application programming
- **React Router DOM** – Client-side routing
- **Axios** – API communication
- **CSS** – Styling and layout

## 3. Features

### Authentication
- User registration and login.
- JWT-based authentication.
- Role-based access for STAFF and MANAGER.
- Protected frontend routes.

### Staff Dashboard
- View assigned shifts.
- Access personal shift information.

### Manager Dashboard
- View staff members.
- Create and manage shifts.
- Assign shifts to staff members.
- View shift assignments.

## 4. Project Structure

```text
frontend/
│
├── public/
├── src/
│   ├── api/
│   │   └── axios.js
│   │
│   ├── components/
│   ├── context/
│   │   └── AuthContext.jsx
│   │
│   ├── pages/
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   ├── StaffDashboard.jsx
│   │   ├── ManagerDashboard.jsx
│   │   ├── ShiftManagement.jsx
│   │   └── AssignmentManagement.jsx
│   │
│   ├── App.jsx
│   └── main.jsx
│
├── .env
├── .gitignore
├── index.html
├── package.json
└── vite.config.js
```

## 5. Installation and Setup

### Prerequisites
- Node.js
- npm
- Backend API running or deployed

### Step 1: Navigate to the frontend directory

```bash
cd frontend
```

### Step 2: Install dependencies

```bash
npm install
```

### Step 3: Configure environment variables

Create a `.env` file inside the frontend directory:

```env
VITE_API_URL=http://localhost:5000/api
```

For production, the deployed backend API URL is:

```env
VITE_API_URL=https://shift-assignment-management-system-55qo.onrender.com/api
```

### Step 4: Start the development server

```bash
npm run dev
```

Open the local URL displayed in the terminal, usually:

```text
http://localhost:5173
```

## 6. Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Build production files |
| `npm run preview` | Preview production build |

## 7. Backend Integration

The frontend communicates with the backend using Axios.

- API requests are sent to the configured backend URL.
- JWT tokens are stored in local storage.
- Authentication tokens are attached to API requests.
- Backend responses are used to display staff, shifts, and assignments.

## 8. Live Deployment

**Frontend Application:**  
https://shift-flow-app-sepia.vercel.app/

**Backend API:**  
https://shift-assignment-management-system-55qo.onrender.com

The frontend is deployed using Vercel.

## 9. Related Repository

**GitHub Repository:**  
https://github.com/HEMAVARDHAN-09/Shift-Assignment-Management-System

---

**SHIFT FLOW – Learn. Manage. Schedule.**