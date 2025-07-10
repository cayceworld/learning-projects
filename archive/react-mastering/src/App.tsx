import React from "react";
import "./styles.css";
import NameFilter from "./hooksLearning/useCallback/NameFilter";

const users = [
  { id: 1, name: "Alice", role: "admin" },
  { id: 2, name: "Bob", role: "editor" },
  { id: 3, name: "Charlie", role: "viewer" },
  { id: 4, name: "Dana", role: "editor" },
  { id: 5, name: "Eve", role: "admin" },
  { id: 6, name: "Alice", role: "user" },
  { id: 7, name: "Bob", role: "thief" },
];

const products = [
  { id: 101, name: "Apple", category: "Fruit", price: 1.2 },
  { id: 102, name: "Carrot", category: "Vegetable", price: 0.9 },
  { id: 103, name: "Banana", category: "Fruit", price: 1.1 },
  { id: 104, name: "Beef", category: "Meat", price: 5.5 },
  { id: 105, name: "Chicken", category: "Meat", price: 4.3 },
];


export default function App() {
  return (
    <div className="App">
      <h1>Hello CodeSandbox</h1>
      <h2>Start editing to see some magic happen!!</h2>
      <NameFilter users={users}/>
    </div>
  );
}
