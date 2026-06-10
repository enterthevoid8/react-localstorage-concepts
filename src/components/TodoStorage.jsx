import { useState } from "react";
import { getJSON, setJSON } from "../utils/storage.js";

const KEY = "todos";

function TodoStorage({ onChange }) {
  const [text, setText] = useState("");
  const [todos, setTodos] = useState(() => getJSON(KEY, []));

  function saveTodos(nextTodos) {
    setTodos(nextTodos);
    setJSON(KEY, nextTodos);
    onChange();
  }

  function addTodo() {
    if (!text.trim()) return;

    const newTodo = {
      id: Date.now(),
      text,
      completed: false,
    };

    saveTodos([...todos, newTodo]);
    setText("");
  }

  function toggleTodo(id) {
    const updatedTodos = todos.map((todo) =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    );

    saveTodos(updatedTodos);
  }

  function deleteTodo(id) {
    saveTodos(todos.filter((todo) => todo.id !== id));
  }

  function clearTodos() {
    saveTodos([]);
  }

  return (
    <section className="card">
      <h2>3. Store arrays: todos example</h2>

      <input
        value={text}
        onChange={(event) => setText(event.target.value)}
        placeholder="New todo"
      />
      <button onClick={addTodo}>Add Todo</button>
      <button onClick={clearTodos}>Clear Todos</button>

      {todos.length === 0 && <p>No todos yet.</p>}

      {todos.map((todo) => (
        <div className="todo" key={todo.id}>
          <label>
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => toggleTodo(todo.id)}
            />
            <span className={todo.completed ? "done" : ""}>{todo.text}</span>
          </label>
          <button onClick={() => deleteTodo(todo.id)}>Delete</button>
        </div>
      ))}
    </section>
  );
}

export default TodoStorage;
