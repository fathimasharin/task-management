import React, { useEffect, useState } from "react";
import { addTask, deleteTask, importFromMockApi, subscribeToTasks, updateTask } from "../services/taskService";
import TaskForm from "../components/TaskForm";
import TaskItem from "../components/TaskItem";


export default function Home() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("all"); // all | completed | pending | important
  const [editing, setEditing] = useState(null);
  const [loadingImport, setLoadingImport] = useState(false);

  useEffect(() => {
    const unsub = subscribeToTasks((items) => setTasks(items));
    return () => unsub();
  }, []);

  async function handleAdd(task) {
    await addTask(task);
    // Firestore subscription will update list; local storage mode also updates because service writes local.
  }
  async function handleUpdate(id, updatedFields) {
    await updateTask(id, updatedFields);
    setEditing(null);
  }
  async function handleDelete(id) {
    await deleteTask(id);
  }

  async function handleToggleComplete(task) {
    await updateTask(task.id, { completed: !task.completed });
  }
  async function handleToggleImportant(task) {
    await updateTask(task.id, { important: !task.important });
  }

  async function handleImport() {
    setLoadingImport(true);
    try {
      await importFromMockApi(8);
      alert("Imported tasks from mock API.");
    } catch (e) {
      console.error(e);
      alert("Import failed.");
    } finally {
      setLoadingImport(false);
    }
  }

  const filtered = tasks.filter(t => {
    if (filter === "all") return true;
    if (filter === "completed") return t.completed;
    if (filter === "pending") return !t.completed;
    if (filter === "important") return t.important;
    return true;
  });

  return (
    <div>
      <section className="controls">
        <div className="filters">
          <button onClick={() => setFilter("all")} className={filter==="all"?"active":""}>All</button>
          <button onClick={() => setFilter("completed")} className={filter==="completed"?"active":""}>Completed</button>
          <button onClick={() => setFilter("pending")} className={filter==="pending"?"active":""}>Pending</button>
          <button onClick={() => setFilter("important")} className={filter==="important"?"active":""}>Important</button>
        </div>
        <div>
          <button onClick={handleImport} disabled={loadingImport}>{loadingImport ? "Importing..." : "Import from Mock API"}</button>
        </div>
      </section>

      <section className="form-area">
        <TaskForm
          onAdd={handleAdd}
          editing={editing}
          onUpdate={handleUpdate}
          onCancel={() => setEditing(null)}
        />
      </section>

      <section className="task-list">
        {filtered.length === 0 ? (
          <div className="empty">No tasks ({filter})</div>
        ) : (
          filtered.map((t) => (
            <TaskItem
              key={t.id}
              task={t}
              onToggleComplete={handleToggleComplete}
              onToggleImportant={handleToggleImportant}
              onEdit={(task) => setEditing(task)}
              onDelete={handleDelete}
            />
          ))
        )}
      </section>
    </div>
  );
}
