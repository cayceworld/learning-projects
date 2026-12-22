// Task: Render a List with Proper Keys
// Write a component named `TodoList` that:

// - Has an array of todos like:
//   const todos = [
//     { id: 'a1', text: 'Learn React' },
//     { id: 'b2', text: 'Practice TypeScript' },
//     { id: 'c3', text: 'Build a project' }
//   ];
// - Renders them as <li> elements inside a <ul>
// - Uses the `id` as the key
// - Below the list, also show how many todos exist (e.g. "Total: 3")
// - (The count is a calculation, not JSX mapping — no keys needed there)

// Example usage:
// <TodoList />


export default function ToDoList() {

  const todos = [
    {id: 'a1', text: 'Learn React'},
    {id: 'b2', text: 'Practice TypeScript'},
    {id: 'c3', text: 'Build a project'}
  ];

  return (
    <>
      <ul>
        {todos.map((item) => <li key={item.id}>{item.text}</li>)}
      </ul>
      <p>Total:{todos.length}</p>
    </>
  )
};