"use client";
import { useTaskStore } from "../../store/taskStore";
export default function TaskList() {
  const tasks = useTaskStore((state) => state.tasks);
  const toggleStatus = useTaskStore((state) => state.toggleStatus);
  const deleteTask = useTaskStore((state) => state.deleteTask);

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Task List</h1>

      {tasks.length === 0 && <p className="text-gray-500">No tasks yet.</p>}

      <div className="space-y-4">
        {tasks.map((task) => (
          <div
            key={task.id}
            className="bg-white p-4 shadow rounded-lg flex justify-between items-center"
          >
            <div>
              <p className="text-lg font-semibold">{task.text}</p>
              <p
                className={`text-sm ${
                  task.status === "completed"
                    ? "text-green-600"
                    : "text-orange-600"
                }`}
              >
                {task.status}
              </p>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => toggleStatus(task.id)}
                className="px-4 py-2 bg-yellow-500 text-white rounded hover:bg-yellow-600"
              >
                Toggle
              </button>

              <button
                onClick={() => deleteTask(task.id)}
                className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
