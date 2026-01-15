import React, { useContext, useState, useMemo } from 'react';
import { ProjectContext } from '../context/ProjectContext';

const RemindersList = ({ projectId }) => {
  const { getProjectById, addReminder, deleteReminder } =
    useContext(ProjectContext);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    date: '',
    description: '',
  });
  const [errors, setErrors] = useState({});

  const project = getProjectById(projectId);

  const sortedReminders = useMemo(() => {
    if (!project) return [];
    return [...project.reminders].sort(
      (a, b) => new Date(a.date) - new Date(b.date)
    );
  }, [project]);

  if (!project) return null;

  const isUpcoming = (reminderDate) => {
    const reminder = new Date(reminderDate);
    const today = new Date();
    const daysUntil = Math.ceil((reminder - today) / (1000 * 60 * 60 * 24));
    return daysUntil >= 0 && daysUntil <= 7;
  };

  const isPast = (reminderDate) => {
    return new Date(reminderDate) < new Date();
  };

  const resetForm = () => {
    setFormData({
      date: '',
      description: '',
    });
    setErrors({});
    setShowForm(false);
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.date) {
      newErrors.date = 'Date is required';
    }
    if (!formData.description.trim()) {
      newErrors.description = 'Description is required';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    addReminder(projectId, formData);
    resetForm();
  };

  const handleDelete = (reminderId) => {
    if (window.confirm('Delete this reminder?')) {
      deleteReminder(projectId, reminderId);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    if (date.toDateString() === today.toDateString()) {
      return 'Today';
    } else if (date.toDateString() === tomorrow.toDateString()) {
      return 'Tomorrow';
    }

    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: date.getFullYear() !== today.getFullYear() ? 'numeric' : undefined,
    });
  };

  return (
    <div className="card">
      <div className="card-body">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h6 className="card-title">
            <i className="bi bi-bell me-2"></i>
            Reminders ({project.reminders.length})
          </h6>
          {!showForm && (
            <button
              className="btn btn-sm btn-primary"
              onClick={() => setShowForm(true)}
            >
              <i className="bi bi-plus me-1"></i>
              Add Reminder
            </button>
          )}
        </div>

        {showForm && (
          <div className="bg-light p-3 rounded mb-3">
            <form onSubmit={handleSubmit}>
              <div className="mb-2">
                <label className="form-label small mb-1">Date</label>
                <input
                  type="date"
                  className={`form-control form-control-sm ${
                    errors.date ? 'is-invalid' : ''
                  }`}
                  value={formData.date}
                  onChange={(e) =>
                    setFormData({ ...formData, date: e.target.value })
                  }
                />
                {errors.date && (
                  <div className="invalid-feedback text-danger small">
                    {errors.date}
                  </div>
                )}
              </div>

              <div className="mb-2">
                <label className="form-label small mb-1">Description</label>
                <input
                  type="text"
                  className={`form-control form-control-sm ${
                    errors.description ? 'is-invalid' : ''
                  }`}
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                  placeholder="Enter reminder description"
                />
                {errors.description && (
                  <div className="invalid-feedback text-danger small">
                    {errors.description}
                  </div>
                )}
              </div>

              <div className="d-flex gap-2 mt-3">
                <button type="submit" className="btn btn-sm btn-primary flex-grow-1">
                  Add Reminder
                </button>
                <button
                  type="button"
                  className="btn btn-sm btn-secondary"
                  onClick={resetForm}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {sortedReminders.length > 0 ? (
          <div className="reminder-list">
            {sortedReminders.map((reminder) => (
              <div
                key={reminder.id}
                className={`reminder-item p-3 mb-2 border-start border-4 rounded ${
                  isUpcoming(reminder.date)
                    ? 'bg-warning-light border-warning'
                    : isPast(reminder.date)
                    ? 'bg-light opacity-75'
                    : ''
                }`}
                style={{
                  borderLeftColor: isUpcoming(reminder.date)
                    ? '#ffc107'
                    : isPast(reminder.date)
                    ? '#ccc'
                    : '#0d6efd',
                }}
              >
                <div className="d-flex justify-content-between align-items-start">
                  <div className="flex-grow-1">
                    <div className="d-flex align-items-center gap-2 mb-1">
                      <i className="bi bi-calendar-event"></i>
                      <strong>{formatDate(reminder.date)}</strong>
                      {isUpcoming(reminder.date) && (
                        <span className="badge bg-warning">Upcoming</span>
                      )}
                      {isPast(reminder.date) && (
                        <span className="badge bg-secondary">Past</span>
                      )}
                    </div>
                    <p className="mb-0 text-muted">{reminder.description}</p>
                  </div>
                  <button
                    className="btn btn-sm btn-light text-danger"
                    onClick={() => handleDelete(reminder.id)}
                    title="Delete"
                  >
                    <i className="bi bi-trash"></i>
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-4 text-muted">
            <i style={{ fontSize: '2rem' }}></i>
            <p className="mt-2 mb-0">No reminders set.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default RemindersList;
