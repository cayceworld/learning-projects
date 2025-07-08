import React from "react";
// Task: Dynamic Task List
// Build a component `TaskList` that:

import { useState } from "react";
// - Uses useState to manage a list of tasks (each task is a string)
// - Allows the user to add a new task via a text input and "Add" button
// - Displays the list of tasks below
// - Each task should have a "Remove" button that deletes it from the list

// Requirements:
// - Use controlled input for the task field
// - Use a unique `id` for each task (can use `Date.now()` or an incrementing number)
// - Avoid mutating state directly

// Example usage:
// <TaskList />

type Task = {
  task: string;
  id: number;
};

type TaskListType = Task[];

export default function TaskList() {
  const [currentTask, setCurrentTask] = useState<string>("");
  const [taskList, setTaskList] = useState<TaskListType>([]);

  function addTask() {
    const task = currentTask.trim();
    setTaskList([...taskList, { task, id: Date.now() }]);
    setCurrentTask("");
  }

  function removeTask(id: number): void {
    setTaskList((prev) => prev.filter((task) => task.id !== id));
  }

  return (
    <div>
      <input
        name="task"
        onChange={(e) => setCurrentTask(e.target.value)}
        value={currentTask}
        aria-label="your task goes here"
      />
      <button onClick={addTask} disabled={!currentTask.trim()}>
        add task
      </button>

      {taskList.length === 0 ? (
        <p>Sorry, task list is empty. </p>
      ) : (
        <ul>
          {taskList.map((task) => (
            <li key={task.id} style={{ display: "flex", gap: "25px" }}>
              <span>{task.task}</span>
              <button onClick={() => removeTask(task.id)}>remove</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
