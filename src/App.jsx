import React from "react";
import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Home from "./pages/Home";
import TaskDetails from "./pages/TaskDetails";

export default function App() {
  console.log("test");
  
  return (
    <div className="app">
      <Header />
      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/tasks/:id" element={<TaskDetails />} />
        </Routes>
      </main>
    </div>
  );
}
