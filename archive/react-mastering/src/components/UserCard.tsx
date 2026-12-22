import React from "react";
// Task: Add support for children in UserCard
// Update your `UserCard` component so it can accept and render nested JSX content.
// This content should be rendered *below* the current <p> element.

// Example Usage:
// <UserCard username="vlad" email="vlad@example.com" isAdmin={true}>
//   <button>Send Message</button>
// </UserCard>

interface UserCardProps {
  username: string;
  email: string;
  isAdmin?: boolean;
  children?: React.ReactNode;
}

export default function UserCard({
  username,
  email,
  isAdmin = false,
  children,
}: UserCardProps) {
  return (
    <div>
      <p>
        User, that was mentioned in the error message, with username: {username}
        , and email: {email}, {isAdmin ? "is admin" : "is a plain user"}.
      </p>
      {children}
    </div>
  );
}
