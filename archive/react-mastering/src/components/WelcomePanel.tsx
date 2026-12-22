import React from "react";
// Task: Conditional Rendering - WelcomePanel Component
// Write a functional React component `WelcomePanel` that:

// 1. Accepts props:
//    - username?: string
//    - isLoggedIn: boolean

// 2. If `isLoggedIn` is true, render:
//    - "Welcome back, [username]!"
//    - If username is not provided, use "Guest"

// 3. If `isLoggedIn` is false, render:
//    - "Please log in to continue."

// Example Usage:
// <WelcomePanel username="Vlad" isLoggedIn={true} />
// // → Welcome back, Vlad!

// <WelcomePanel isLoggedIn={false} />
// // → Please log in to continue.

interface WelcomePanelProps {
  username?: string;
  isLoggedIn: boolean;
}

export default function WelcomePanel({
  username,
  isLoggedIn,
}: WelcomePanelProps) {
  return isLoggedIn ? (
    <p> Welcome back, {username ?? "Guest"} </p>
  ) : (
    <p>Please log in to continue. </p>
  );
}

const element = <WelcomePanel isLoggedIn={false} username="doe" />;

console.log("element:", element);
