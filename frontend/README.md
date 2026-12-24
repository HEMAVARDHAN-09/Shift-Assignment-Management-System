
# SHIFT FLOW – Frontend

The frontend of SHIFT FLOW is built using React.js and Vite. It provides separate dashboards for managers and staff members to manage and view shift assignments across five branches.

## Technology Stack

- React.js
- JavaScript
- Vite
- CSS
- React Router DOM
- Axios

## Features

### Authentication
- Staff registration and login.
- Manager login.
- JWT-based authentication.
- Role-based navigation.

### Staff Dashboard
- View assigned shifts.
- View shift dates and timings.
- Access personal assignment information.

### Manager Dashboard
- View registered staff members.
- Create, edit, and delete shifts.
- Assign shifts to staff members.
- View all assignments.

### Branch and Department Management
- Five branches: Chennai, Bangalore, Hyderabad, Mumbai, and Delhi.
- Four departments per branch: IT, HR, Operations, and Sales.
- Dynamic department dropdown based on the selected branch.
- Staff registration with branch and department selection.
- Branch-based shift creation and assignment.

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Create a `.env` file inside the frontend folder:

```env
VITE_API_URL=http://localhost:5000/api
```

### 3. Start Development Server

```bash
npm run dev
```

Open the local URL displayed by Vite, usually:

```text
http://localhost:5173
```

## Production Deployment

**Live Application:**

https://shift-flow-app-sepia.vercel.app/

**Backend API:**

https://shift-assignment-management-system-55qo.onrender.com

## Project Structure

```text
frontend/
│
├── public/
├── src/
│   ├── api/
│   ├── components/
│   ├── context/
│   ├── pages/
│   ├── App.jsx
│   └── main.jsx
│
├── package.json
├── index.html
└── README.md
```

## Backend Repository

https://github.com/HEMAVARDHAN-09/-Shift-Assignment-Management-System-Backend   

---

**SHIFT FLOW – Learn. Manage. Schedule.**
