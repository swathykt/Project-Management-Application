import React, { useContext, useState } from 'react';
import { ProjectContext } from '../context/ProjectContext';

const TasksList = ({ projectId }) => {
  const { getProjectById, addTask, updateTask, deleteTask, reorderTasks } =
    useContext(ProjectContext);
  const [showForm, setShowForm] = useState(false);
  const [editingTaskId, setEditingTaskId] = useState(null);
  const [draggedTaskId, setDraggedTaskId] = useState(null);
  const [dragOverIndex, setDragOverIndex] = useState(null);
  const [sourceIndex, setSourceIndex] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    assignedTo: '',
    status: 'Todo',
  });
  const [errors, setErrors] = useState({});

  const project = getProjectById(projectId);
  if (!project) return null;

  const resetForm = () => {
    setFormData({
      name: '',
      description: '',
      assignedTo: '',
      status: 'Todo',
    });
    setErrors({});
    setShowForm(false);
    setEditingTaskId(null);
  };

  const handleDragStart = (e, taskId, index) => {
    setDraggedTaskId(taskId);
    setSourceIndex(index);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e, index) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    setDragOverIndex(index);
  };

  const handleDragLeave = () => {
    setDragOverIndex(null);
  };

  const handleDrop = (e, destinationIndex) => {
    e.preventDefault();
    if (sourceIndex !== null && sourceIndex !== destinationIndex) {
      reorderTasks(projectId, sourceIndex, destinationIndex);
    }
    setDraggedTaskId(null);
    setDragOverIndex(null);
    setSourceIndex(null);
  };

  const handleDragEnd = () => {
    setDraggedTaskId(null);
    setDragOverIndex(null);
    setSourceIndex(null);
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) {
      newErrors.name = 'Task name is required';
    }
    if (!formData.assignedTo) {
      newErrors.assignedTo = 'Assignee is required';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    if (editingTaskId) {
      updateTask(projectId, editingTaskId, formData);
    } else {
      addTask(projectId, formData);
    }
    resetForm();
  };

  const handleEdit = (task) => {
    setFormData({
      name: task.name,
      description: task.description,
      assignedTo: task.assignedTo,
      status: task.status,
    });
    setEditingTaskId(task.id);
    setShowForm(true);
  };

  const handleDelete = (taskId) => {
    if (window.confirm('Delete this task?')) {
      deleteTask(projectId, taskId);
    }
  };

  const getStatusBadgeClass = (status) => {
    switch (status) {
      case 'Done':
        return 'bg-success';
      case 'In Progress':
        return 'bg-info';
      case 'Todo':
        return 'bg-secondary';
      default:
        return 'bg-secondary';
    }
  };

  return (
    <div className="card mb-4">
      <div className="card-body">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h6 className="card-title">
            <i className="bi bi-list-check me-2"></i>
            Tasks ({project.tasks.length})
          </h6>
          {!showForm && (
            <button
              className="btn btn-sm btn-primary"
              onClick={() => setShowForm(true)}
            >
              <i className="bi bi-plus me-1"></i>
              Add Task
            </button>
          )}
        </div>

        {showForm && (
          <div className="bg-light p-3 rounded mb-3">
            <form onSubmit={handleSubmit}>
              <div className="mb-2">
                <label className="form-label small mb-1">Task Name</label>
                <input
                  type="text"
                  className={`form-control form-control-sm ${
                    errors.name ? 'is-invalid' : ''
                  }`}
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  placeholder="Enter task name"
                />
                {errors.name && (
                  <div className="invalid-feedback text-danger small">
                    {errors.name}
                  </div>
                )}
              </div>

              <div className="mb-2">
                <label className="form-label small mb-1">Description</label>
                <textarea
                  className="form-control form-control-sm"
                  rows="2"
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                  placeholder="Enter task description"
                ></textarea>
              </div>

              <div className="row">
                <div className="col-md-6 mb-2">
                  <label className="form-label small mb-1">Assigned To</label>
                  <select
                    className={`form-select form-select-sm ${
                      errors.assignedTo ? 'is-invalid' : ''
                    }`}
                    value={formData.assignedTo}
                    onChange={(e) =>
                      setFormData({ ...formData, assignedTo: e.target.value })
                    }
                  >
                    <option value="">Select assignee</option>
                    {project.assignees.map((assignee) => (
                      <option key={assignee.id} value={assignee.name}>
                        {assignee.name}
                      </option>
                    ))}
                  </select>
                  {errors.assignedTo && (
                    <div className="invalid-feedback text-danger small">
                      {errors.assignedTo}
                    </div>
                  )}
                </div>
                <div className="col-md-6 mb-2">
                  <label className="form-label small mb-1">Status</label>
                  <select
                    className="form-select form-select-sm"
                    value={formData.status}
                    onChange={(e) =>
                      setFormData({ ...formData, status: e.target.value })
                    }
                  >
                    <option value="Todo">Todo</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Done">Done</option>
                  </select>
                </div>
              </div>

              <div className="d-flex gap-2 mt-3">
                <button type="submit" className="btn btn-sm btn-primary flex-grow-1">
                  {editingTaskId ? 'Update' : 'Add'} Task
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

        {project.tasks.length > 0 ? (
          <div className="task-list">
            {project.tasks.map((task, index) => (
              <div
                key={task.id}
                className={`task-item p-2 mb-2 border rounded ${
                  draggedTaskId === task.id ? 'dragging' : ''
                } ${dragOverIndex === index ? 'drag-over' : ''}`}
                draggable
                onDragStart={(e) => handleDragStart(e, task.id, index)}
                onDragOver={(e) => handleDragOver(e, index)}
                onDragLeave={handleDragLeave}
                onDrop={(e) => handleDrop(e, index)}
                onDragEnd={handleDragEnd}
                style={{
                  cursor: 'grab',
                  opacity: draggedTaskId === task.id ? 0.5 : 1,
                  transition: 'all 0.2s ease',
                }}
              >
                <div className="d-flex justify-content-between align-items-start">
                  <div className="flex-grow-1">
                    <div className="d-flex align-items-center gap-2 mb-1">
                      <i
                        className="bi bi-arrows-move"
                        style={{ color: '#999', cursor: 'grab' }}
                        title="Drag to reorder"
                      ></i>
                      <h6 className="mb-0">{task.name}</h6>
                      <span className={`badge ${getStatusBadgeClass(task.status)} small`}>
                        {task.status}
                      </span>
                    </div>
                    <p className="text-muted small mb-1">{task.description}</p>
                    <small className="text-muted">
                      <i className="bi bi-person me-1"></i>
                      {task.assignedTo}
                    </small>
                  </div>
                  <div className="d-flex gap-1">
                    <button
                      className="btn btn-sm btn-light"
                      onClick={() => handleEdit(task)}
                      title="Edit"
                    >
                      <i className="bi bi-pencil"></i>
                    </button>
                    <button
                      className="btn btn-sm btn-light text-danger"
                      onClick={() => handleDelete(task.id)}
                      title="Delete"
                    >
                      <i className="bi bi-trash"></i>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-4 text-muted">
            <i  style={{ fontSize: '2rem' }}></i>
            <p className="mt-2 mb-0">No tasks yet.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default TasksList;
