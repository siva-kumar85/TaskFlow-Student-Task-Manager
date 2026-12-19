# TaskFlow – Student Task Manager

TaskFlow is a MERN stack web application designed to help students organize and manage their academic tasks efficiently.

## Features

- Create new tasks
- View all tasks
- Update task status
- Delete tasks
- Search tasks
- Filter tasks by status
- Dashboard with task statistics
- MongoDB database persistence
- Responsive user interface

## Tech Stack

- React
- Vite
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- Axios
- CSS

## Project Structure

```text
TaskFlow-Student-Task-Manager/
├── backend/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/siva-kumar85/TaskFlow-Student-Task-Manager.git
cd TaskFlow-Student-Task-Manager
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
MONGO_URI=your_mongodb_connection_string
PORT=5000
```

Start the backend server:

```bash
npm run dev
```

### 3. Frontend Setup

Open a new terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed by Vite in your browser.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/tasks | Get all tasks |
| POST | /api/tasks | Create a task |
| PUT | /api/tasks/:id | Update a task |
| DELETE | /api/tasks/:id | Delete a task |

## AI-Assisted Development

CodeZero AI IDE was used during the development process to assist with code review, debugging, and improving code quality.

### CodeZero Activities

1. Reviewed the project structure and identified potential issues.
2. Diagnosed and fixed frontend ESLint issues with AI assistance.
3. Reviewed code suggestions and checked the project functionality during development.

AI-generated suggestions were reviewed as part of the development process.

## Project Purpose

TaskFlow was developed as a student task management application for a MERN stack software development assessment.

## GitHub Repository

https://github.com/s
