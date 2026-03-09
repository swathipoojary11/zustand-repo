"use client";

import { useTaskStore } from "../store/taskStore";

export default function TaskList() {
  const { tasks, toggleTask, deleteTask } = useTaskStore();

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-rose-100 to-pink-200 py-16 px-4">

      <div className="max-w-xl mx-auto bg-white/90 backdrop-blur-lg p-8 rounded-3xl shadow-2xl border border-pink-200">

        <h1 className="text-4xl font-extrabold text-pink-600 text-center mb-2">
          Your Tasks
        </h1>

        <p className="text-center text-gray-500 mb-8">
          Stay organized and productive 
        </p>

        <div className="space-y-4">

          {tasks.map((task) => (
            <div
              key={task.id}
              className="flex justify-between items-center bg-pink-50 border border-pink-200 p-4 rounded-xl shadow-sm hover:shadow-md transition"
            >

              <span
                className={`text-gray-700 font-medium ${
                  task.completed ? "line-through text-gray-400" : ""
                }`}
              >
                {task.text}
              </span>

              <div className="flex gap-3">

                <button
                  onClick={() => toggleTask(task.id)}
                  className="bg-gradient-to-r from-pink-400 to-rose-400 text-white px-3 py-1 rounded-lg shadow hover:scale-105 transition"
                >
                  ✓
                </button>

                <button
                  onClick={() => deleteTask(task.id)}
                  className="bg-gradient-to-r from-rose-400 to-pink-500 text-white px-3 py-1 rounded-lg shadow hover:scale-105 transition"
                >
                  ✕
                </button>

              </div>

            </div>
          ))}

        </div>

      </div>

    </div>
  );
}