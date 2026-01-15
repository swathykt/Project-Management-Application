import React, { useContext, useState, useEffect } from 'react';
import { ProjectContext } from '../context/ProjectContext';

const TEAM_MEMBERS = [
  { id: 1, name: 'Abhijith K' },
  { id: 2, name: 'Bhindya' },
  { id: 3, name: 'Devi' },
  { id: 4, name: 'Frank' },
  { id: 5, name: 'George Thomas' }
];

const EditProjectModal = ({ show, projectId, onHide, onClose }) => {
  const { getProjectById, updateProject } = useContext(ProjectContext);
  const project = getProjectById(projectId);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    startDate: '',
    endDate: '',
    manager: '',
    status: 'Planned',
    priority: 'Medium',
    assignees: [],
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (project && show) {
      setFormData({
        name: project.name,
        description: project.description,
        startDate: project.startDate,
        endDate: project.endDate,
        manager: project.manager,
        status: project.status,
        priority: project.priority,
        assignees: project.assignees.map((a) => a.id),
      });
      setSubmitted(false);
    }
  }, [project, show]);

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Project name is required';
    }

    if (!formData.startDate) {
      newErrors.startDate = 'Start date is required';
    }

    if (!formData.endDate) {
      newErrors.endDate = 'End date is required';
    }

    if (formData.startDate && formData.endDate) {
      if (new Date(formData.endDate) <= new Date(formData.startDate)) {
        newErrors.endDate = 'End date must be after start date';
      }
    }

    if (formData.assignees.length === 0) {
      newErrors.assignees = 'At least one assignee is required';
    }

    if (!formData.manager) {
      newErrors.manager = 'Project manager is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);

    if (validateForm()) {
      updateProject(projectId, {
        name: formData.name,
        description: formData.description,
        startDate: formData.startDate,
        endDate: formData.endDate,
        manager: formData.manager,
        status: formData.status,
        priority: formData.priority,
        assignees: formData.assignees.map((id) => {
          const member = TEAM_MEMBERS.find((m) => m.id === parseInt(id));
          return {
            id: member.id,
            name: member.name,
            avatar: member.name
              .split(' ')
              .map((n) => n[0])
              .join(''),
          };
        }),
      });
      handleClose();
    }
  };

  const handleClose = () => {
    setErrors({});
    setSubmitted(false);
    onClose();
  };

  const handleAssigneeChange = (memberId) => {
    const updatedAssignees = formData.assignees.includes(memberId)
      ? formData.assignees.filter((id) => id !== memberId)
      : [...formData.assignees, memberId];
    setFormData({ ...formData, assignees: updatedAssignees });
  };

  if (!project) return null;

  return (
    <div
      className={`modal fade ${show ? 'show' : ''}`}
      style={{ display: show ? 'block' : 'none' }}
      tabIndex="-1"
    >
      <div className="modal-dialog modal-lg modal-dialog-centered">
        <div className="modal-content">
          <div className="modal-header border-bottom">
            <h5 className="modal-title">Edit Project</h5>
            <button
              type="button"
              className="btn-close"
              onClick={handleClose}
            ></button>
          </div>

          <div className="modal-body">
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">
                  Project Name <span className="text-danger">*</span>
                </label>
                <input
                  type="text"
                  className={`form-control ${
                    submitted && errors.name ? 'is-invalid' : ''
                  }`}
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                />
                {submitted && errors.name && (
                  <div className="invalid-feedback">{errors.name}</div>
                )}
              </div>

              <div className="mb-3">
                <label className="form-label">Description</label>
                <textarea
                  className="form-control"
                  rows="3"
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                ></textarea>
              </div>


              <div className="row">
                <div className="col-md-6 mb-3">
                  <label className="form-label">
                    Start Date <span className="text-danger">*</span>
                  </label>
                  <input
                    type="date"
                    className={`form-control ${
                      submitted && errors.startDate ? 'is-invalid' : ''
                    }`}
                    value={formData.startDate}
                    onChange={(e) =>
                      setFormData({ ...formData, startDate: e.target.value })
                    }
                  />
                  {submitted && errors.startDate && (
                    <div className="invalid-feedback">{errors.startDate}</div>
                  )}
                </div>
                <div className="col-md-6 mb-3">
                  <label className="form-label">
                    End Date (Due Date) <span className="text-danger">*</span>
                  </label>
                  <input
                    type="date"
                    className={`form-control ${
                      submitted && errors.endDate ? 'is-invalid' : ''
                    }`}
                    value={formData.endDate}
                    onChange={(e) =>
                      setFormData({ ...formData, endDate: e.target.value })
                    }
                  />
                  {submitted && errors.endDate && (
                    <div className="invalid-feedback">{errors.endDate}</div>
                  )}
                </div>
              </div>

              <div className="row">
                <div className="col-md-6 mb-3">
                  <label className="form-label">
                    Project Manager <span className="text-danger">*</span>
                  </label>
                  <select
                    className={`form-select ${
                      submitted && errors.manager ? 'is-invalid' : ''
                    }`}
                    value={formData.manager}
                    onChange={(e) =>
                      setFormData({ ...formData, manager: e.target.value })
                    }
                  >
                    <option value="">Select manager</option>
                    {TEAM_MEMBERS.map((member) => (
                      <option key={member.id} value={member.name}>
                        {member.name}
                      </option>
                    ))}
                  </select>
                  {submitted && errors.manager && (
                    <div className="invalid-feedback">{errors.manager}</div>
                  )}
                </div>
                <div className="col-md-6 mb-3">
                  <label className="form-label">Status</label>
                  <select
                    className="form-select"
                    value={formData.status}
                    onChange={(e) =>
                      setFormData({ ...formData, status: e.target.value })
                    }
                  >
                    <option value="Planned">Planned</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Completed">Completed</option>
                    <option value="On Hold">On Hold</option>
                  </select>
                </div>
              </div>

              <div className="mb-3">
                <label className="form-label">Priority</label>
                <select
                  className="form-select"
                  value={formData.priority}
                  onChange={(e) =>
                    setFormData({ ...formData, priority: e.target.value })
                  }
                >
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                </select>
              </div>

              <div className="mb-3">
                <label className="form-label">
                  Assignees <span className="text-danger">*</span>
                </label>
                <div
                  className={`assignee-list border rounded p-3 ${
                    submitted && errors.assignees ? 'border-danger' : ''
                  }`}
                  style={{ maxHeight: '200px', overflowY: 'auto' }}
                >
                  {TEAM_MEMBERS.map((member) => (
                    <div key={member.id} className="form-check">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        id={`edit-assignee-${member.id}`}
                        checked={formData.assignees.includes(member.id)}
                        onChange={() => handleAssigneeChange(member.id)}
                      />
                      <label
                        className="form-check-label"
                        htmlFor={`edit-assignee-${member.id}`}
                      >
                        {member.name}
                      </label>
                    </div>
                  ))}
                </div>
                {submitted && errors.assignees && (
                  <div className="text-danger small mt-2">{errors.assignees}</div>
                )}
              </div>

              <div className="d-flex gap-2 mt-4">
                <button type="submit" className="btn btn-primary flex-grow-1">
                  Update Project
                </button>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={handleClose}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditProjectModal;
