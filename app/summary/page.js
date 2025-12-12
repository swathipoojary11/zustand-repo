"use client";

import { useTaskStore } from "../../store/taskStore";

export default function Summary() {
  const tasks = useTaskStore((state) => state.tasks);

  const completed = tasks.filter((t) => t.status === "completed");
  const pending = tasks.filter((t) => t.status === "pending");

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Task Summary</h1>

      <div className="grid grid-cols-2 gap-6">
        <div className="bg-green-100 p-5 rounded-lg">
          <h2 className="text-xl font-semibold">
            Completed Tasks ({completed.length})
          </h2>
          <ul className="mt-3 space-y-2">
            {completed.map((task) => (
              <li key={task.id} className="text-green-700">✔ {task.text}</li>
            ))}
          </ul>
        </div>

        <div className="bg-orange-100 p-5 rounded-lg">
          <h2 className="text-xl font-semibold">
            Pending Tasks ({pending.length})
          </h2>
          <ul className="mt-3 space-y-2">
            {pending.map((task) => (
              <li key={task.id} className="text-orange-700">⏳ {task.text}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
