import React, { useState } from "react";

function TaskForm({ addTask }) {
  const [task, setTask] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [category, setCategory] = useState("General");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!task.trim()) return;

    addTask({ text: task, priority, category, completed: false });
    setTask("");
    setPriority("Medium");
    setCategory("General");
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 flex-wrap mb-6">
      <input
        type="text"
        placeholder="Enter your task"
        className="px-4 py-2 rounded bg-gray-800 text-white outline-none"
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />

      <select
        value={priority}
        onChange={(e) => setPriority(e.target.value)}
        className="px-2 py-2 rounded bg-gray-800"
      >
        <option>High</option>
        <option>Medium</option>
        <option>Low</option>
      </select>

      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        className="px-2 py-2 rounded bg-gray-800"
      >
        <option>General</option>
        <option>Work</option>
        <option>Personal</option>
      </select>

      <button
        type="submit"
        className="bg-yellow-500 px-4 py-2 rounded text-black font-semibold"
      >
        Add Task
      </button>
    </form>
  );
}

export default TaskForm;
