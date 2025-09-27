"use client";

import { useState } from "react";

interface Task {
  id: number;
  text: string;
  deadline: string;
}

export default function PlannerPage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [task, setTask] = useState("");
  const [deadline, setDeadline] = useState("");

  const addTask = () => {
    if (!task) return;
    setTasks([...tasks, { id: Date.now(), text: task, deadline }]);
    setTask("");
    setDeadline("");
  };

  const removeTask = (id: number) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  const suggestPlan = () => {
    if (tasks.length === 0) return "No tasks yet. Add some!";
    return "📌 AI Suggestion: Focus on tasks with the nearest deadlines first, and break large tasks into smaller ones.";
  };

  return (
    <section className="max-w-2xl mx-auto text-center p-6 border rounded-lg shadow bg-white">
      <h2 className="text-2xl font-bold mb-4 text-blue-700">
        Your Study Planner
      </h2>

      <div className="flex gap-2 mb-4">
        <input
          type="text"
          placeholder="Enter task"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          className="border px-3 py-2 rounded w-full"
        />
        <input
          type="date"
          value={deadline}
          onChange={(e) => setDeadline(e.target.value)}
          className="border px-3 py-2 rounded"
        />
        <button
          onClick={addTask}
          className="bg-blue-700 text-white px-4 rounded hover:bg-blue-800"
        >
          Add
        </button>
      </div>

      <ul className="text-left">
        {tasks.map((t) => (
          <li
            key={t.id}
            className="flex justify-between items-center bg-gray-100 px-3 py-2 rounded mb-2"
          >
            <span>
              {t.text} {t.deadline && <span>📅 {t.deadline}</span>}
            </span>
            <button
              onClick={() => removeTask(t.id)}
              className="text-red-600 hover:text-red-800"
            >
              ❌
            </button>
          </li>
        ))}
      </ul>

      <div className="mt-6 text-left bg-gray-50 p-4 rounded">
        <h3 className="font-semibold mb-2">AI Suggestion:</h3>
        <p className="text-gray-700">{suggestPlan()}</p>
      </div>
    </section>
  );
}
