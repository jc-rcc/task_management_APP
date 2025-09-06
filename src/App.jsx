import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PlusCircle, Trash2, CheckCircle } from "lucide-react";

export default function TaskManager() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");

  const addTask = () => {
    if (newTask.trim() === "") return;
    setTasks([...tasks, { text: newTask, completed: false }]);
    setNewTask("");
  };

  const toggleTask = (index) => {
    const updatedTasks = tasks.map((task, i) =>
      i === index ? { ...task, completed: !task.completed } : task
    );
    setTasks(updatedTasks);
  };

  const removeTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-white/90 backdrop-blur-lg shadow-xl rounded-2xl p-6">
        <h1 className="text-3xl font-extrabold text-center mb-6 text-indigo-600">
          Task Manager ✨
        </h1>

        {/* Input Section */}
        <div className="flex mb-6 shadow-md rounded-xl overflow-hidden">
          <input
            type="text"
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addTask()}
            className="flex-1 border-0 p-3 focus:outline-none"
            placeholder="Add a new task..."
          />
          <button
            onClick={addTask}
            className="bg-indigo-500 text-white px-4 flex items-center justify-center hover:bg-indigo-600"
          >
            <PlusCircle size={22} />
          </button>
        </div>

        {/* Task List */}
        <ul className="space-y-3">
          <AnimatePresence>
            {tasks.map((task, index) => (
              <motion.li
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: -50 }}
                className="flex items-center justify-between bg-gray-50 rounded-xl p-3 shadow-sm"
              >
                <div
                  onClick={() => toggleTask(index)}
                  className={`flex items-center gap-2 cursor-pointer flex-1 ${
                    task.completed ? "line-through text-gray-400" : ""
                  }`}
                >
                  {task.completed ? (
                    <CheckCircle className="text-green-500" size={20} />
                  ) : (
                    <div className="w-5 h-5 border-2 border-gray-300 rounded-full"></div>
                  )}
                  <span>{task.text}</span>
                </div>
                <button
                  onClick={() => removeTask(index)}
                  className="text-red-500 hover:text-red-700"
                >
                  <Trash2 size={20} />
                </button>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>

        {tasks.length === 0 && (
          <p className="text-center text-gray-500 mt-6">
            No tasks yet. Start by adding one above! 🚀
          </p>
        )}
      </div>
    </div>
  );
}
