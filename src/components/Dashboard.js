import React, { useContext, useState, useMemo } from 'react';
import { ProjectContext } from '../context/ProjectContext';
import ProjectCard from './ProjectCard';
import CreateProjectModal from './CreateProjectModal';
import './Dashboard.css';

const Dashboard = ({ onSelectProject }) => {
  const { projects, getCompletionPercentage } = useContext(ProjectContext);
  const [showModal, setShowModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('name');
  const [filterStatus, setFilterStatus] = useState('All');
  const [filterPriority, setFilterPriority] = useState('All');

  const filteredAndSortedProjects = useMemo(() => {
    let filtered = projects.filter((project) => {
      const matchesSearch = project.name
        .toLowerCase()
        .includes(searchTerm.toLowerCase());
      const matchesStatus =
        filterStatus === 'All' || project.status === filterStatus;
      const matchesPriority =
        filterPriority === 'All' || project.priority === filterPriority;
      return matchesSearch && matchesStatus && matchesPriority;
    });

    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'name':
          return a.name.localeCompare(b.name);
        case 'dueDate':
          return new Date(a.endDate) - new Date(b.endDate);
        case 'priority':
          const priorityOrder = { High: 1, Medium: 2, Low: 3 };
          return priorityOrder[a.priority] - priorityOrder[b.priority];
        case 'completion':
          return (
            getCompletionPercentage(b.id) - getCompletionPercentage(a.id)
          );
        default:
          return 0;
      }
    });

    return filtered;
  }, [projects, searchTerm, sortBy, filterStatus, filterPriority, getCompletionPercentage]);

  const stats = {
    total: projects.length,
    active: projects.filter((p) => p.status === 'In Progress').length,
    completed: projects.filter((p) => p.status === 'Completed').length,
    tasks: projects.reduce((sum, p) => sum + p.tasks.length, 0),
  };

  return (
    <div className="dashboard">
      <div className="dashboard-header mb-4">
        <div className="d-flex justify-content-between align-items-center flex-wrap gap-3">
          <div>
            <h1 className="mb-2">Project Management Dashboard</h1>
            <p className="text-muted mb-0">
              Manage and track all your projects in one place
            </p>
          </div>
          <button
            className="btn btn-primary btn-lg"
            onClick={() => setShowModal(true)}
          >
            <i className="bi bi-plus-circle me-2"></i>
            New Project
          </button>
        </div>
      </div>

      <div className="row mb-4 g-3">
        <div className="col-md-3 col-sm-6">
          <div className="stat-card" >
            <div className="stat-icon" style={{ backgroundColor: '#e7f3ff' }}>
              <i className="bi bi-folder" style={{ color: '#0d6efd' }}></i>
            </div>
            <div className="stat-content">
              <div className="stat-value">{stats.total}</div>
              <div className="stat-label">Total Projects</div>
            </div>
          </div>
        </div>
        <div className="col-md-3 col-sm-6">
          <div className="stat-card">
            <div className="stat-icon" style={{ backgroundColor: '#fff3cd' }}>
              <i
                className="bi bi-play-circle"
                style={{ color: '#ffc107' }}
              ></i>
            </div>
            <div className="stat-content">
              <div className="stat-value">{stats.active}</div>
              <div className="stat-label">In Progress</div>
            </div>
          </div>
        </div>
        <div className="col-md-3 col-sm-6">
          <div className="stat-card">
            <div className="stat-icon" style={{ backgroundColor: '#d1e7dd' }}>
              <i
                className="bi bi-check-circle"
                style={{ color: '#198754' }}
              ></i>
            </div>
            <div className="stat-content">
              <div className="stat-value">{stats.completed}</div>
              <div className="stat-label">Completed</div>
            </div>
          </div>
        </div>
        <div className="col-md-3 col-sm-6">
          <div className="stat-card">
            <div className="stat-icon" style={{ backgroundColor: '#f8d7da' }}>
              <i
                className="bi bi-list-check"
                style={{ color: '#dc3545' }}
              ></i>
            </div>
            <div className="stat-content">
              <div className="stat-value">{stats.tasks}</div>
              <div className="stat-label">Total Tasks</div>
            </div>
          </div>
        </div>
      </div>

      <div className="row mb-4 g-3">
        <div className="col-md-4">
          <input
            type="text"
            className="form-control"
            placeholder="Search projects..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="col-md-2">
          <select
            className="form-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="name">Sort by Name</option>
            <option value="dueDate">Sort by Due Date</option>
            <option value="priority">Sort by Priority</option>
            <option value="completion">Sort by Completion</option>
          </select>
        </div>
        <div className="col-md-2">
          <select
            className="form-select"
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
          >
            <option value="All">All Status</option>
            <option value="Planned">Planned</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
            <option value="On Hold">On Hold</option>
          </select>
        </div>
        <div className="col-md-2">
          <select
            className="form-select"
            value={filterPriority}
            onChange={(e) => setFilterPriority(e.target.value)}
          >
            <option value="All">All Priority</option>
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          </select>
        </div>
        <div className="col-md-2">
          <button
            className="btn btn-outline-secondary w-100"
            onClick={() => {
              setSearchTerm('');
              setSortBy('name');
              setFilterStatus('All');
              setFilterPriority('All');
            }}
          >
            Reset
          </button>
        </div>
      </div>

      <div className="projects-container">
        {filteredAndSortedProjects.length > 0 ? (
          <div className="row g-4">
            {filteredAndSortedProjects.map((project) => (
              <div key={project.id} className="col-lg-6 col-xl-4">
                <ProjectCard
                  project={project}
                  completion={getCompletionPercentage(project.id)}
                  onSelect={() => onSelectProject(project.id)}
                />
              </div>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <h3>No Projects Found</h3>
            <p>
              {searchTerm || filterStatus !== 'All' || filterPriority !== 'All'
                ? 'Try adjusting your filters'
                : 'Create your first project to get started'}
            </p>
            {searchTerm === '' &&
              filterStatus === 'All' &&
              filterPriority === 'All' && (
                <button
                  className="btn btn-primary mt-3"
                  onClick={() => setShowModal(true)}
                >
                  Create Project
                </button>
              )}
          </div>
        )}
      </div>

      <CreateProjectModal
        show={showModal}
        onHide={() => setShowModal(false)}
        onClose={() => setShowModal(false)}
      />
    </div>
  );
};

export default Dashboard;
