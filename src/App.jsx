import React, { useState } from "react";
import { Plus, X, Check, Edit2, Save } from "lucide-react";

export default function TodoApp() {
  const [todos, setTodos] = useState([
    {
      id: 1,
      text: "Learn Supabase basics",
      completed: false,
      isEditing: false,
    },
    {
      id: 2,
      text: "Build a simple CRUD app",
      completed: false,
      isEditing: false,
    },
    { id: 3, text: "Deploy to production", completed: false, isEditing: false },
  ]);
  const [newTodo, setNewTodo] = useState("");
  const [editText, setEditText] = useState("");

  const addTodo = () => {
    if (newTodo.trim() !== "") {
      const todo = {
        id: Date.now(), // In real app, Supabase will generate this
        text: newTodo.trim(),
        completed: false,
        isEditing: false,
      };
      setTodos([...todos, todo]);
      setNewTodo("");
    }
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const toggleComplete = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const startEdit = (id, currentText) => {
    setEditText(currentText);
    setTodos(
      todos.map((todo) =>
        todo.id === id
          ? { ...todo, isEditing: true }
          : { ...todo, isEditing: false }
      )
    );
  };

  const saveEdit = (id) => {
    if (editText.trim() !== "") {
      setTodos(
        todos.map((todo) =>
          todo.id === id
            ? { ...todo, text: editText.trim(), isEditing: false }
            : todo
        )
      );
      setEditText("");
    }
  };

  const cancelEdit = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, isEditing: false } : todo
      )
    );
    setEditText("");
  };

  const handleKeyPress = (e, action) => {
    if (e.key === "Enter") {
      action();
    }
  };

  const completedCount = todos.filter((todo) => todo.completed).length;
  const totalCount = todos.length;

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-md mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            My To-Do List
          </h1>
          <p className="text-gray-600">
            {completedCount} of {totalCount} tasks completed
          </p>
          <div className="w-full bg-gray-200 rounded-full h-2 mt-3">
            <div
              className="bg-blue-500 h-2 rounded-full transition-all duration-300"
              style={{
                width:
                  totalCount > 0
                    ? `${(completedCount / totalCount) * 100}%`
                    : "0%",
              }}
            ></div>
          </div>
        </div>

        {/* Add new todo */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 mb-6">
          <div className="flex gap-3">
            <input
              type="text"
              value={newTodo}
              onChange={(e) => setNewTodo(e.target.value)}
              onKeyPress={(e) => handleKeyPress(e, addTodo)}
              placeholder="Add a new task..."
              className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <button
              onClick={addTodo}
              className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors"
            >
              <Plus size={20} />
            </button>
          </div>
        </div>

        {/* Todo list */}
        <div className="space-y-2">
          {todos.length === 0 ? (
            <div className="text-center py-12 text-gray-500">
              <p>No tasks yet. Add one above!</p>
            </div>
          ) : (
            todos.map((todo) => (
              <div
                key={todo.id}
                className={`bg-white rounded-lg shadow-sm border border-gray-200 p-4 transition-all duration-200 ${
                  todo.completed ? "opacity-75" : ""
                }`}
              >
                <div className="flex items-center gap-3">
                  {/* Checkbox */}
                  <button
                    onClick={() => toggleComplete(todo.id)}
                    className={`flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${
                      todo.completed
                        ? "bg-green-500 border-green-500 text-white"
                        : "border-gray-300 hover:border-green-400"
                    }`}
                  >
                    {todo.completed && <Check size={16} />}
                  </button>

                  {/* Todo text or edit input */}
                  <div className="flex-1">
                    {todo.isEditing ? (
                      <input
                        type="text"
                        value={editText}
                        onChange={(e) => setEditText(e.target.value)}
                        onKeyPress={(e) =>
                          handleKeyPress(e, () => saveEdit(todo.id))
                        }
                        className="w-full px-2 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                        autoFocus
                      />
                    ) : (
                      <span
                        className={`${
                          todo.completed
                            ? "line-through text-gray-500"
                            : "text-gray-800"
                        }`}
                      >
                        {todo.text}
                      </span>
                    )}
                  </div>

                  {/* Action buttons */}
                  <div className="flex gap-2">
                    {todo.isEditing ? (
                      <>
                        <button
                          onClick={() => saveEdit(todo.id)}
                          className="p-1 text-green-600 hover:text-green-800 transition-colors"
                        >
                          <Save size={16} />
                        </button>
                        <button
                          onClick={() => cancelEdit(todo.id)}
                          className="p-1 text-gray-600 hover:text-gray-800 transition-colors"
                        >
                          <X size={16} />
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          onClick={() => startEdit(todo.id, todo.text)}
                          className="p-1 text-blue-600 hover:text-blue-800 transition-colors"
                        >
                          <Edit2 size={16} />
                        </button>
                        <button
                          onClick={() => deleteTodo(todo.id)}
                          className="p-1 text-red-600 hover:text-red-800 transition-colors"
                        >
                          <X size={16} />
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer stats */}
        {todos.length > 0 && (
          <div className="mt-8 text-center text-sm text-gray-500">
            <p>
              {todos.filter((t) => !t.completed).length} remaining •{" "}
              {completedCount} completed
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
