import React, { useState } from "react";

function AddTask({ addTask }) {
  const [title, setTitle] = useState("");

  const submit = (e) => {
    e.preventDefault();
    const t = title.trim();
    if (!t) return;
    addTask && addTask(t);
    setTitle("");
  };

  return (
    <form onSubmit={submit} className="add-form">
      <input
        className="add-input"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Add new task..."
      />
      <button className="btn" type="submit">Add</button>
    </form>
  );
}

export default AddTask;
