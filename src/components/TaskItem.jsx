import React from "react";
import { Link } from "react-router-dom";

export default function TaskItem({ task, onToggleComplete, onToggleImportant, onEdit, onDelete }) {
  return (
    <div className={`task-card ${task.completed ? "completed" : ""} ${task.important ? "important" : ""}`}>
      <div className="task-main">
        <input type="checkbox" checked={!!task.completed} onChange={() => onToggleComplete(task)} />
        <div className="task-meta">
          <Link to={`/tasks/${task.id}`} className="task-title">{task.title}</Link>
          {task.description && <div className="task-desc">{task.description}</div>}
          <div className="task-small">Created: {task.createdAt ? (typeof task.createdAt === 'number' ? new Date(task.createdAt).toLocaleString() : (task.createdAt?.seconds ? new Date(task.createdAt.seconds * 1000).toLocaleString() : '')) : ''}</div>
        </div>
      </div>

      <div className="task-actions">
        <button onClick={() => onToggleImportant(task)} title="Toggle Important">{task.important ? "★" : "☆"}</button>
        <button onClick={() => onEdit(task)}>Edit</button>
        <button onClick={() => {
          if (confirm("Delete this task?")) onDelete(task.id);
        }}>Delete</button>
      </div>
    </div>
  );
}
