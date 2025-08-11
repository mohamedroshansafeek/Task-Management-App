import React from "react";

function TaskList({ tasks, updateTask, deleteTask }) {
  const toggleComplete = (index) => {
    const updatedTask = { ...tasks[index], completed: !tasks[index].completed };
    updateTask(index, updatedTask);
  };

  return (
    <ul className="w-full max-w-lg space-y-4">
      {tasks.length === 0 && (
        <p className="text-gray-500 text-center">No tasks yet. Add one!</p>
      )}
      {tasks.map((task, index) => (
        <li
          key={index}
          className="flex justify-between items-center bg-gray-800 px-4 py-2 rounded"
        >
          <div>
            <span
              style={{
                textDecoration: task.completed ? "line-through" : "none",
              }}
              className="font-medium"
            >
              {task.text}
            </span>
            <small className="text-gray-400 ml-2">
              ({task.priority}, {task.category})
            </small>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => toggleComplete(index)}
              className="px-3 py-1 bg-green-500 rounded text-black"
            >
              {task.completed ? "Undo" : "Complete"}
            </button>
            <button
              onClick={() => deleteTask(index)}
              className="px-3 py-1 bg-red-500 rounded text-black"
            >
              Delete
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default TaskList;
