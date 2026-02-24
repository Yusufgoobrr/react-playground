import React, { useState } from "react";
function ToDoList() {
  const [tasks, setTasks] = useState(["Eat", "Code", "Sleep"]);
  const [newTask, setNewTask] = useState("");
  function handleInputChange(event) {
    setNewTask(event.target.value);
  }
  function handleAddTask() {
    if (newTask.trim() !== "") {
      setTasks((t) => [...t, newTask]);
      setNewTask("");
    }
  }
  function handleRemoveTask(index) {
    const updatedTasks = tasks.filter((_, i) => i !== index);
    setTasks(updatedTasks);
  }
  function handleMoveTaskUp(index) {
    if (index > 0) {
      const arr = [...tasks];
      [arr[index], arr[index - 1]] = [arr[index - 1], arr[index]];
      setTasks(arr);
    }
  }
  function handleMoveTaskDown(index) {
    if (index < tasks.length) {
      const arr = [...tasks];
      [arr[index + 1], arr[index]] = [arr[index], arr[index + 1]];
      setTasks(arr);
    }
  }

  return (
    <div className="to-do-list">
      <h1>TO-DO!</h1>
      <div>
        <input
          type="text"
          placeholder="Add TO-DO..."
          value={newTask}
          onChange={handleInputChange}
        />
        <button className="add-button" onClick={() => handleAddTask()}>
          Add Task ➕
        </button>
      </div>
      <ol>
        {tasks.map((task, index) => (
          <li key={index}>
            {task}
            <button
              className="delete-button"
              onClick={() => handleRemoveTask(index)}
            >
              Delete ❌
            </button>
            <button
              className="move-button"
              onClick={() => handleMoveTaskUp(index)}
            >
              Move Up ⬆️
            </button>
            <button
              className="move-button"
              onClick={() => handleMoveTaskDown(index)}
            >
              Move Down ⬇️
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}

export default ToDoList;
