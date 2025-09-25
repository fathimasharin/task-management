import React, { useState, useEffect } from "react";

export default function TaskForm({ onAdd, editing, onUpdate, onCancel }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [important, setImportant] = useState(false);

  useEffect(() => {
    if (editing) {
      setTitle(editing.title || "");
      setDescription(editing.description || "");
      setImportant(!!editing.important);
    } else {
      setTitle("");
      setDescription("");
      setImportant(false);
    }
  }, [editing]);

  function submit(e) {
    e.preventDefault();
    if (!title.trim()) return alert("Title is required");
    const task = { title: title.trim(), description: description.trim(), completed: editing?.completed || false, important };
    if (editing && editing.id) {
      onUpdate(editing.id, task);
    } else {
      onAdd(task);
    }
    // clear when adding
    if (!editing) {
      setTitle("");
      setDescription("");
      setImportant(false);
    }
  }

  return (
    <form className="task-form" onSubmit={submit}>
      <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Task title" />
      <input value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Description (optional)" />
      <label className="inline">
        <input type="checkbox" checked={important} onChange={(e) => setImportant(e.target.checked)} />
        Important
      </label>
      <div className="form-actions">
        <button type="submit">{editing ? "Update" : "Add"} Task</button>
        {editing && <button type="button" onClick={onCancel} className="muted">Cancel</button>}
      </div>
    </form>
  );
}
