import React from 'react';

const ProjectCard = ({ project, completion, onSelect }) => {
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
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const isOverdue = new Date(project.endDate) < new Date();
  const daysRemaining = Math.ceil(
    (new Date(project.endDate) - new Date()) / (1000 * 60 * 60 * 24)
  );

  return (
    <div
      className="card project-card h-100 cursor-pointer hover-lift"
      onClick={onSelect}
      style={{ cursor: 'pointer' }}
    >
      <div className="card-body">
        <div className="d-flex justify-content-between align-items-start mb-3">
          <div className="flex-grow-1">
            <h5 className="card-title mb-2">{project.name}</h5>
            <p className="card-text text-muted small mb-0">
              {project.description}
            </p>
          </div>
          <span
            className={`badge bg-${getPriorityColor(project.priority)}`}
          >
            {project.priority}
          </span>
        </div>

        <div className="mb-3">
          <span className={`badge bg-${getStatusColor(project.status)}`}>
            {project.status}
          </span>
        </div>

        <div className="mb-3">
          <div className="d-flex justify-content-between align-items-center mb-2">
            <small className="text-muted">Progress</small>
            <small className="fw-bold">{completion}%</small>
          </div>
          <div className="progress" style={{ height: '6px' }}>
            <div
              className="progress-bar"
              role="progressbar"
              style={{ width: `${completion}%` }}
              aria-valuenow={completion}
              aria-valuemin="0"
              aria-valuemax="100"
            ></div>
          </div>
        </div>

        <div className="row text-center mb-3 border-top border-bottom py-2">
          <div className="col-6">
            <div className="small">
              <div className="fw-bold text-primary">{project.tasks.length}</div>
              <div className="text-muted">Tasks</div>
            </div>
          </div>
          <div className="col-6">
            <div className="small">
              <div className="fw-bold text-success">
                {project.tasks.filter((t) => t.status === 'Done').length}
              </div>
              <div className="text-muted">Completed</div>
            </div>
          </div>
        </div>

        <div className="mb-3">
          <small className="text-muted d-block mb-2">Assignees</small>
          <div className="avatar-group">
            {project.assignees.slice(0, 3).map((assignee) => (
              <div
                key={assignee.id}
                className="avatar-item"
                title={assignee.name}
              >
                {assignee.avatar}
              </div>
            ))}
            {project.assignees.length > 3 && (
              <div className="avatar-item">
                +{project.assignees.length - 3}
              </div>
            )}
          </div>
        </div>

        <div className="small text-muted">
          <div className="mb-2">
            <i className="bi bi-calendar-event me-2"></i>
            Due: {formatDate(project.endDate)}
          </div>
          {isOverdue ? (
            <div className="text-danger fw-bold">
              <i className="bi bi-exclamation-triangle me-2"></i>
              Overdue
            </div>
          ) : daysRemaining >= 0 ? (
            <div className="text-info">
              <i className="bi bi-hourglass-split me-2"></i>
              {daysRemaining} days left
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
