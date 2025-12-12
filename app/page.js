"use client";

import { useState } from "react";
import { useTaskStore } from "../store/taskStore";


export default function HomePage() {
  const [text, setText] = useState("");
  const addTask = useTaskStore((state) => state.addTask);

  const handleAdd = () => {
    if (text.trim()) {
      addTask(text);
      setText("");
    }
  };

  return (
    <div className="bg-white shadow p-6 rounded-lg">
      <h1 className="text-2xl font-bold mb-4">Add a New Task</h1>

      <input
        className="w-full p-3 border rounded-lg mb-4"
        placeholder="Enter your task..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <button
        onClick={handleAdd}
        className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
      >
        Add Task
      </button>
    </div>
  );
}
