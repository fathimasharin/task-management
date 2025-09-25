import React, { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { deleteTask, getTaskById, updateTask } from "../services/taskService";


export default function TaskDetails() {
  const { id } = useParams();
  const nav = useNavigate();
  const [task, setTask] = useState(null);
  useEffect(() => {
    let mounted = true;
    getTaskById(id).then((t) => {
      if (mounted) setTask(t);
    });
    return () => { mounted = false; };
  }, [id]);

  async function toggleComplete() {
    await updateTask(id, { completed: !task.completed });
    const updated = await getTaskById(id);
    setTask(updated);
  }
  async function toggleImportant() {
    await updateTask(id, { important: !task.important });
    const updated = await getTaskById(id);
    setTask(updated);
  }
  async function handleDelete() {
    if (!confirm("Delete this task?")) return;
    await deleteTask(id);
    nav("/");
  }

  if (!task) return <div>Loading...</div>;

  return (
    <div className="task-details">
      <h2>{task.title}</h2>
      <p>{task.description || <i>No description</i>}</p>
      <p>Status: {task.completed ? "Completed" : "Pending"}</p>
      <p>Important: {task.important ? "Yes" : "No"}</p>
      <div className="details-actions">
        <button onClick={toggleComplete}>{task.completed ? "Mark Pending" : "Mark Completed"}</button>
        <button onClick={toggleImportant}>{task.important ? "Unmark Important" : "Mark Important"}</button>
        <button onClick={handleDelete}>Delete</button>
        <Link to="/">Back</Link>
      </div>
    </div>
  );
}
