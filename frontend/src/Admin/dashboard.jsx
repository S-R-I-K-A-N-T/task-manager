
import React, { useState } from 'react';

function Dashboard() {
  const tasks = [
    {
      id: 1,
      member: 'Carol Davis',
      title: 'Bug fixes for login',
      description: 'Fix critical bugs in the user authentication system',
      priority: 'High',
      dueDate: 'Sep 29, 2025',
      status: 'Done',
    },
    {
      id: 2,
      member: 'Bob Smith',
      title: 'User interface testing',
      description: 'Test all user interface components',
      priority: 'Low',
      dueDate: 'Oct 1, 2025',
      status: 'Done',
    },
    {
      id: 3,
      member: 'Alice Johnson',
      title: 'Performance optimization',
      description: 'Optimize application performance',
      priority: 'Medium',
      dueDate: 'Oct 20, 2025',
      status: 'To Do',
    },
    {
      id: 4,
      member: 'Frank Miller',
      title: 'Security audit',
      description: 'Conduct a security review of the application',
      priority: 'Critical',
      dueDate: 'Sep 30, 2025',
      status: 'To Do',
    },
    {
      id: 5,
      member: 'Emma Brown',
      title: 'Implement responsive design',
      description: 'Make the application mobile friendly',
      priority: 'Low',
      dueDate: 'Nov 1, 2025',
      status: 'In Progress',
    },
    {
      id: 6,
      member: 'David Wilson',
      title: 'Write API documentation',
      description: 'Document all API endpoints',
      priority: 'Medium',
      dueDate: 'Oct 15, 2025',
      status: 'To Do',
    },
  ];

  const members = [
    { id: 1, name: 'Carol Davis' },
    { id: 2, name: 'Bob Smith' },
    { id: 3, name: 'Alice Johnson' },
    { id: 4, name: 'Frank Miller' },
    { id: 5, name: 'Emma Brown' },
    { id: 6, name: 'David Wilson' },
  ];

  

  const emptyForm = {
    title: '',
    description: '',
    status: 'todo',
    priority: 'medium',
    dueDate: '',
    user_id: '',
  };

  const [showForm, setShowForm] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);

  const handleCreate = () => {
    setFormData(emptyForm);
    setIsEditing(false);
    setEditingId(null);
    setShowForm(true);
  };

  const handleEdit = (task) => {
    setFormData({
        title: task.title,
        description: task.description,
        status: task.status,
        priority: task.priority.toLowerCase(),
        dueDate: task.dueDate,
        user_id: task.user_id || '',
    });

    setEditingId(task.id);
    setIsEditing(true);
    setShowForm(true);
  };


//   Filter section

  const [statusFilter, setStatusFilter] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);

  const tasksPerPage = 5;

  const filteredTasks = tasks.filter((task) => {
    if (statusFilter === 'all') return true;
    if (statusFilter === 'todo') return task.status === 'To Do';
    if (statusFilter === 'in-progress') return task.status === 'In Progress';
    if (statusFilter === 'done') return task.status === 'Done';
    return true;
  });

  const totalPages = Math.ceil(filteredTasks.length / tasksPerPage);

  const startIndex = (currentPage - 1) * tasksPerPage;

  const currentTasks = filteredTasks.slice(
    startIndex,
    startIndex + tasksPerPage
  );

  return (
    <div className="task-layout">

      <aside className="task-sidebar">
        <div className="brand">Task Manager</div>

        <nav>
          <a href="#" className="menu-link">
            <i className="bi bi-house"></i> Home
          </a>

          <a href="#" className="menu-link active">
            <i className="bi bi-file-earmark-text"></i> Tasks
          </a>

          <a href="#" className="menu-link">
            <i className="bi bi-people"></i> Members
          </a>
        </nav>

      </aside>

      <main className="task-main">

        <div className="top-bar">
            <div className="admin-info">
                <i className="bi bi-person-circle"></i>
                <span>Admin</span>
            </div>

            <button className="logout-btn">
                <i className="bi bi-box-arrow-right"></i>
                Logout
            </button>
        </div>


        <h3 className="page-title">Tasks</h3>

        <div className="task-toolbar">
          <div className="search-box">
            <i className="bi bi-search"></i>
            <input type="text" placeholder="Search tasks..." />
          </div>
            <select
                className="status-filter"
                value={statusFilter}
                onChange={(e) => {
                    setStatusFilter(e.target.value);
                    setCurrentPage(1);
                }}
                >
                <option value="all">All Status</option>
                <option value="todo">To Do</option>
                <option value="in-progress">In Progress</option>
                <option value="done">Completed</option>
            </select>

          <button className="create-task-btn" onClick={handleCreate}>
            Create Task <i className="bi bi-plus-lg"></i>
          </button>
        </div>

        <div className="task-table-wrapper">
          <div className="table-responsive">
            <table className="table task-table">
              <thead>
                <tr>
                  <th>Sr.No.</th>
                  <th>Users</th>
                  <th>Title</th>
                  <th>Priority</th>
                  <th>Due Date</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {currentTasks.map((task, index) => (
                  <tr key={task.id}>
                    <td>{startIndex + index + 1}</td>

                    <td>{task.member}</td>

                    <td>
                      <strong>{task.title}</strong>
                      <small>{task.description}</small>
                    </td>

                    <td>
                      <span className={`priority-badge ${task.priority.toLowerCase()}`}>
                        {task.priority}
                      </span>
                    </td>

                    <td>
                      <span className="date-badge">{task.dueDate}</span>
                    </td>

                    <td>
                      <span className={`status-badge ${task.status.toLowerCase().replace(' ', '-')}`}>
                        {task.status}
                      </span>
                    </td>

                    <td className="action-buttons">
                      <button className="action-btn" title="Edit" onClick={() => handleEdit(task)}>
                        <i className="bi bi-pencil"></i>
                      </button>

                      <button className="action-btn" title="Delete">
                        <i className="bi bi-trash3"></i>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="pagination-area">
            <button
                className="page-btn"
                disabled={currentPage === 1}
                onClick={() => setCurrentPage(currentPage - 1)}
            >
                <i className="bi bi-arrow-left"></i>
            </button>

            {Array.from({ length: totalPages }, (_, index) => (
                <button
                key={index}
                className={`page-btn ${currentPage === index + 1 ? 'selected' : ''}`}
                onClick={() => setCurrentPage(index + 1)}
                >
                {index + 1}
                </button>
            ))}

            <button
                className="page-btn"
                disabled={currentPage === totalPages || totalPages === 0}
                onClick={() => setCurrentPage(currentPage + 1)}
            >
                <i className="bi bi-arrow-right"></i>
            </button>
          </div>
        </div>

      </main>
        {showForm && (
            <div className="modal-overlay">
                <div className="task-form">
                <h4>{isEditing ? 'Edit Task' : 'Create Task'}</h4>

                <button type="button" className="close-btn" onClick={() => setShowForm(false)}> × </button>

                <p>
                    <div className="mb-3">
                        <label className="form-label">Task Title</label>
                        <input
                            type="text"
                            className="form-control"
                            value={formData.title}
                            onChange={(e) =>
                            setFormData({ ...formData, title: e.target.value })
                            }
                            placeholder="Enter task title"
                        />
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
                            placeholder="Enter task description"
                        />
                    </div>
                    
                    <div className="mb-3">
                        <label className="form-label">Assign Member</label>
                        <select
                            className="form-select"
                            value={formData.user_id}
                            onChange={(e) =>
                            setFormData({ ...formData, user_id: e.target.value })
                            }
                        >
                            <option value="">Select Member</option>

                            {members.map((member) => (
                            <option key={member.id} value={member.id}>
                                {member.name}
                            </option>
                            ))}
                        </select>
                    </div>
                </p>
                
                </div>
            </div>
        )}

    </div>
  );
}

export default Dashboard;
