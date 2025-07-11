import React from "react";
// Task: Track Document Visibility
// Write a function component `PageVisibilityTracker` that:

import { useEffect, useState } from "react";

// 1. Uses `useState` to track whether the document is currently visible.
// 2. Uses `useEffect` to:
//    - Attach a 'visibilitychange' event listener on mount.
//    - Update the state based on `document.visibilityState`.
//    - Clean up the listener on unmount.
// 3. Renders "Page is visible" or "Page is hidden" accordingly.

export default function PageVisibilityTracker() {
  const [isVisible, setIsVisible] = useState<"visible" | "hidden">("visible");
  useEffect(() => {
    function visabilityUpdate() {
      console.log("New visibility:", document.visibilityState);
      setIsVisible(document.visibilityState);
    }

    document.addEventListener("visibilitychange", visabilityUpdate);

    return () =>
      document.removeEventListener("visibilitychange", visabilityUpdate);
  }, []);

  return isVisible === "visible" ? (
    <p>Page is visible</p>
  ) : (
    <p>Page is hidden</p>
  );
}
