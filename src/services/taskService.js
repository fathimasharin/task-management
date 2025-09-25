import {
  collection,
  onSnapshot,
  addDoc,
  updateDoc,
  deleteDoc,
  getDoc,
  doc,
  query,
  orderBy,
  serverTimestamp
} from "firebase/firestore";
import { db } from "../firebase";

const USE_FIREBASE = true; // toggle between Firebase and LocalStorage
const LOCAL_KEY = "taskapp_tasks_v1";

// --- LocalStorage fallback ---
function readLocal() {
  return JSON.parse(localStorage.getItem(LOCAL_KEY) || "[]");
}
function writeLocal(tasks) {
  localStorage.setItem(LOCAL_KEY, JSON.stringify(tasks));
}

// --- Subscribe to tasks ---
export function subscribeToTasks(callback) {
  if (USE_FIREBASE && db) {
    const q = query(collection(db, "tasks"), orderBy("createdAt", "desc"));
    return onSnapshot(q, (snapshot) => {
      const tasks = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
      callback(tasks);
    });
  } else {
    const tasks = readLocal();
    callback(tasks);
    return () => {}; // no-op unsubscribe
  }
}

// --- Add a task ---
export async function addTask(task) {
  if (USE_FIREBASE && db) {
    const ref = await addDoc(collection(db, "tasks"), {
      ...task,
      createdAt: serverTimestamp()
    });
    return ref.id;
  } else {
    const tasks = readLocal();
    const id = Date.now().toString();
    const newTask = { id, ...task, createdAt: Date.now() };
    tasks.unshift(newTask);
    writeLocal(tasks);
    return id;
  }
}

// --- Update a task ---
export async function updateTask(id, updates) {
  if (USE_FIREBASE && db) {
    const d = doc(db, "tasks", id);
    await updateDoc(d, updates);
  } else {
    const tasks = readLocal();
    const newTasks = tasks.map((t) => (t.id === id ? { ...t, ...updates } : t));
    writeLocal(newTasks);
  }
}

// --- Delete a task ---
export async function deleteTask(id) {
  if (USE_FIREBASE && db) {
    await deleteDoc(doc(db, "tasks", id));
  } else {
    const tasks = readLocal();
    const newTasks = tasks.filter((t) => t.id !== id);
    writeLocal(newTasks);
  }
}

// --- Get single task ---
export async function getTaskById(id) {
  if (USE_FIREBASE && db) {
    const d = await getDoc(doc(db, "tasks", id));
    if (!d.exists()) return null;
    return { id: d.id, ...d.data() };
  } else {
    const tasks = readLocal();
    return tasks.find((t) => t.id === id) || null;
  }
}

// --- Import demo tasks from FakeStore API ---
export async function importFromMockApi(limit = 8, onEachAdded = null) {
  const url = `https://fakestoreapi.com/products?limit=${limit}`;
  const res = await fetch(url);
  const items = await res.json();

  for (const it of items) {
    const task = {
      title: it.title || "Imported product",
      description: it.description || "",
      completed: false, // FakeStore doesn’t have completed
      important: false
    };
    const id = await addTask(task);
    if (onEachAdded) onEachAdded({ id, ...task });
  }
}
