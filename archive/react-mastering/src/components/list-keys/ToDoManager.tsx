// Task: Dynamic Todo List with Keys
// Build a component `TodoManager` that:

// 1. Starts with this initial state:
//    const [todos, setTodos] = useState([
//      { id: 'a1', text: 'Learn React' },
//      { id: 'b2', text: 'Practice TypeScript' },
//      { id: 'c3', text: 'Build a project' }
//    ]);
//
// 2. Renders all todos in a <ul> with <li key={id}> showing text and a "Remove" button next to each.
//
// 3. When "Remove" is clicked, that todo is removed from the list.
//
// 4. Above the list, render an <input> and an "Add" button:
//    - Typing in the input updates a piece of state `newTodoText`
//    - Clicking "Add" pushes a new todo into the list with a unique id (use Date.now() or similar)
//
// 5. Below the list, show "Total: X" dynamically based on current todos.
//
// Requirements:
// - Use proper keys (id) when rendering
// - Keep logic clean, separate handlers for add/remove
// - Avoid using array index as key

// Example usage:
// <TodoManager />

import {useState} from "react";

interface Task {
  id: string;
  text: string;
}

export default function ToDoManager() {
  const [todos, setTodos] = useState<Task[]>([
    {id: 'a1', text: 'Learn React'},
    {id: 'b2', text: 'Practice TypeScript'},
    {id: 'c3', text: 'Build a project'}
  ]);

  const [newTodoText, setNewTodoText] = useState('');

  function handleRemove(item: Task) {
    setTodos(todos.filter((task) => task.id !== item.id))
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setNewTodoText(e.target.value);
  }

  function handleAdd() {
    setTodos([...todos, {text: newTodoText, id: Date.now().toString()}]);
    setNewTodoText('')
  }

  return (
    <>
      <input value={newTodoText} type="text" onChange={handleChange}/>
      <button onClick={handleAdd} disabled={!newTodoText.trim()}>Add</button>
      <ul>
        {todos.map((item) =>
          <li key={item.id}>
            {item.text}
            <button onClick={() => handleRemove(item)}>Remove</button>
          </li>)}
      </ul>
      <p>Total:{todos.length}</p>
    </>
  )
}
