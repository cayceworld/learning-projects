import React from "react";
// Task: User Profile Component with JSX

// Create a React functional component named `UserProfile`.
// It should receive the following props:
// - name: string
// - bio: string
// - avatarUrl: string (URL to an image)

// Render:
// 1. An <img> element for the avatar (use the avatarUrl).
// 2. A <h2> element with the user's name.
// 3. A <p> element with the bio.

// All elements should be wrapped in a single parent <div>.
interface UserProfileProps {
  name: string;
  bio: string;
  avatarUrl: string;
}

export default function UserProfile({
  name,
  bio,
  avatarUrl,
}: UserProfileProps) {
  return (
    <div style={{ border: "1px solid black", color: "red" }}>
      <img src={avatarUrl} alt={`avatar of ${name}`} />
      <h2>{name}</h2>
      <p>{bio}</p>
    </div>
  );
}
