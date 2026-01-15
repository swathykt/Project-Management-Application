import React, { useContext, useState } from 'react';
import { ProjectContext } from '../context/ProjectContext';
import TasksList from './TasksList';
import RemindersList from './RemindersList';
import EditProjectModal from './EditProjectModal';

const ProjectDetails = ({ projectId, onBack }) => {
  const { getProjectById, getCompletionPercentage, deleteProject } =
    useContext(ProjectContext);
  const [showEditModal, setShowEditModal] = useState(false);
  const project = getProjectById(projectId);

  if (!project) {
    return (
      <div className="alert alert-danger" role="alert">
        Project not found
      </div>
    );
  }

  const completion = getCompletionPercentage(projectId);

  const getStatusColor = (status) => {
    switch (status) {
      case 'Completed':
        return 'success';
      case 'In Progress':
        return 'info';
      case 'Planned':
        return 'secondary';
      case 'On Hold':
        return 'warning';
      default:
        return 'secondary';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'High':
        return 'danger';
      case 'Medium':
        return 'warning';
      case 'Low':
        return 'success';
      default:
        return 'secondary';
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this project?')) {
      deleteProject(projectId);
      onBack();
    }
  };

  return (
    <div className="project-details">
      <div className="d-flex justify-content-between align-items-start mb-4">
        <div className="flex-grow-1">
          <button
            className="btn btn-link text-muted mb-3"
            onClick={onBack}
            style={{ textDecoration: 'none' }}
          >
            <i className="bi bi-arrow-left me-2"></i>
            Back to Projects
          </button>
          <h1 className="mb-2">{project.name}</h1>
          <p className="text-muted">{project.description}</p>
        </div>
        <div className="d-flex gap-2">
          <button
            className="btn btn-outline-primary"
            onClick={() => setShowEditModal(true)}
          >
            <i className="bi bi-pencil me-2"></i>
            Edit
          </button>
          <button className="btn btn-outline-danger" onClick={handleDelete}>
            <i className="bi bi-trash me-2"></i>
            Delete
          </button>
        </div>
      </div>

      <div className="row g-4">
        <div className="col-lg-4">
          <div className="card mb-4">
            <div className="card-body">
              <h6 className="card-title mb-3">
                <i className="bi bi-info-circle me-2"></i>
                Project Summary
              </h6>

              <div className="mb-3">
                <small className="text-muted d-block mb-2">Status</small>
                <span className={`badge bg-${getStatusColor(project.status)}`}>
                  {project.status}
                </span>
              </div>

              <div className="mb-3">
                <small className="text-muted d-block mb-2">Priority</small>
                <span
                  className={`badge bg-${getPriorityColor(project.priority)}`}
                >
                  {project.priority}
                </span>
              </div>

              <div className="mb-3">
                <small className="text-muted d-block">Start Date</small>
                <div>{formatDate(project.startDate)}</div>
              </div>

              <div className="mb-3">
                <small className="text-muted d-block">End Date</small>
                <div>{formatDate(project.endDate)}</div>
              </div>

              <div className="mb-3">
                <small className="text-muted d-block mb-2">Project Manager</small>
                <div className="d-flex align-items-center gap-2">
                  <div
                    className="rounded-circle d-flex align-items-center justify-content-center"
                    style={{
                      width: '32px',
                      height: '32px',
                      backgroundColor: '#e9ecef',
                      fontSize: '12px',
                      fontWeight: 'bold',
                    }}
                  >
                    {project.manager
                      .split(' ')
                      .map((n) => n[0])
                      .join('')}
                  </div>
                  <span>{project.manager}</span>
                </div>
              </div>

              <div className="mb-3 pt-3 border-top">
                <small className="text-muted d-block mb-2">Completion</small>
                <div className="d-flex justify-content-between align-items-center mb-2">
                  <strong>{completion}%</strong>
                </div>
                <div className="progress" style={{ height: '8px' }}>
                  <div
                    className="progress-bar bg-success"
                    role="progressbar"
                    style={{ width: `${completion}%` }}
                    aria-valuenow={completion}
                    aria-valuemin="0"
                    aria-valuemax="100"
                  ></div>
                </div>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="card-body">
              <h6 className="card-title mb-3">
                <i className="bi bi-people me-2"></i>
                Team Members ({project.assignees.length})
              </h6>
              <div className="space-y-2">
                {project.assignees.map((assignee) => (
                  <div key={assignee.id} className="d-flex align-items-center gap-2 mb-2">
                    <div
                      className="rounded-circle d-flex align-items-center justify-content-center flex-shrink-0"
                      style={{
                        width: '32px',
                        height: '32px',
                        backgroundColor: '#007bff',
                        color: 'white',
                        fontSize: '12px',
                        fontWeight: 'bold',
                      }}
                    >
                      {assignee.avatar}
                    </div>
                    <span>{assignee.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="col-lg-8">
          <TasksList projectId={projectId} />
          <RemindersList projectId={projectId} />
        </div>
      </div>

      <EditProjectModal
        show={showEditModal}
        projectId={projectId}
        onHide={() => setShowEditModal(false)}
        onClose={() => setShowEditModal(false)}
      />
    </div>
  );
};

export default ProjectDetails;
