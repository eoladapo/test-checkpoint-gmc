import React from "react";
import { createRoot } from "react-dom/client";
import LikeButton from "./components/LikeButton.jsx";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <main>
      <h1>Testing Checkpoint</h1>
      <LikeButton />
    </main>
  </React.StrictMode>
);
