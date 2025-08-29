import React, { useState } from "react";
import "./App.css";

function Todo() {
  const [input, setInput] = useState("");
  const [todoList, setTodoList] = useState([]);

  const addTodoItem = () => {
    if (input.trim() === "") return;
    const item = {
      id: todoList.length + 1,
      text: input.trim(),
      completed: false,
    };
    setTodoList((prev) => [...prev, item]);
    setInput("");
  };

  const toggleCompleted = (id) => {
    setTodoList(
      todoList.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  const deletetodo = (id) => {
    setTodoList(todoList.filter((t) => t.id !== id));
  };

  return (
    <div>
      <h1>To-Do-List-using-React</h1>
      <div className="input-container">
        <input
          type="text"
          placeholder="Enter todo"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button onClick={addTodoItem}>Add</button>

        <ul>
          {todoList.map((t) => (
            <li key={t.id}>
              <input
                type="checkbox"
                checked={t.completed}
                onChange={() => toggleCompleted(t.id)}
              />
              <span className={t.completed ? "strikeThrough" : ""}>
                {t.text}
              </span>
              <button onClick={() => deletetodo(t.id)}>Delete</button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default Todo;
