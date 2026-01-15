# Project Management System

A modern React-based Project Management System with Dashboard, Project Creation, Task Management, and Reminder Tracking.

## Features

### 1. 📊 Dashboard View
- **Project Overview Cards** displaying:
  - Project name (clickable)
  - Project description
  - Completion percentage with progress bar
  - Task statistics
  - Team member avatars (3+ with count)
  - Status and Priority badges
  - Due date and days remaining
  
- **Quick Stats Cards** showing:
  - Total Projects
  - In Progress Projects
  - Completed Projects
  - Total Tasks

### 2. 🔍 Search & Filter
- Search projects by name
- Filter by status (Planned, In Progress, Completed, On Hold)
- Filter by priority (Low, Medium, High)
- Sort by:
  - Project Name
  - Due Date
  - Priority
  - Completion Percentage
- Reset filters with one click

### 3. ➕ Create Project
Form-based project creation with:
- **Fields:**
  - Project Name (required)
  - Description
  - Start Date (required)
  - End Date/Due Date (required)
  - Project Manager (required, dropdown)
  - Assignees (required, multi-select - minimum 1)
  - Status (Planned, In Progress, Completed)
  - Priority (Low, Medium, High)

- **Validation:**
  - All required fields validation
  - End date must be after start date
  - At least one assignee required

### 4. 📝 Project Details
Comprehensive project view with sections:

#### Project Summary
- Project name & description
- Status and priority badges
- Start and end dates
- Project manager information
- Completion percentage with progress bar

#### Team Members
- Display all assigned team members
- Avatar with initials
- Names list

#### Tasks Management
- Add new tasks with:
  - Task name (required)
  - Description
  - Assigned team member (required)
  - Status (Todo, In Progress, Done)
- Edit existing tasks
- Delete tasks
- Automatic completion percentage calculation
- Status badges for visual identification
- Empty state message

#### Reminders
- Add multiple reminders with:
  - Date (required)
  - Description (required)
- Delete reminders
- Sorted by upcoming date
- Visual indicators for:
  - Upcoming reminders (next 7 days) - highlighted
  - Past reminders - grayed out
  - Formatted dates (Today, Tomorrow, etc.)
- Empty state message

### 5. ✏️ Edit Project
Edit any project with all creation fields plus:
- Update all project details
- Change team member assignments
- Modify status and priority
- Update dates
- Manage reminders (add/remove)

### 6. 🗑️ Delete Project
- Delete projects with confirmation dialog
- Removes all associated data

### 7. 💾 Data Persistence
- **Local Storage Integration:**
  - All projects saved automatically
  - Data persists across browser sessions
  - Demo projects loaded on first visit
  - Dark mode preference saved

### 8. 🌙 Dark Mode
- Toggle dark/light theme
- Settings persisted in local storage
- Smooth transitions between themes
- Fully styled for dark mode

### 9. 📱 Responsive Design
- Mobile-first approach
- Responsive grid layouts
- Mobile-optimized navigation
- Touch-friendly buttons and inputs
- Tablet and desktop layouts

## Component Structure

```
src/
├── components/
│   ├── Dashboard.js           # Main dashboard view
│   ├── Dashboard.css          # Dashboard styling
│   ├── ProjectCard.js         # Project card component
│   ├── ProjectDetails.js      # Project detail view
│   ├── CreateProjectModal.js  # Create project form modal
│   ├── EditProjectModal.js    # Edit project form modal
│   ├── TasksList.js           # Tasks management component
│   ├── RemindersList.js       # Reminders management component
│   ├── Navbar.js              # Top navigation bar
│   └── Navbar.css             # Navbar styling
├── context/
│   └── ProjectContext.js      # Global state management
├── App.js                      # Main app component
├── App.css                     # App styling
├── index.js                    # React entry point
└── index.css                   # Global styles
```

## State Management

Using React Context API for global state:
- **ProjectContext** provides:
  - Projects array
  - CRUD operations (Create, Read, Update, Delete)
  - Task management
  - Reminder management
  - Dark mode toggle
  - Completion percentage calculation
  - Local storage persistence

## Demo Data

The application includes 4 demo projects:
1. **Website Redesign** - In Progress, High Priority
2. **Mobile App Launch** - Planned, Medium Priority
3. **Data Migration** - Completed, High Priority
4. **Marketing Campaign** - On Hold, Medium Priority

Each with sample tasks, reminders, and team members.

## UI/UX Highlights

### Design Principles
- Clean, modern interface
- Consistent spacing and typography
- Meaningful icons from Bootstrap Icons
- Color-coded status and priority
- Smooth transitions and hover effects

### Visual Feedback
- Progress bars for completion tracking
- Badge colors for status/priority
- Hover effects on interactive elements
- Loading states for better UX
- Empty state messages with guidance
- Confirmation dialogs for destructive actions

### Accessibility
- Semantic HTML
- ARIA labels where needed
- Keyboard navigation support
- Clear color contrast
- Readable font sizes

## Technologies Used

- **React 19.2** - UI library
- **Bootstrap 5.3** - CSS framework
- **Bootstrap Icons** - Icon library
- **CSS3** - Styling
- **Local Storage API** - Data persistence

## Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Available Scripts

- `npm start` - Run development server
- `npm build` - Build for production
- `npm test` - Run tests
- `npm eject` - Eject configuration (one-way operation)

## Features Summary

✅ Dashboard with projects list
✅ Project statistics and overview
✅ Create projects with validation
✅ Edit projects
✅ Delete projects
✅ Task management (add, edit, delete)
✅ Automatic completion calculation
✅ Reminder management
✅ Team member assignment
✅ Search and filter projects
✅ Sort projects by multiple criteria
✅ Dark mode support
✅ Local storage persistence
✅ Responsive design
✅ Modern UI/UX
✅ Semantic HTML
✅ Bootstrap Icons integration

## Future Enhancements

- Unit tests for components
- Drag & drop task ordering
- File attachments support
- Project templates
- Team management
- Notifications
- Export/Import projects
- Comments on tasks
- Project timeline view
- Resource allocation

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is available for use and modification.
