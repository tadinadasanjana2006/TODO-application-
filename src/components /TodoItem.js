import React from "react";

function TodoItem({ task, deleteTask, toggleCompleted }) {
  return (
    <div style={{ display: "flex", gap: "10px", margin: "10px" }}>
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => toggleCompleted(task.id)}
      />

      <p style={{ textDecoration: task.completed ? "line-through" : "none" }}>
        {task.text}
      </p>

      <button onClick={() => deleteTask(task.id)}>X</button>
    </div>
  );
}

export default TodoItem;
