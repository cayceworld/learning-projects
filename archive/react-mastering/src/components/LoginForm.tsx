import React from "react";
// Task: Multi-Field Form
// Write a component `LoginForm` that:

import { useState } from "react";

// - Tracks two pieces of state: `email` and `password` (both strings)
// - Renders a form with:
//   - An email input
//   - A password input
//   - A submit button
// - On submit, log the current values of both fields

// Notes:
// - Use controlled inputs
// - Prevent default form submission behavior

// Example usage:
// <LoginForm />

interface Fields {
  email: string;
  password: string;
}

export default function LoginForm() {
  const [form, setForm] = useState<Fields>({ email: "", password: "" });

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    console.log(form);
  }

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      <div>
        <label htmlFor="email">email </label>
        <input
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
        />
      </div>
      <div>
        <label htmlFor="password">password</label>
        <input
          type="password"
          name="password"
          value={form.password}
          onChange={handleChange}
        />
      </div>
      <button type="submit" style={{ width: "100px" }}>
        log values
      </button>
    </form>
  );
}
