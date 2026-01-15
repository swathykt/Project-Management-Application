# Project Management System

This is a react application with dashboard, project creation, task management, and reminder tracking. The application is responsive and has dark/light mode interface.

## Features

Dashboard
-Quick Stats showing total, in-progress, and completed projects

- Project Overview Cards with:
  - Project name, description, and status
  - Completion percentage with progress bars
  - Task statistics
  - Team member avatars
  - Status and priority indicators
  - Due dates and days remaining

Search & Filter
- Search projects by name
- Filter by status (Planned, In Progress, Completed, On Hold)
- Filter by priority (Low, Medium, High)
- Sort by name, due date, priority, or completion percentage
- One-click reset filters

Create & Edit Projects
- Form-based project creation with validation
- Fields: Name, description, dates, manager, assignees, status, priority
- Real-time form validation
- Edit existing projects with all details
- Required field validation and date range checking

Project Details
- Summary Card: Status, priority, dates, manager info, completion percentage
- Team Members: Display all assignees with avatars
- Task Management: Add, edit, delete tasks with status tracking
- Reminders: Create date-based reminders with visual indicators

Dark Mode
- Toggle dark/light mode with navbar button
- Persistent theme preference saved to localStorage
- Smooth transitions between themes

## Data Persistence
- All projects, tasks, and reminders saved to localStorage
- Automatic data persistence across sessions

## Tech Stack
- React 19.2.3 - UI framework
- Bootstrap 5.3.8 - Responsive styling
- Context API - State management
- localStorage - Data persistence
- Bootstrap Icons - Icon library

## Getting Started

### Prerequisites
- Node.js (v14+)
- npm or yarn

### Installation

1. Clone the repository
git clone <repository-url>
cd project-management-app
```

2. Install dependencies
npm install
```

3. Start the development server
npm start

The app will open at [http://localhost:3000](http://localhost:3000)

## Scripts

### `npm start`
Runs the app in development mode. Open http://localhost:3000 to view it in the browser. The page reloads when you make changes.

### `npm test`
Launches the test runner in interactive watch mode.

### `npm run build`
Builds the app for production to the `build` folder. 
