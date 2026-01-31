import React, { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import axios from "axios";
import "./App.css";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import AllTasks from "./pages/AllTasks";
import CompletedTasks from "./pages/CompletedTasks";
import PendingTasks from "./pages/PendingTasks";

function App() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const raw = localStorage.getItem("tasks");
    if (raw) {
      setTasks(JSON.parse(raw));
      return;
    }

    axios
      .get("https://jsonplaceholder.typicode.com/todos?_limit=20")
      .then((res) => setTasks(res.data))
      .catch((err) => console.error(err));
  }, []);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (title) => {
    const newTask = { userId: 1, id: Date.now(), title, completed: false };
    setTasks((t) => [newTask, ...t]);
  };

  const toggleTask = (id) => {
    setTasks((t) => t.map((task) => (task.id === id ? { ...task, completed: !task.completed } : task)));
  };

  const deleteTask = (id) => setTasks((t) => t.filter((task) => task.id !== id));

  return (
    <BrowserRouter>
      <Navbar />
      <div className="app-container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route
            path="/tasks"
            element={<AllTasks tasks={tasks} addTask={addTask} toggleTask={toggleTask} deleteTask={deleteTask} />}
          />
          <Route
            path="/completed"
            element={<CompletedTasks tasks={tasks} toggleTask={toggleTask} deleteTask={deleteTask} />}
          />
          <Route
            path="/pending"
            element={<PendingTasks tasks={tasks} toggleTask={toggleTask} deleteTask={deleteTask} />}
          />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
